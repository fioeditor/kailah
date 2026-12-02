/* Kailah · Colar Zara product page.
   Loaded by the store's "Códigos externos > Para a loja" field (see loader.html).
   Runs only on the Zara product page. It keeps the theme's real purchase flow
   (gallery, letter picker, price, discount app, quantity, add to cart, shipping)
   and only reorders and restyles it, then adds the page sections around it.
   Without this script the theme page shows as it is. */
(function () {
    'use strict';

    var PRODUCT_ID = 226136895;
    var ASSETS = '__ASSETS__';
    var CSS = __CSS__;
    var HTML_BUY = __HTML_BUY__;
    var HTML_MAIN = __HTML_MAIN__;
    var HTML_REVIEWS = __HTML_REVIEWS__;
    var HTML_END = __HTML_END__;

    var root = document.documentElement;

    function reveal() { root.classList.remove('kl-loading'); }

    function productId() {
        try {
            if (window.LS && LS.product && LS.product.id) { return Number(LS.product.id); }
        } catch (e) { /* LS not ready */ }
        var sp = document.querySelector('#single-product[data-variants]');
        var m = sp && sp.getAttribute('data-variants').match(/"product_id":(\d+)/);
        return m ? Number(m[1]) : null;
    }

    function each(selector, fn) {
        var els = document.querySelectorAll(selector);
        for (var i = 0; i < els.length; i++) { fn(els[i]); }
    }
    function setText(el, text) { if (el.textContent !== text) { el.textContent = text; } }
    function html(str) { return str.replace(/__ASSETS__/g, ASSETS); }
    function scrollToPicker() {
        var picker = document.querySelector('#single-product .js-product-variants');
        if (picker) { picker.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    }

    /* The theme always preselects the first letter. Here nothing looks chosen until
       the visitor picks one, and a purchase without a letter is stopped and nudged. */
    function needPick(e) {
        if (!root.classList.contains('kl-nopick')) { return; }
        e.preventDefault();
        e.stopImmediatePropagation();
        root.classList.remove('kl-need-pick');
        void root.offsetWidth;
        root.classList.add('kl-need-pick');
        scrollToPicker();
    }

    function currentLetter() {
        var select = document.querySelector('#single-product .js-variation-option');
        var option = select && select.options[select.selectedIndex];
        return option ? option.text.trim() : '';
    }
    function updateLetter() {
        var letter = currentLetter();
        each('.js-kl-letter', function (el) {
            if (el.textContent === letter) { return; }
            el.textContent = letter;
            el.classList.remove('kl-swap');
            void el.offsetWidth;
            el.classList.add('kl-swap');
        });
        each('.js-kl-pick', function (el) {
            el.setAttribute('aria-pressed', !root.classList.contains('kl-nopick') && el.getAttribute('data-letter') === letter ? 'true' : 'false');
        });
    }

    function money(text) {
        var n = parseFloat(String(text || '').replace(/[^\d,]/g, '').replace(',', '.'));
        return isNaN(n) ? null : n;
    }
    function brl(n) {
        var parts = n.toFixed(2).split('.');
        return 'R$ ' + parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ',' + parts[1];
    }

    /* "Você economiza" line, read from the prices the discount app itself shows.
       It hides itself if the app changes its markup. */
    function updateSavings() {
        var out = document.querySelector('.js-kl-save');
        if (!out) { return; }
        var card = document.querySelector('[data-component="discount-product-page-card"]');
        var buttons = card ? card.querySelectorAll('button[aria-pressed]') : [];
        var first = null, picked = null;
        for (var i = 0; i < buttons.length; i++) {
            var b = buttons[i];
            var was = money(b.querySelector('s') && b.querySelector('s').textContent);
            var now = money(b.querySelector('strong') && b.querySelector('strong').textContent);
            var qty = (b.textContent || '').match(/Leve\s*(\d+)/i);
            if (!was || !now || was <= now || !qty) { continue; }
            var item = { qty: qty[1], value: was - now };
            if (!first) { first = item; }
            if (b.getAttribute('aria-pressed') === 'true') { picked = item; }
        }
        var chosen = picked || first;
        if (!chosen) { out.hidden = true; return; }
        setText(out, picked
            ? 'Levando ' + chosen.qty + ', você economiza ' + brl(chosen.value)
            : 'Leve ' + chosen.qty + ' e economize ' + brl(chosen.value));
        out.hidden = false;
    }

    /* Sales counter shown by the theme ("+7490 vendidos"), reused in the reviews heading. */
    function soldCount() {
        var el = document.querySelector('#single-product .product-info > .font-small');
        var m = el && el.textContent.replace(/\s+/g, ' ').match(/\+?\s*([\d.]+)\s*vendidos/i);
        var n = m ? parseInt(m[1].replace(/\./g, ''), 10) : 0;
        each('.js-kl-sold', function (out) {
            if (n >= 100) {
                out.querySelector('b').textContent = '+' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
                out.hidden = false;
            }
        });
    }

    /* Gallery: photo counter and the chosen letter over the main image. */
    function galleryChips(tries) {
        var gal = document.querySelector('#single-product .js-swiper-product');
        if (!gal) { return; }
        if (!gal.querySelector('.kl-gal-count')) {
            gal.insertAdjacentHTML('beforeend', '<span class="kl-gal-count" aria-hidden="true" hidden><b></b> / <i></i></span><span class="kl-gal-letter" aria-hidden="true">Letra <b class="js-kl-letter"></b></span>');
            updateLetter();
        }
        var sw = gal.swiper;
        if (!sw) {
            if (tries < 40) { setTimeout(function () { galleryChips(tries + 1); }, 250); }
            return;
        }
        var count = gal.querySelector('.kl-gal-count');
        function show() {
            var total = sw.slides ? sw.slides.length : 0;
            if (total < 2) { count.hidden = true; return; }
            count.querySelector('b').textContent = (sw.activeIndex || 0) + 1;
            count.querySelector('i').textContent = total;
            count.hidden = false;
        }
        show();
        sw.on('slideChange', show);
    }

    /* Customer prints carousel: native scroll-snap, arrows, progress bar and a gentle
       autoplay that pauses on hover, focus, touch, off screen and with reduced motion. */
    function proofCarousel() {
        var track = document.querySelector('.js-kl-proof-track');
        if (!track) { return; }
        var stage = document.querySelector('.js-kl-proof-stage') || track;
        var prev = document.querySelector('.js-kl-proof-prev');
        var next = document.querySelector('.js-kl-proof-next');
        var bar = document.querySelector('.js-kl-proof-bar');
        function step() {
            var card = track.querySelector('li');
            return card ? card.getBoundingClientRect().width + 12 : track.clientWidth;
        }
        function edges() {
            if (prev) { prev.disabled = track.scrollLeft < 4; }
            if (next) { next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 4; }
            if (bar && track.scrollWidth > 0) {
                bar.style.width = Math.min(100, track.clientWidth / track.scrollWidth * 100) + '%';
                bar.style.left = (track.scrollLeft / track.scrollWidth * 100) + '%';
            }
        }
        var resumeAt = 0;
        function nudge() { resumeAt = Date.now() + 9000; }
        if (prev) { prev.addEventListener('click', function () { nudge(); track.scrollBy({ left: -step(), behavior: 'smooth' }); }); }
        if (next) { next.addEventListener('click', function () { nudge(); track.scrollBy({ left: step(), behavior: 'smooth' }); }); }
        track.addEventListener('scroll', function () { requestAnimationFrame(edges); }, { passive: true });
        window.addEventListener('resize', function () { requestAnimationFrame(edges); }, { passive: true });
        edges();

        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { return; }
        var visible = false, held = false;
        stage.addEventListener('mouseenter', function () { held = true; });
        stage.addEventListener('mouseleave', function () { held = false; });
        stage.addEventListener('focusin', function () { held = true; });
        stage.addEventListener('focusout', function () { held = false; });
        track.addEventListener('touchstart', nudge, { passive: true });
        track.addEventListener('wheel', nudge, { passive: true });
        if ('IntersectionObserver' in window) {
            new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; }, { threshold: 0.4 }).observe(track);
        } else {
            visible = true;
        }
        setInterval(function () {
            if (held || !visible || document.hidden || Date.now() < resumeAt) { return; }
            var atEnd = track.scrollLeft + track.clientWidth > track.scrollWidth - 4;
            track.scrollTo({ left: atEnd ? 0 : track.scrollLeft + step(), behavior: 'smooth' });
        }, 4500);
    }

    /* The reviews app (Avalie) renders a cross-origin iframe in the before_footer slot, later
       than our script. Its inside cannot be styled; the heading and prints go right before it,
       and the slot gets a frame with a capped height and a "ver todas" toggle. */
    function placeReviews(head, tries) {
        var slot = document.querySelector('[data-slot="before_footer"]');
        var frame = slot && slot.querySelector('iframe');
        if (!frame) {
            if (tries < 60) { setTimeout(function () { placeReviews(head, tries + 1); }, 250); }
            return;
        }
        var box = slot.closest('.js-nubesdk-slot') || slot;
        if (box.classList.contains('kl-reviews-app')) { return; }
        box.parentNode.insertBefore(head, box);
        box.classList.add('kl-reviews-app', 'kl-reviews-app--capped');
        var more = document.createElement('div');
        more.className = 'kl-reviews-more';
        more.innerHTML = '<button type="button" class="kl-link-btn" aria-expanded="false">Ver todas as avaliações</button>';
        box.parentNode.insertBefore(more, box.nextSibling);
        more.querySelector('button').addEventListener('click', function () {
            var open = box.classList.toggle('kl-reviews-app--capped') === false;
            this.setAttribute('aria-expanded', open ? 'true' : 'false');
            this.textContent = open ? 'Mostrar menos' : 'Ver todas as avaliações';
            if (!open) { head.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
        });
    }

    /* The theme's fixed header slides in on scroll down and out on scroll up, which flickers
       when the visitor moves back and forth. Here it shows once past the top and stays. */
    function stableHeader() {
        var shown = false;
        function check() {
            var y = window.pageYOffset;
            var nextState = shown ? y > 120 : y > 220;
            if (nextState !== shown) {
                shown = nextState;
                root.classList.toggle('kl-scrolled', shown);
            }
        }
        window.addEventListener('scroll', function () { requestAnimationFrame(check); }, { passive: true });
        check();
    }

    function build() {
        var sp = document.getElementById('single-product');
        var info = sp && sp.querySelector('.product-info');
        var footer = document.querySelector('footer.js-footer') || document.querySelector('footer');
        if (!sp || !info) { reveal(); return; }

        var style = document.createElement('style');
        style.id = 'kl-zara-css';
        style.textContent = CSS;
        document.head.appendChild(style);
        var font = document.createElement('link');
        font.rel = 'stylesheet';
        font.href = 'https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,500..700;1,500..600&display=swap';
        document.head.appendChild(font);

        root.classList.add('kl-on', 'kl-zara', 'kl-nopick');

        info.insertAdjacentHTML('beforeend', html(HTML_BUY));
        sp.insertAdjacentHTML('afterend', html(HTML_MAIN));

        var tmp = document.createElement('div');
        tmp.innerHTML = html(HTML_REVIEWS);
        var reviewsHead = tmp.firstElementChild;
        var endWrap = document.createElement('div');
        endWrap.innerHTML = html(HTML_END);
        var end = endWrap.firstElementChild;
        if (footer && footer.parentNode) {
            footer.parentNode.insertBefore(end, footer);
        } else {
            document.querySelector('.kl-main').appendChild(end);
        }
        /* Prints go right before the reviews app; until it shows up they sit after the main sections. */
        document.querySelector('.kl-main').appendChild(reviewsHead);
        placeReviews(reviewsHead, 0);

        document.addEventListener('click', function (e) {
            if (e.target.closest && e.target.closest('#single-product .js-addtocart')) { needPick(e); }
        }, true);
        document.addEventListener('submit', function (e) {
            if (e.target && e.target.id === 'product_form') { needPick(e); }
        }, true);
        document.addEventListener('click', function (e) {
            var t = e.target;
            if (!t.closest) { return; }
            if (t.closest('#single-product .js-insta-variant')) {
                root.classList.remove('kl-nopick', 'kl-need-pick');
                setTimeout(updateLetter, 50);
            }
            var pick = t.closest('.js-kl-pick');
            if (pick) {
                var bullet = document.querySelector('#single-product .js-insta-variant[data-option="' + pick.getAttribute('data-letter') + '"]');
                if (bullet) { bullet.click(); scrollToPicker(); }
            }
            if (t.closest('.js-kl-goto')) {
                e.preventDefault();
                scrollToPicker();
            }
        });
        document.addEventListener('change', function (e) {
            if (e.target.matches && e.target.matches('.js-variation-option')) {
                root.classList.remove('kl-nopick', 'kl-need-pick');
                updateLetter();
            }
        }, true);

        if (window.MutationObserver) {
            var queued = false;
            new MutationObserver(function () {
                if (queued) { return; }
                queued = true;
                requestAnimationFrame(function () { queued = false; updateSavings(); });
            }).observe(info, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-pressed'] });
        }

        updateLetter();
        updateSavings();
        soldCount();
        galleryChips(0);
        proofCarousel();
        stableHeader();
        reveal();
    }

    function start() {
        if (root.classList.contains('kl-on')) { reveal(); return; }
        if (productId() !== PRODUCT_ID) { reveal(); return; }
        try {
            build();
        } catch (err) {
            /* Never leave the page hidden because of an error here. */
            reveal();
            if (window.console) { console.error('[kailah-zara]', err); }
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }
})();
