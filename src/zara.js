(function () {
    'use strict';

    var ASSETS = '__ASSETS__';
    var CSS = __CSS__;
    var HTML_BUY = __HTML_BUY__;
    var HTML_MAIN = __HTML_MAIN__;
    var HTML_END = __HTML_END__;
    var STORY_INTERVAL = 1000;

    var root = document.documentElement;

    function reveal() { root.classList.remove('kl-loading'); }

    function productId() {
        try {
            if (window.LS && LS.product && LS.product.id) { return Number(LS.product.id); }
        } catch (e) {}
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
        syncPicker();
    }

    function stockByLetter() {
        var map = {};
        try {
            var sp = document.getElementById('single-product');
            JSON.parse(sp.getAttribute('data-variants')).forEach(function (v) {
                if (v.option0) { map[v.option0] = !!v.available; }
            });
        } catch (e) {}
        return map;
    }

    function letterPicker() {
        var select = document.querySelector('#single-product .js-variation-option');
        var group = select && select.closest('.form-group');
        if (!group || document.querySelector('.kl-picker')) { return; }
        var stock = stockByLetter();
        var box = document.createElement('div');
        box.className = 'kl-picker';
        box.innerHTML = '<p class="kl-picker__title" id="kl-picker-title">Escolha sua inicial<span class="kl-picker__cur"><b class="js-kl-letter"></b></span></p>' +
            '<p class="kl-picker__hint">a sua ou a de quem você ama</p>' +
            '<div class="kl-picker__grid" role="group" aria-labelledby="kl-picker-title"></div>';
        var grid = box.querySelector('.kl-picker__grid');
        Array.prototype.forEach.call(select.options, function (opt) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'kl-letter';
            b.textContent = opt.text.trim();
            b.setAttribute('data-value', opt.value);
            b.setAttribute('aria-pressed', 'false');
            // Sold-out letters stay selectable: choosing one is what makes the Cheguei app show "Lista de espera".
            if (stock[opt.value] === false) {
                b.classList.add('kl-letter--out');
                b.setAttribute('aria-label', opt.text.trim() + ', esgotada');
            }
            grid.appendChild(b);
        });
        grid.addEventListener('click', function (e) {
            var b = e.target.closest && e.target.closest('.kl-letter');
            if (!b) { return; }
            select.value = b.getAttribute('data-value');
            select.dispatchEvent(new Event('change', { bubbles: true }));
        });
        group.parentNode.insertBefore(box, group);
        group.classList.add('kl-picker-src');
        root.classList.add('kl-has-picker');
    }

    function syncPicker() {
        var select = document.querySelector('#single-product .js-variation-option');
        var picked = !root.classList.contains('kl-nopick');
        each('.kl-letter', function (b) {
            var on = picked && select && b.getAttribute('data-value') === select.value;
            b.setAttribute('aria-pressed', on ? 'true' : 'false');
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

    function frameReviews(tries) {
        var slot = document.querySelector('[data-slot="before_footer"]');
        var frame = slot && slot.querySelector('iframe');
        if (!frame) {
            if (tries < 60) { setTimeout(function () { frameReviews(tries + 1); }, 250); }
            return;
        }
        var box = slot.closest('.js-nubesdk-slot') || slot;
        if (box.classList.contains('kl-reviews-app')) { return; }
        box.classList.add('kl-reviews-app', 'kl-reviews-app--capped');
        box.id = box.id || 'kl-avaliacoes';
        var more = document.createElement('div');
        more.className = 'kl-reviews-more';
        more.innerHTML = '<button type="button" class="kl-link-btn" aria-expanded="false">Ver todas as avaliações</button>';
        box.parentNode.insertBefore(more, box.nextSibling);
        more.querySelector('button').addEventListener('click', function () {
            var open = box.classList.toggle('kl-reviews-app--capped') === false;
            this.setAttribute('aria-expanded', open ? 'true' : 'false');
            this.textContent = open ? 'Mostrar menos' : 'Ver todas as avaliações';
            if (!open) { box.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
        });
    }

    function storiesCarousel() {
        var track = document.querySelector('.js-kl-stories');
        var dots = document.querySelectorAll('.js-kl-dots .kl-dot');
        if (!track || !dots.length) { return; }
        var mobile = window.matchMedia('(max-width: 767px)');
        function index() {
            var w = track.firstElementChild ? track.firstElementChild.getBoundingClientRect().width : track.clientWidth;
            return Math.round(track.scrollLeft / Math.max(1, w));
        }
        function go(i) {
            var item = track.children[i];
            if (item) { track.scrollTo({ left: item.offsetLeft - track.offsetLeft, behavior: 'smooth' }); }
        }
        function mark() {
            var i = index();
            for (var d = 0; d < dots.length; d++) { dots[d].setAttribute('aria-current', d === i ? 'true' : 'false'); }
        }
        var resumeAt = 0;
        function hold() { resumeAt = Date.now() + 4000; }
        for (var d = 0; d < dots.length; d++) {
            (function (n) { dots[n].addEventListener('click', function () { hold(); go(n); }); })(d);
        }
        track.addEventListener('scroll', function () { requestAnimationFrame(mark); }, { passive: true });
        track.addEventListener('touchstart', hold, { passive: true });
        track.addEventListener('pointerdown', hold, { passive: true });
        mark();
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { return; }
        var visible = false;
        if ('IntersectionObserver' in window) {
            new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; }, { threshold: 0.5 }).observe(track);
        } else {
            visible = true;
        }
        setInterval(function () {
            if (!mobile.matches || !visible || document.hidden || Date.now() < resumeAt) { return; }
            var i = index() + 1;
            go(i >= track.children.length ? 0 : i);
        }, STORY_INTERVAL);
    }

    function softReveal() {
        if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { return; }
        var items = document.querySelectorAll('.kl-main .kl-reveal, .kl-end .kl-reveal');
        var io = new IntersectionObserver(function (entries) {
            for (var i = 0; i < entries.length; i++) {
                if (entries[i].isIntersecting) {
                    entries[i].target.classList.add('kl-in');
                    io.unobserve(entries[i].target);
                }
            }
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
        for (var i = 0; i < items.length; i++) {
            items[i].style.setProperty('--kl-i', String(i % 5));
            if (items[i].getBoundingClientRect().top > window.innerHeight) {
                items[i].classList.add('kl-pre');
                io.observe(items[i]);
            }
        }
    }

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

    function addStyles() {
        var style = document.createElement('style');
        style.id = 'kl-zara-css';
        style.textContent = CSS;
        document.head.appendChild(style);
        var font = document.createElement('link');
        font.rel = 'stylesheet';
        font.href = 'https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,500..700;1,500..600&display=swap';
        document.head.appendChild(font);
    }

    function wirePick() {
        document.addEventListener('click', function (e) {
            if (e.target.closest && e.target.closest('#single-product .js-addtocart')) { needPick(e); }
        }, true);
        document.addEventListener('submit', function (e) {
            if (e.target && e.target.id === 'product_form') { needPick(e); }
        }, true);
        document.addEventListener('change', function (e) {
            if (e.target.matches && e.target.matches('.js-variation-option')) {
                root.classList.remove('kl-nopick', 'kl-need-pick');
                updateLetter();
            }
        }, true);
    }

    function buildPickerOnly() {
        if (!document.querySelector('#single-product .js-variation-option')) { reveal(); return; }
        addStyles();
        root.classList.add('kl-pk', 'kl-nopick');
        wirePick();
        letterPicker();
        updateLetter();
        reveal();
    }

    function build() {
        var sp = document.getElementById('single-product');
        var info = sp && sp.querySelector('.product-info');
        var footer = document.querySelector('footer.js-footer') || document.querySelector('footer');
        if (!sp || !info) { reveal(); return; }

        addStyles();
        root.classList.add('kl-on', 'kl-pk', 'kl-zara', 'kl-nopick');

        info.insertAdjacentHTML('beforeend', html(HTML_BUY));
        sp.insertAdjacentHTML('afterend', html(HTML_MAIN));

        var endWrap = document.createElement('div');
        endWrap.innerHTML = html(HTML_END);
        var end = endWrap.firstElementChild;
        if (footer && footer.parentNode) {
            footer.parentNode.insertBefore(end, footer);
        } else {
            document.querySelector('.kl-main').appendChild(end);
        }
        frameReviews(0);

        wirePick();
        document.addEventListener('click', function (e) {
            var t = e.target;
            if (!t.closest) { return; }
            if (t.closest('#single-product .js-insta-variant')) {
                root.classList.remove('kl-nopick', 'kl-need-pick');
                setTimeout(updateLetter, 50);
            }
            if (t.closest('.js-kl-goto')) {
                e.preventDefault();
                scrollToPicker();
            }
        });

        if (window.MutationObserver) {
            var queued = false;
            new MutationObserver(function () {
                if (queued) { return; }
                queued = true;
                requestAnimationFrame(function () { queued = false; updateSavings(); });
            }).observe(info, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-pressed'] });
        }

        letterPicker();
        updateLetter();
        updateSavings();
        galleryChips(0);
        storiesCarousel();
        softReveal();
        stableHeader();
        reveal();
    }

    var PAGES = {
        226136895: build,
        226142573: buildPickerOnly,
        346640751: buildPickerOnly,
        278956245: buildPickerOnly
    };

    function start() {
        if (root.classList.contains('kl-pk')) { reveal(); return; }
        var page = PAGES[productId()];
        if (!page) { reveal(); return; }
        try {
            page();
        } catch (err) {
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
