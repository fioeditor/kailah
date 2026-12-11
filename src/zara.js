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

    // Mirrors the gift tiers configured in the Cashing app (checked 2026-12-10); the app
    // still adds the gifts. If a tier or gift changes there, update this list.
    var FREE_SHIPPING = 250;
    var GIFT_IMG = 'https://acdn-us.mitiendanube.com/stores/002/193/416/products/';
    var GIFTS = [
        { qty: 2, name: 'Chaveiro porta‑joias', match: 'CHAVEIRO PORTA JOIAS', img: GIFT_IMG + 'whatsapp-image-2026-11-19-at-10-37-02-484d71cb32de1c0dd517950954596851-640-0-1-119f9651f31729bac117955567959417-1024-1024.webp' },
        { qty: 3, name: 'Bandeja porta‑joias', match: 'BANDEJA PORTA JOIAS', img: GIFT_IMG + 'img_5614-91843b8244225edc6f17954687006797-640-0-46ce9356b7993a404017955571273260-1024-1024.webp' },
        { qty: 5, name: 'Estojo porta‑joias', match: 'ESTOJO PORTA JOIAS', img: GIFT_IMG + 'estojo-marrom-bba496cc814014977e17951096540026-640-0-f15f8a7883993a9b6417955571830338-1024-1024.webp' }
    ];
    var ICON_TRUCK = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2.5 6.5h11v9h-11z"/><path d="M13.5 9.5h4l3 3.2v2.8h-7"/><circle cx="6.5" cy="17" r="1.8"/><circle cx="17" cy="17" r="1.8"/></svg>';
    var ICON_LOCK = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="5.5" y="10.5" width="13" height="9" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>';
    var ICON_CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 12.5l4 4 8-9"/></svg>';

    function pieces(n) { return n + (n === 1 ? ' peça' : ' peças'); }

    function cartState() {
        var sub = document.querySelector('.js-cart-subtotal');
        var total = sub ? Number(sub.getAttribute('data-priceraw')) / 100 : NaN;
        var count = 0;
        each('.js-ajax-cart-list .js-cart-item', function (row) {
            if (row.getAttribute('data-gift') === 'true') { return; }
            var text = (row.textContent || '').toUpperCase();
            for (var i = 0; i < GIFTS.length; i++) { if (text.indexOf(GIFTS[i].match) !== -1) { return; } }
            var input = row.querySelector('.js-cart-quantity-input');
            count += input ? (parseInt(input.value, 10) || 0) : 1;
        });
        return { total: isNaN(total) ? 0 : total, count: count, known: !!sub };
    }

    // Clones of the theme's own product cards: the theme binds its buy/quick-shop buttons on
    // document, so the cloned buttons behave exactly like in the theme's carousel.
    function giftSuggestions() {
        var seen = {}, out = [];
        each('#complementary-products .js-item-product:not(.swiper-slide-duplicate), #related-products .js-item-product:not(.swiper-slide-duplicate)', function (it) {
            var id = it.getAttribute('data-product-id');
            if (!id || seen[id] || out.length >= 3) { return; }
            seen[id] = true;
            var stock = it.querySelector('.js-stock-label');
            if (stock && /esgotado/i.test(stock.textContent)) { return; }
            var card = it.cloneNode(true);
            card.className = 'js-item-product item-product kl-gifts__item';
            card.removeAttribute('style');
            card.removeAttribute('data-swiper-slide-index');
            Array.prototype.forEach.call(card.querySelectorAll('script, [data-nubesdk-slot]'), function (el) { el.remove(); });
            Array.prototype.forEach.call(card.querySelectorAll('img'), function (img) {
                var set = img.getAttribute('data-srcset') || img.getAttribute('srcset') || '';
                var src = (set.match(/(\S+)\s+480w/) || set.match(/(\S+)\s+320w/) || [])[1];
                if (src) { img.src = src; img.removeAttribute('srcset'); img.removeAttribute('data-srcset'); img.removeAttribute('data-sizes'); }
                img.classList.remove('lazyload', 'lazyautosizes', 'fade-in');
                img.classList.add('lazyloaded');
            });
            out.push(card);
        });
        return out;
    }

    function giftLadder() {
        var anchor = document.querySelector('#single-product .product-info > [data-slot="product_after_price_pdp"]');
        var info = document.querySelector('#single-product .product-info');
        if (!info || document.querySelector('.kl-gifts')) { return; }
        var box = document.createElement('section');
        box.className = 'kl-gifts';
        box.setAttribute('aria-label', 'Presentes da sua sacola');
        var steps = '<li class="kl-gifts__step js-kl-step" data-kind="ship"><span class="kl-gifts__ph kl-gifts__ph--ico">' + ICON_TRUCK + '<i class="kl-gifts__badge"></i></span><b>Frete grátis</b><small class="js-kl-step-tx"></small></li>';
        GIFTS.forEach(function (g, i) {
            steps += '<li class="kl-gifts__step js-kl-step" data-kind="gift" data-i="' + i + '"><span class="kl-gifts__ph"><img src="' + g.img + '" alt="" width="64" height="64" loading="lazy" decoding="async"><i class="kl-gifts__badge"></i></span><b>' + g.name + '</b><small class="js-kl-step-tx"></small></li>';
        });
        box.innerHTML = '<h2 class="kl-gifts__title">Presentes da sua sacola</h2>' +
            '<p class="kl-gifts__msg js-kl-gifts-msg" aria-live="polite"></p>' +
            '<ol class="kl-gifts__steps">' + steps + '</ol>' +
            '<p class="kl-gifts__note">Os brindes entram sozinhos no carrinho quando você chega à meta.</p>';
        // Zara reorders the column by CSS, so the ladder can sit by the app's slot; on the
        // picker-only pages it goes right after the buy form, where the shipping bar used to be seen.
        var form = info.querySelector('#product_form');
        if (root.classList.contains('kl-on') && anchor) { anchor.insertAdjacentElement('afterend', box); }
        else if (form) { form.insertAdjacentElement('afterend', box); }
        else { info.appendChild(box); }

        var picks = giftSuggestions();
        if (picks.length) {
            box.insertAdjacentHTML('beforeend', '<div class="kl-gifts__more"><p class="kl-gifts__sub">Para completar</p><div class="kl-gifts__picks"></div></div>');
            var grid = box.querySelector('.kl-gifts__picks');
            picks.forEach(function (card) { grid.appendChild(card); });
        }

        function render() {
            var s = cartState();
            var shipLeft = Math.max(0, FREE_SHIPPING - s.total);
            each('.js-kl-step', function (li) {
                var done, tx;
                if (li.getAttribute('data-kind') === 'ship') {
                    done = shipLeft <= 0;
                    tx = done ? 'liberado' : 'faltam ' + brl(shipLeft);
                } else {
                    var g = GIFTS[Number(li.getAttribute('data-i'))];
                    done = s.count >= g.qty;
                    tx = done ? 'liberado' : 'com ' + pieces(g.qty);
                }
                li.classList.toggle('is-done', done);
                li.querySelector('.kl-gifts__badge').innerHTML = done ? ICON_CHECK : ICON_LOCK;
                setText(li.querySelector('.js-kl-step-tx'), tx);
            });
            var next = null;
            for (var i = 0; i < GIFTS.length; i++) { if (s.count < GIFTS[i].qty) { next = GIFTS[i]; break; } }
            var msg;
            if (shipLeft > 0) {
                msg = 'Faltam <b>' + brl(shipLeft) + '</b> para o frete grátis';
            } else if (next) {
                msg = 'Frete grátis liberado · mais <b>' + pieces(next.qty - s.count) + '</b> e o ' + next.name.toLowerCase() + ' é seu';
            } else {
                msg = 'Você liberou o frete grátis e todos os presentes';
            }
            var out = box.querySelector('.js-kl-gifts-msg');
            out.innerHTML = msg.charAt(0).toUpperCase() + msg.slice(1);
        }
        render();
        root.classList.add('kl-has-gifts');

        if (window.MutationObserver) {
            var queued = false;
            var mo = new MutationObserver(function () {
                if (queued) { return; }
                queued = true;
                setTimeout(function () { queued = false; render(); }, 120);
            });
            var sub = document.querySelector('.js-cart-subtotal');
            if (sub) { mo.observe(sub, { attributes: true, attributeFilter: ['data-priceraw'] }); }
            each('.js-ajax-cart-list', function (l) { mo.observe(l, { childList: true, subtree: true, attributes: true, attributeFilter: ['value'] }); });
        }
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
        giftLadder();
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
        giftLadder();
        galleryChips(0);
        storiesCarousel();
        softReveal();
        stableHeader();
        reveal();
    }

    // The Liv has its own page in dist/kailah-liv.js, loaded from the same place as this file so the
    // loader pasted in the store does not change. If it fails, the Liv keeps the letter picker.
    function buildLiv() {
        var src = ASSETS.replace(/\/assets$/, '/dist/kailah-liv.js') + '?h=' + Math.floor(Date.now() / 3600000);
        var s = document.createElement('script');
        s.src = src;
        s.async = true;
        s.onload = function () {
            if (!(window.KailahLiv && window.KailahLiv.start())) { buildPickerOnly(); }
        };
        s.onerror = function () {
            if (window.console) { console.error('[kailah-zara] could not load ' + src); }
            buildPickerOnly();
        };
        (document.head || root).appendChild(s);
    }

    var PAGES = {
        226136895: build,
        226142573: buildPickerOnly,
        346640751: buildLiv,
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
