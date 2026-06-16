/**
 * server.js
 * Full-stack Express backend for the «Волна» crowdfunding landing page.
 *
 * Railway production setup:
 *   - Express serves the static frontend from this directory.
 *   - Postgres is used for campaign stats and donation records.
 *   - DATABASE_URL must point to the Railway Postgres database.
 */

const express = require('express');
const cors = require('cors');
const path = require('path');
const { Pool } = require('pg');

const app = express();
const PORT = process.env.PORT || 8081;

const INITIAL_GOAL = parseFloat(process.env.FUNDING_GOAL ?? '15000');
const INITIAL_RAISED = parseFloat(process.env.FUNDING_RAISED ?? '11450');
const INITIAL_PATRONS = parseInt(process.env.PATRONS_COUNT ?? '89', 10);

if (!process.env.DATABASE_URL) {
    console.error('DATABASE_URL is required. Add a Railway Postgres service and connect it to this app.');
    process.exit(1);
}

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.PGSSLMODE === 'require'
        ? { rejectUnauthorized: false }
        : undefined
});

app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname)));

function formatStats(row) {
    const fundingGoal = Number(row.funding_goal);
    const fundingRaised = Number(row.funding_raised);
    const patronsCount = Number(row.patrons_count);
    const percent = Math.min(Math.round((fundingRaised / fundingGoal) * 100), 100);
    const remaining = Math.max(fundingGoal - fundingRaised, 0);

    return {
        fundingGoal,
        fundingRaised,
        patronsCount,
        percent,
        remaining
    };
}

async function initDB() {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS campaign_stats (
            id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
            funding_goal NUMERIC(12, 2) NOT NULL,
            funding_raised NUMERIC(12, 2) NOT NULL,
            patrons_count INTEGER NOT NULL,
            updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
    `);

    await pool.query(`
        CREATE TABLE IF NOT EXISTS donations (
            id BIGSERIAL PRIMARY KEY,
            external_id TEXT UNIQUE,
            amount NUMERIC(12, 2) NOT NULL CHECK (amount > 0),
            currency TEXT NOT NULL DEFAULT 'EUR',
            donor_name TEXT NOT NULL,
            donor_email TEXT,
            source TEXT NOT NULL,
            raw_event JSONB,
            created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
    `);

    await pool.query(
        `
        INSERT INTO campaign_stats (id, funding_goal, funding_raised, patrons_count)
        VALUES (1, $1, $2, $3)
        ON CONFLICT (id) DO NOTHING;
        `,
        [INITIAL_GOAL, INITIAL_RAISED, INITIAL_PATRONS]
    );
}

async function getStats(client = pool) {
    const { rows } = await client.query(`
        SELECT funding_goal, funding_raised, patrons_count
        FROM campaign_stats
        WHERE id = 1;
    `);

    if (!rows[0]) {
        throw new Error('Campaign stats were not initialized.');
    }

    return formatStats(rows[0]);
}

async function recordDonation({
    amount,
    name,
    email = null,
    source,
    currency = 'EUR',
    externalId = null,
    rawEvent = null
}) {
    const client = await pool.connect();

    try {
        await client.query('BEGIN');

        const insertResult = await client.query(
            `
            INSERT INTO donations (external_id, amount, currency, donor_name, donor_email, source, raw_event)
            VALUES ($1, $2, $3, $4, $5, $6, $7)
            ON CONFLICT (external_id) DO NOTHING
            RETURNING id;
            `,
            [
                externalId,
                amount,
                currency,
                name.trim(),
                email ? email.trim() : null,
                source,
                rawEvent ? JSON.stringify(rawEvent) : null
            ]
        );

        if (insertResult.rowCount === 1) {
            await client.query(
                `
                UPDATE campaign_stats
                SET
                    funding_raised = funding_raised + $1,
                    patrons_count = patrons_count + 1,
                    updated_at = NOW()
                WHERE id = 1;
                `,
                [amount]
            );
        }

        const stats = await getStats(client);
        await client.query('COMMIT');

        return {
            ...stats,
            recorded: insertResult.rowCount === 1
        };
    } catch (err) {
        await client.query('ROLLBACK');
        throw err;
    } finally {
        client.release();
    }
}

app.get('/health', async (req, res) => {
    try {
        await pool.query('SELECT 1');
        res.json({ status: 'ok', database: 'ok', uptime: process.uptime() });
    } catch (err) {
        res.status(503).json({ status: 'error', database: 'unavailable' });
    }
});

app.get('/api/stats', async (req, res) => {
    try {
        res.json(await getStats());
    } catch (err) {
        console.error('Stats error:', err);
        res.status(500).json({ error: 'Не удалось загрузить статистику.' });
    }
});

app.post('/api/donate', async (req, res) => {
    const { amount, name, email } = req.body;
    const parsed = Number(amount);

    if (!Number.isFinite(parsed) || parsed < 5) {
        return res.status(400).json({
            error: 'Минимальная сумма пожертвования — €5.'
        });
    }

    if (!name || !email) {
        return res.status(400).json({
            error: 'Имя и Email обязательны.'
        });
    }

    try {
        const stats = await recordDonation({
            amount: parsed,
            name,
            email,
            source: 'frontend_simulation'
        });

        console.log(`Donation recorded: EUR ${parsed} from ${name} <${email}>`);

        res.json({
            success: true,
            message: `Спасибо, ${name}! Ваш вклад €${parsed} принят.`,
            ...stats
        });
    } catch (err) {
        console.error('Donate error:', err);
        res.status(500).json({ error: 'Не удалось сохранить пожертвование.' });
    }
});

app.post('/api/webhooks/wise', async (req, res) => {
    const event = req.body;

    if (!event || !event.event_type) {
        return res.status(400).json({ error: 'Invalid webhook payload.' });
    }

    if (event.event_type !== 'balances#credit') {
        return res.status(200).json({ received: true, ignored: true });
    }

    const amount = Number(event.data?.amount ?? 0);
    const currency = event.data?.currency ?? 'EUR';
    const senderName = event.data?.senderName ?? 'Anonymous';
    const senderEmail = event.data?.senderEmail ?? null;
    const externalId = String(
        event.data?.resource?.id ??
        event.data?.id ??
        event.subscription_id ??
        event.occurred_at ??
        Date.now()
    );

    if (!Number.isFinite(amount) || amount <= 0 || currency !== 'EUR') {
        return res.status(200).json({ received: true, ignored: true });
    }

    try {
        const stats = await recordDonation({
            amount,
            name: senderName,
            email: senderEmail,
            currency,
            externalId,
            rawEvent: event,
            source: 'wise_webhook'
        });

        console.log(`Wise payment ${stats.recorded ? 'recorded' : 'already exists'}: EUR ${amount}`);
        res.status(200).json({ received: true, recorded: stats.recorded });
    } catch (err) {
        console.error('Wise webhook error:', err);
        res.status(500).json({ error: 'Webhook processing failed.' });
    }
});

app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

async function start() {
    try {
        await initDB();

        app.listen(PORT, () => {
            console.log('Volna server is running.');
            console.log(`Local:   http://localhost:${PORT}`);
            console.log(`API:     http://localhost:${PORT}/api/stats`);
            console.log(`Webhook: http://localhost:${PORT}/api/webhooks/wise`);
        });
    } catch (err) {
        console.error('Failed to start server:', err);
        process.exit(1);
    }
}

start();
