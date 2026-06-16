document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. STICKY HEADER EFFECT
       ========================================================================== */
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('header-scrolled');
        } else {
            header.classList.remove('header-scrolled');
        }
    });

    /* ==========================================================================
       2. SCROLL REVEAL (Intersection Observer)
       ========================================================================== */
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Stop observing once revealed
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    /* ==========================================================================
       3. FUNDING PROJECT PROGRESS STATS — LOADED FROM BACKEND API
       ========================================================================== */
    let fundingGoal   = 15000;
    let fundingRaised = 11450;
    let patronsCount  = 89;

    const raisedAmountEl   = document.getElementById('raised-amount');
    const remainingAmountEl = document.getElementById('remaining-amount');
    const progressPercentEl = document.getElementById('progress-percent');
    const patronsCountEl    = document.getElementById('patrons-count');
    const progressBar       = document.getElementById('progress-bar');
    const fundingCard       = document.querySelector('.funding-card');

    let statsAnimated    = false;
    let statsObserved    = false;  // whether funding card is in view yet

    // ── Animate counter from initialStart → targetRaised ──────────────────────
    function animateStats(targetRaised, initialStart = 0) {
        // Only guard the scroll-triggered first load; re-runs after donations are fine
        if (statsAnimated && initialStart === 0) return;
        statsAnimated = true;

        const duration  = 2000;
        const startTime = performance.now();
        const startRaised      = initialStart;
        const targetPercent    = Math.min(Math.round((targetRaised / fundingGoal) * 100), 100);
        const targetRemaining  = Math.max(fundingGoal - targetRaised, 0);

        function update(currentTime) {
            const elapsed  = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const ease     = progress * (2 - progress); // easeOutQuad

            const cur         = Math.round(startRaised + (targetRaised - startRaised) * ease);
            const curPercent  = Math.round((cur / fundingGoal) * 100);
            const curRemaining = Math.max(fundingGoal - cur, 0);

            raisedAmountEl.innerHTML    = `€${cur.toLocaleString('ru-RU')} <span>/ €${fundingGoal.toLocaleString('ru-RU')}</span>`;
            remainingAmountEl.textContent = `€${curRemaining.toLocaleString('ru-RU')}`;
            progressPercentEl.textContent = `${curPercent}%`;
            progressBar.style.width       = `${curPercent}%`;

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                raisedAmountEl.innerHTML    = `€${targetRaised.toLocaleString('ru-RU')} <span>/ €${fundingGoal.toLocaleString('ru-RU')}</span>`;
                remainingAmountEl.textContent = `€${targetRemaining.toLocaleString('ru-RU')}`;
                progressPercentEl.textContent = `${targetPercent}%`;
                progressBar.style.width       = `${targetPercent}%`;
            }
        }
        requestAnimationFrame(update);
    }

    // ── Fetch live stats from Express backend on page load ────────────────────
    async function loadStats() {
        try {
            const res  = await fetch('/api/stats');
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();

            fundingGoal   = data.fundingGoal;
            fundingRaised = data.fundingRaised;
            patronsCount  = data.patronsCount;

            // Update patrons counter immediately (no animation needed)
            if (patronsCountEl) patronsCountEl.textContent = patronsCount;

            // If the funding card is already visible, animate now
            if (statsObserved) animateStats(fundingRaised);
        } catch (err) {
            console.warn('⚠️ Could not reach /api/stats. Using defaults.', err.message);
            // Fall back to hardcoded defaults already set above
            if (statsObserved) animateStats(fundingRaised);
        }
    }

    // ── Trigger animation when funding card scrolls into view ─────────────────
    const fundingObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                statsObserved = true;
                animateStats(fundingRaised);
            }
        });
    }, { threshold: 0.2 });

    if (fundingCard) fundingObserver.observe(fundingCard);

    // Kick off API load immediately
    loadStats();

    /* ==========================================================================
       4. INTERACTIVE GALLERY & LIGHTBOX
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.gallery-filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    
    let activeItems = Array.from(galleryItems); // Items matching current filter
    let currentImageIndex = 0;

    // Filter Logic
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active classes
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');
            activeItems = [];

            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    item.style.display = 'block';
                    // Trigger reflow for animation
                    item.offsetHeight; 
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                    activeItems.push(item);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // Lightbox open
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            currentImageIndex = activeItems.indexOf(item);
            if (currentImageIndex === -1) currentImageIndex = 0;
            openLightbox();
        });
    });

    function openLightbox() {
        const item = activeItems[currentImageIndex];
        const src = item.getAttribute('data-src');
        const caption = item.querySelector('.gallery-item-title').textContent;
        const category = item.querySelector('.gallery-item-category').textContent;

        lightboxImg.src = src;
        lightboxCaption.innerHTML = `${caption} <span>— ${category}</span>`;
        
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock scroll
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = ''; // Unlock scroll
        setTimeout(() => {
            lightboxImg.src = '';
            lightboxCaption.textContent = '';
        }, 300);
    }

    function showNextImage() {
        if (activeItems.length <= 1) return;
        currentImageIndex = (currentImageIndex + 1) % activeItems.length;
        openLightbox();
    }

    function showPrevImage() {
        if (activeItems.length <= 1) return;
        currentImageIndex = (currentImageIndex - 1 + activeItems.length) % activeItems.length;
        openLightbox();
    }

    // Lightbox Events
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxNext.addEventListener('click', showNextImage);
    lightboxPrev.addEventListener('click', showPrevImage);

    // Close on click outside image
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard bindings for Lightbox
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') showNextImage();
        if (e.key === 'ArrowLeft') showPrevImage();
    });

    /* ==========================================================================
       5. DONATION / SUPPORT WIDGET (Tiers & Custom Input)
       ========================================================================== */
    const tierCards = document.querySelectorAll('.tier-card');
    const customAmountInput = document.getElementById('custom-amount');
    const wisePayButton = document.getElementById('wise-pay-button');
    let selectedAmount = 50; // Initial value from the selected tier

    // Tier Card click handler
    tierCards.forEach(card => {
        card.addEventListener('click', () => {
            tierCards.forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            
            selectedAmount = parseInt(card.getAttribute('data-amount'), 10);
            customAmountInput.value = ''; // Reset custom input when card selected
        });
    });

    // Custom Amount input handler
    customAmountInput.addEventListener('input', () => {
        // Deselect all preset tier cards
        tierCards.forEach(c => c.classList.remove('selected'));
        
        const parsedVal = parseInt(customAmountInput.value, 10);
        if (!isNaN(parsedVal) && parsedVal > 0) {
            selectedAmount = parsedVal;
        } else {
            selectedAmount = 0; // Invalid
        }
    });

    /* ==========================================================================
       6. WISE CHECKOUT — POSTS TO BACKEND /api/donate
       ========================================================================== */
    const wiseSimModal      = document.getElementById('wise-sim-modal');
    const wiseSimClose      = document.getElementById('wise-sim-close');
    const wiseAmountDisplay = document.getElementById('wise-amount-display');
    const wisePaymentForm   = document.getElementById('wise-payment-form');

    const formContainer        = document.getElementById('wise-form-container');
    const loadingContainer     = document.getElementById('wise-loading-container');
    const successContainer     = document.getElementById('wise-success-container');
    const successThanksMessage = document.getElementById('success-thanks-message');
    const successDoneBtn       = document.getElementById('success-done-btn');

    // ── Open the modal ─────────────────────────────────────────────────────────
    wisePayButton.addEventListener('click', () => {
        if (selectedAmount < 5) {
            alert('Минимальный размер поддержки составляет €5. Пожалуйста, укажите подходящую сумму.');
            customAmountInput.focus();
            return;
        }
        wiseAmountDisplay.textContent = `€${selectedAmount}`;
        formContainer.style.display    = 'block';
        loadingContainer.style.display = 'none';
        successContainer.style.display = 'none';
        wiseSimModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    // ── Close modal ────────────────────────────────────────────────────────────
    function closeWiseModal() {
        wiseSimModal.classList.remove('active');
        document.body.style.overflow = '';
        wisePaymentForm.reset();
    }
    wiseSimClose.addEventListener('click', closeWiseModal);
    wiseSimModal.addEventListener('click', (e) => {
        if (e.target === wiseSimModal) closeWiseModal();
    });

    // ── Form submit: POST to /api/donate ───────────────────────────────────────
    wisePaymentForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const senderName  = document.getElementById('wise-sender-name').value.trim();
        const senderEmail = document.getElementById('wise-sender-email').value.trim();
        if (!senderName || !senderEmail) return;

        // Show spinner
        formContainer.style.display    = 'none';
        loadingContainer.style.display = 'flex';

        try {
            // ── Call backend ──────────────────────────────────────────────────
            const res = await fetch('/api/donate', {
                method:  'POST',
                headers: { 'Content-Type': 'application/json' },
                body:    JSON.stringify({
                    amount: selectedAmount,
                    name:   senderName,
                    email:  senderEmail
                })
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || 'Ошибка сервера');
            }

            // ── Update in-memory state from server response ────────────────────
            const oldRaised = fundingRaised;
            fundingGoal    = data.fundingGoal;
            fundingRaised  = data.fundingRaised;
            patronsCount   = data.patronsCount;

            // ── Show success state ─────────────────────────────────────────────
            loadingContainer.style.display = 'none';
            successContainer.style.display = 'block';
            successThanksMessage.innerHTML =
                `Дорогая <strong>${senderName}</strong>, ваш вклад в размере ` +
                `<strong>€${selectedAmount}</strong> успешно сохранён! <br><br>` +
                `Подтверждение отправлено на <strong>${senderEmail}</strong>. ` +
                `Спасибо, что поверили в мечту автора!`;

            // ── Animate counters from old → new value ──────────────────────────
            if (patronsCountEl) patronsCountEl.textContent = patronsCount;
            statsAnimated = false; // allow re-animation
            animateStats(fundingRaised, oldRaised);

        } catch (err) {
            console.error('Donate error:', err);
            loadingContainer.style.display = 'none';
            formContainer.style.display    = 'block';
            alert(`Ошибка: ${err.message}. Пожалуйста, попробуйте ещё раз.`);
        }
    });

    // ── Return to site after success ───────────────────────────────────────────
    successDoneBtn.addEventListener('click', closeWiseModal);

    /* ==========================================================================
       7. FAQ ACCORDIONS
       ========================================================================== */
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.parentElement;
            const answer = item.querySelector('.faq-answer');
            const isActive = item.classList.contains('active');

            // Close all other accordions first for accordion exclusivity
            document.querySelectorAll('.faq-item').forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-answer').style.maxHeight = '0px';
            });

            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            } else {
                item.classList.remove('active');
                answer.style.maxHeight = '0px';
            }
        });
    });

});
