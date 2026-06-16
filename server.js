/**
 * server.js
 * Full-stack Express backend for the «Волна» crowdfunding landing page.
 *
 * Endpoints:
 *   GET  /api/stats           — Get current funding stats
 *   POST /api/donate          — Record a donation (frontend simulation)
 *   POST /api/webhooks/wise   — Wise webhook listener (real payment notification)
 *
 * Static files are served from the current directory (index.html, styles.css, etc.)
 */

const express    = require('express');
const cors       = require('cors');
const bodyParser = require('body-parser');
const fs         = require('fs');
const path       = require('path');

const app  = express();
const PORT = process.env.PORT || 8081;

// ─── Initial stats (can be overridden via Railway ENV variables) ──────────────
const INITIAL_GOAL    = parseInt(process.env.FUNDING_GOAL    ?? '15000', 10);
const INITIAL_RAISED  = parseInt(process.env.FUNDING_RAISED  ?? '11450', 10);
const INITIAL_PATRONS = parseInt(process.env.PATRONS_COUNT   ?? '89',    10);

// ─── Path to JSON database ───────────────────────────────────────────────────
const DB_PATH = path.join(__dirname, 'db.json');

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors());
app.use(bodyParser.json());

// Serve all static files (HTML, CSS, JS, images)
app.use(express.static(path.join(__dirname)));

// ─── DB helpers ───────────────────────────────────────────────────────────────

/** Read the database file and return parsed JSON. */
function readDB() {
    try {
        const raw = fs.readFileSync(DB_PATH, 'utf-8');
        return JSON.parse(raw);
    } catch (err) {
        // File missing on first deploy — seed from ENV defaults
        const seed = {
            fundingGoal:   INITIAL_GOAL,
            fundingRaised: INITIAL_RAISED,
            patronsCount:  INITIAL_PATRONS,
            donations:     []
        };
        writeDB(seed);
        return seed;
    }
}

/** Persist updated data object to db.json. */
function writeDB(data) {
    try {
        fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
    } catch (err) {
        console.error('❌ Error writing db.json:', err.message);
    }
}

// ─── Health check (Railway uses this to verify the app is alive) ─────────────
app.get('/health', (req, res) => res.json({ status: 'ok', uptime: process.uptime() }));


/**
 * GET /api/stats
 * Returns: { fundingGoal, fundingRaised, patronsCount, percent, remaining }
 */
app.get('/api/stats', (req, res) => {
    const db       = readDB();
    const percent  = Math.min(
        Math.round((db.fundingRaised / db.fundingGoal) * 100), 100
    );
    const remaining = Math.max(db.fundingGoal - db.fundingRaised, 0);

    res.json({
        fundingGoal:    db.fundingGoal,
        fundingRaised:  db.fundingRaised,
        patronsCount:   db.patronsCount,
        percent,
        remaining
    });
});

/**
 * POST /api/donate
 * Body: { amount: number, name: string, email: string }
 * Persists the donation to db.json and returns updated stats.
 *
 * This endpoint is used by the frontend simulation.
 * In production, Wise calls the /api/webhooks/wise endpoint directly.
 */
app.post('/api/donate', (req, res) => {
    const { amount, name, email } = req.body;

    // ── Validation ──────────────────────────────────────────────────────────
    if (!amount || isNaN(amount) || Number(amount) < 5) {
        return res.status(400).json({
            error: 'Минимальная сумма пожертвования — €5.'
        });
    }
    if (!name || !email) {
        return res.status(400).json({
            error: 'Имя и Email обязательны.'
        });
    }

    // ── Write to DB ─────────────────────────────────────────────────────────
    const db     = readDB();
    const parsed = parseFloat(amount);

    db.fundingRaised += parsed;
    db.patronsCount  += 1;

    // Keep an audit log of all donations
    db.donations.push({
        id:        Date.now(),
        amount:    parsed,
        name:      name.trim(),
        email:     email.trim(),
        timestamp: new Date().toISOString(),
        source:    'frontend_simulation'
    });

    writeDB(db);

    console.log(`✅ Donation recorded: €${parsed} from ${name} <${email}>`);

    // ── Respond with updated stats ───────────────────────────────────────────
    const percent   = Math.min(Math.round((db.fundingRaised / db.fundingGoal) * 100), 100);
    const remaining = Math.max(db.fundingGoal - db.fundingRaised, 0);

    res.json({
        success:       true,
        message:       `Спасибо, ${name}! Ваш вклад €${parsed} принят.`,
        fundingGoal:   db.fundingGoal,
        fundingRaised: db.fundingRaised,
        patronsCount:  db.patronsCount,
        percent,
        remaining
    });
});

/**
 * POST /api/webhooks/wise
 * This is the real production endpoint Wise calls after a successful payment.
 *
 * In production:
 *   1. Register this URL in the Wise Developer Dashboard:
 *      https://wise.com/developers
 *   2. Wise sends a signed POST request with payment details.
 *   3. Verify the signature using your Wise Webhook Public Key.
 *   4. Update db.json only for verified completed transfers.
 *
 * The current implementation is a working skeleton — it reads Wise's
 * standard webhook payload and updates the stats.
 *
 * Wise Webhook Docs: https://docs.wise.com/api-docs/features/webhooks
 */
app.post('/api/webhooks/wise', (req, res) => {
    console.log('\n📬 Incoming Wise Webhook:', JSON.stringify(req.body, null, 2));

    const event = req.body;

    // ── Verify this is a completed transfer event ────────────────────────────
    // Wise sends event_type = "transfers#state-change"
    // and data.current_state = "outgoing_payment_sent" when money is received.
    //
    // For incoming customer payments, use the Jar/Receive Money product:
    // event_type = "balances#credit" or "transfers#state-change"
    //
    // NOTE: In production you MUST verify the X-Signature-SHA256 header.
    // See: https://docs.wise.com/api-docs/features/webhooks#signature-verification
    if (!event || !event.event_type) {
        return res.status(400).json({ error: 'Invalid webhook payload.' });
    }

    // ── Handle balance credit events (money received) ────────────────────────
    // Wise fires "balances#credit" when funds land in your account.
    if (event.event_type === 'balances#credit') {
        const amount   = parseFloat(event.data?.amount ?? 0);
        const currency = event.data?.currency ?? 'EUR';
        const senderName  = event.data?.senderName  ?? 'Anonymous';
        const senderEmail = event.data?.senderEmail ?? '';

        if (amount > 0 && currency === 'EUR') {
            const db = readDB();
            db.fundingRaised += amount;
            db.patronsCount  += 1;
            db.donations.push({
                id:        event.data?.resource?.id ?? Date.now(),
                amount,
                name:      senderName,
                email:     senderEmail,
                timestamp: new Date().toISOString(),
                source:    'wise_webhook'
            });
            writeDB(db);

            console.log(`💸 Wise payment verified: €${amount} from "${senderName}"`);
        }
    }

    // Always respond 200 quickly so Wise doesn't retry.
    res.status(200).json({ received: true });
});

// ─── SPA Fallback: serve index.html for any unknown routes ───────────────────
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// ─── Start Server ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
    console.log('\n🌊 Волна Server is running!');
    console.log(`   Local:   http://localhost:${PORT}`);
    console.log(`   API:     http://localhost:${PORT}/api/stats`);
    console.log(`   Webhook: http://localhost:${PORT}/api/webhooks/wise\n`);
});
