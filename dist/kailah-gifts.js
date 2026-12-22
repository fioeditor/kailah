(function () {
    'use strict';

    // DOM helpers shared by every page. kl-loading is set by the loader to hide the product until the page is ready.
    var root = document.documentElement;

    function reveal() { root.classList.remove('kl-loading'); }
    function $(sel, ctx) { return (ctx || document).querySelector(sel); }
    function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
    function each(selector, fn) {
        var els = document.querySelectorAll(selector);
        for (var i = 0; i < els.length; i++) { fn(els[i]); }
    }
    function setText(el, text) { if (el && el.textContent !== text) { el.textContent = text; } }
    function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

    // Prices: brl formats a number in reais, money reads a price text, interestFree reads the
    // largest interest-free installment count from a variant of data-variants.
    function brl(n) {
        var parts = (Math.round(n * 100) / 100).toFixed(2).split('.');
        return 'R$ ' + parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ',' + parts[1];
    }
    function money(text) {
        var n = parseFloat(String(text || '').replace(/[^\d,]/g, '').replace(',', '.'));
        return isNaN(n) ? null : n;
    }
    function interestFree(variant) {
        var best = 1;
        try {
            var data = JSON.parse(variant.installments_data);
            Object.keys(data).forEach(function (gateway) {
                Object.keys(data[gateway]).forEach(function (n) {
                    if (data[gateway][n].without_interests && Number(n) > best) { best = Number(n); }
                });
            });
        } catch (e) {}
        return best;
    }
    function pieces(n) { return n + (n === 1 ? ' peça' : ' peças'); }

    // Store facts used by more than one page.
    // CDN: base of the product photos. FREE_SHIPPING: what the site shows (R$ 250).
    // GIFTS: the gift tiers of the Cashing app, which adds the gifts itself. loadGifts() replaces this list
    // with the tiers configured in the app right now; the list below (checked 2026-12-22) is only for
    // code that cannot wait for it (the Liv page). photo is a file under CDN.
    var CDN = 'https://acdn-us.mitiendanube.com/stores/002/193/416/products/';
    var FREE_SHIPPING = 250;
    var GIFTS = [
        { qty: 2, name: 'Chaveiro porta‑joias', short: 'Chaveiro', match: 'CHAVEIRO PORTA JOIAS', photo: 'whatsapp-image-2026-11-19-at-10-37-02-484d71cb32de1c0dd517950954596851-640-0-1-119f9651f31729bac117955567959417-1024-1024.webp' },
        { qty: 3, name: 'Bandeja porta‑joias', short: 'Bandeja', match: 'BANDEJA PORTA JOIAS', photo: 'img_5614-91843b8244225edc6f17954687006797-640-0-46ce9356b7993a404017955571273260-1024-1024.webp' },
        { qty: 5, name: 'Estojo porta‑joias', short: 'Estojo', match: 'ESTOJO PORTA JOIAS', photo: 'estojo-marrom-bba496cc814014977e17951096540026-640-0-f15f8a7883993a9b6417955571830338-1024-1024.webp' }
    ];

    // Only tiers that any cart can reach by number of pieces: the others are left out instead of
    // promising a gift under a condition the ladder does not explain.
    function loadGifts() {
        return fetch('https://api.cashing.com.br/api/v3/gifts?id_store=2193416').then(function (r) {
            if (!r.ok) { throw new Error('Cashing gifts HTTP ' + r.status); }
            return r.json();
        }).then(function (list) {
            GIFTS = list.filter(function (t) {
                return t.type === 'product' && t.min_qtd > 0 && !(Number(t.min_value) > 0) && t.rules && t.rules.type === 'all' &&
                    t.gifts.length && t.gifts[0].variants.some(function (v) { return v.stock === null || v.stock > 0; });
            }).map(function (t) {
                var match = t.gifts[0].name.toUpperCase().replace(/\s*BRINDE\s*$/, '');
                var name = match.charAt(0) + match.slice(1).toLowerCase().replace('porta joias', 'porta\u2011joias');
                return { qty: t.min_qtd, name: name, match: match, photo: t.gifts[0].variants[0].image.replace(CDN, '') };
            }).sort(function (a, b) { return a.qty - b.qty; });
        });
    }

    // The theme's cart: cartState reads subtotal and pieces (gift lines from the Cashing app do not
    // count, kits count as 1 line, like the app); addToCart adds through the platform's own flow.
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

    function addToCart(fields) {
        return new Promise(function (resolve, reject) {
            var f = document.createElement('form');
            f.method = 'post';
            f.action = '/comprar/';
            f.className = 'js-product-form';
            f.style.display = 'none';
            Object.keys(fields).forEach(function (name) {
                var i = document.createElement('input');
                i.type = 'hidden';
                i.name = name;
                i.value = fields[name];
                f.appendChild(i);
            });
            var s = document.createElement('input');
            s.type = 'submit';
            s.className = 'js-addtocart';
            f.appendChild(s);
            document.body.appendChild(f);
            var done = false;
            function finish(ok, err) {
                if (done) { return; }
                done = true;
                clearTimeout(timer);
                f.remove();
                if (ok) { resolve(); } else { reject(err); }
            }
            var timer = setTimeout(function () { finish(false, new Error('add to cart timed out')); }, 20000);
            LS.addToCartEnhanced(jQueryNuvem(f), 'ok', 'adding', 'nostock', false,
                function () { finish(true); },
                function () { finish(false, new Error('add to cart refused for ' + JSON.stringify(fields))); });
        });
    }

    // "Presentes da sua sacola": free shipping and Cashing gift tiers (core/store.js) counted from the
    // theme cart, plus "Para completar" with clones of the theme's complementary product cards.
    var ICON_TRUCK = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2.5 6.5h11v9h-11z"/><path d="M13.5 9.5h4l3 3.2v2.8h-7"/><circle cx="6.5" cy="17" r="1.8"/><circle cx="17" cy="17" r="1.8"/></svg>';
    var ICON_LOCK = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="5.5" y="10.5" width="13" height="9" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>';
    var ICON_CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 12.5l4 4 8-9"/></svg>';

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
            // The gift products themselves show up in the theme's related list; they are not for sale.
            var name = it.querySelector('.item-name');
            if (name && /\bbrinde\b/i.test(name.textContent)) { return; }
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

    // Without the app's current tiers nothing is shown, and the app's own bar stays (kl-has-gifts is off).
    function giftLadder() {
        return loadGifts().then(mountGifts).catch(function (err) {
            root.classList.remove('kl-has-gifts');
            each('.kl-gifts', function (el) { el.remove(); });
            if (window.console) { console.error('[kailah-gifts]', err); }
        });
    }

    function mountGifts() {
        var anchor = document.querySelector('#single-product .product-info > [data-slot="product_after_price_pdp"]');
        var info = document.querySelector('#single-product .product-info');
        if (!info || document.querySelector('.kl-gifts')) { return; }
        var box = document.createElement('section');
        box.className = 'kl-gifts';
        box.setAttribute('aria-label', 'Presentes da sua sacola');
        box.style.setProperty('--kl-steps', GIFTS.length + 1);
        var steps = '<li class="kl-gifts__step js-kl-step" data-kind="ship"><span class="kl-gifts__ph kl-gifts__ph--ico">' + ICON_TRUCK + '<i class="kl-gifts__badge"></i></span><b>Frete grátis</b><small class="js-kl-step-tx"></small></li>';
        GIFTS.forEach(function (g, i) {
            steps += '<li class="kl-gifts__step js-kl-step" data-kind="gift" data-i="' + i + '"><span class="kl-gifts__ph"><img src="' + CDN + g.photo + '" alt="" width="64" height="64" loading="lazy" decoding="async"><i class="kl-gifts__badge"></i></span><b>' + g.name + '</b><small class="js-kl-step-tx"></small></li>';
        });
        box.innerHTML = '<h2 class="kl-gifts__title">Presentes da sua sacola</h2>' +
            '<p class="kl-gifts__msg js-kl-gifts-msg" aria-live="polite"></p>' +
            '<ol class="kl-gifts__steps">' + steps + '</ol>' +
            (GIFTS.length ? '<p class="kl-gifts__note">Os brindes entram sozinhos no carrinho quando você chega à meta.</p>' : '');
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
                msg = 'Frete grátis liberado · mais <b>' + pieces(next.qty - s.count) + '</b> para o próximo brinde: ' + next.name.toLowerCase();
            } else {
                msg = GIFTS.length ? 'Você liberou o frete grátis e todos os presentes' : 'Frete grátis liberado';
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

    // Every product page without a page of its own: the theme page stays as it is and only gets the
    // gift ladder. The loader does not hide the product here, so a failure leaves the theme untouched.
    var CSS = ".kl-on, .kl-pk {\n--kl-brown: #632f22;\n--kl-deep: #4a2219;\n--kl-cream: #f6efe8;\n--kl-paper: #fbf8f4;\n--kl-gold: #b8925a;\n--kl-sand: #e3c9a8;\n--kl-ink: #2a1a14;\n--kl-text: #4b3b34;\n--kl-mute: #6f6058;\n--kl-line: #e6ddd4;\n--kl-serif: \"Lora\", Georgia, \"Times New Roman\", serif;\n--kl-ease: cubic-bezier(.2, .7, .2, 1);\n--kl-out: cubic-bezier(.16, 1, .3, 1);\n--kl-alt: #f8f3ee;\n--kl-tint: #f1e5d8;\n}\n.kl-has-gifts #single-product .product-info > [data-slot=\"product_after_price_pdp\"]:not(:has([data-component=\"discount-product-page-card\"])),\n.kl-has-gifts #single-product .product-info > [data-slot=\"product_after_payments_pdp\"]:not(:has([data-component=\"discount-product-page-card\"])),\n.kl-has-gifts #single-product #product_form > [data-slot=\"after_add_to_cart_pdp\"]:not(:has([data-component=\"discount-product-page-card\"])) { display: none !important; }\n.kl-on #single-product .kl-gifts { order: 35; }\n.kl-pk .kl-gifts { margin: 4px 0 22px; padding: 18px 18px 16px; border: 1px solid var(--kl-line); border-radius: 14px; background: var(--kl-paper); color: var(--kl-text); }\n.kl-pk .kl-gifts__title { margin: 0; font-family: var(--kl-serif); font-size: 19px; font-weight: 600; line-height: 1.2; letter-spacing: 0; text-transform: none; color: var(--kl-ink); }\n.kl-pk .kl-gifts__msg { margin: 6px 0 16px; font-size: 14px; line-height: 1.45; color: var(--kl-mute); text-wrap: pretty; }\n.kl-pk .kl-gifts__msg b { font-weight: 600; color: var(--kl-brown); }\n.kl-pk .kl-gifts__steps { position: relative; display: grid; grid-template-columns: repeat(var(--kl-steps, 4), minmax(0, 1fr)); gap: 6px; margin: 0; padding: 0; list-style: none; }\n.kl-pk .kl-gifts__steps::before { content: \"\"; position: absolute; left: calc(50% / var(--kl-steps, 4)); right: calc(50% / var(--kl-steps, 4)); top: 28px; height: 2px; background: var(--kl-line); }\n.kl-pk .kl-gifts__step { position: relative; display: flex; flex-direction: column; align-items: center; text-align: center; min-width: 0; }\n.kl-pk .kl-gifts__ph { position: relative; z-index: 1; flex: none; box-sizing: border-box; display: grid; place-items: center; width: 56px; min-width: 56px; height: 56px; aspect-ratio: 1; margin-bottom: 8px; border: 1.5px solid var(--kl-line); border-radius: 50%; background: #fff; transition: border-color .35s var(--kl-ease); }\n.kl-pk .kl-gifts__ph img { position: absolute; inset: 0; width: 100% !important; height: 100% !important; max-width: none; border-radius: 50%; object-fit: cover; filter: saturate(.35); opacity: .7; transition: filter .35s var(--kl-ease), opacity .35s var(--kl-ease); }\n.kl-pk .kl-gifts__ph > svg { width: 26px; height: 26px; fill: none; stroke: var(--kl-mute); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }\n.kl-pk .kl-gifts__badge { position: absolute; right: -3px; bottom: -3px; display: grid; place-items: center; width: 20px; height: 20px; border: 1px solid var(--kl-line); border-radius: 50%; background: #fff; }\n.kl-pk .kl-gifts__badge svg { width: 12px; height: 12px; fill: none; stroke: var(--kl-mute); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }\n.kl-pk .kl-gifts__step b { font-size: 12.5px; font-weight: 600; line-height: 1.25; color: var(--kl-ink); }\n.kl-pk .kl-gifts__step small { margin-top: 2px; font-size: 12px; line-height: 1.3; color: var(--kl-mute); }\n.kl-pk .kl-gifts__step.is-done .kl-gifts__ph { border-color: var(--kl-brown); }\n.kl-pk .kl-gifts__step.is-done .kl-gifts__ph img { filter: none; opacity: 1; }\n.kl-pk .kl-gifts__step.is-done .kl-gifts__ph > svg { stroke: var(--kl-brown); }\n.kl-pk .kl-gifts__step.is-done .kl-gifts__badge { border-color: var(--kl-brown); background: var(--kl-brown); animation: kl-gift-pop .4s var(--kl-out); }\n.kl-pk .kl-gifts__step.is-done .kl-gifts__badge svg { stroke: #fff; }\n.kl-pk .kl-gifts__step.is-done small { color: var(--kl-brown); font-weight: 600; }\n.kl-pk .kl-gifts__note { margin: 14px 0 0; font-size: 12px; line-height: 1.4; color: var(--kl-mute); text-align: center; }\n.kl-pk .kl-gifts__more { margin-top: 16px; padding-top: 14px; border-top: 1px solid var(--kl-line); }\n.kl-pk .kl-gifts__sub { margin: 0 0 10px; font-size: 13px; font-weight: 600; color: var(--kl-ink); }\n.kl-pk .kl-gifts__picks { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }\n.kl-pk .kl-gifts__item { min-width: 0; max-width: none; flex: none; padding: 8px; margin: 0; border: 1px solid var(--kl-line); border-radius: 10px; background: #fff; }\n.kl-pk .kl-gifts__item .item, .kl-pk .kl-gifts__item .js-product-container { display: flex; flex-direction: column; height: 100%; margin: 0; }\n.kl-pk .kl-gifts__item .item-image { border-radius: 6px; overflow: hidden; }\n.kl-pk .kl-gifts__item .labels, .kl-pk .kl-gifts__item .price-compare, .kl-pk .kl-gifts__item .placeholder-fade, .kl-pk .kl-gifts__item .item-colors { display: none !important; }\n.kl-pk .kl-gifts__item .item-description { display: flex; flex-direction: column; flex: 1; padding: 6px 0 0; text-align: left !important; }\n.kl-pk .kl-gifts__item .item-name-wrapper, .kl-pk .kl-gifts__item .item-link { display: block; min-height: 0; margin: 0; padding: 0 !important; border: 0 !important; text-align: left; }\n.kl-pk .kl-gifts__item .item-name { display: block; margin: 0; padding: 0; height: auto; max-height: none; overflow: visible; white-space: normal; -webkit-line-clamp: unset; font-size: 12px; line-height: 1.25; letter-spacing: 0; text-align: left; overflow-wrap: anywhere; }\n.kl-pk .kl-gifts__item .item-price-container { margin: 4px 0 0; padding: 0 !important; border: 0 !important; align-items: flex-start; }\n.kl-pk .kl-gifts__item .item-price { font-size: 13px; font-weight: 600; color: var(--kl-brown); }\n.kl-pk .kl-gifts__item .item-actions { margin-top: auto !important; padding-top: 8px; }\n.kl-pk .kl-gifts__item .btn-add-to-cart { min-height: 34px; padding: 7px 6px; font-size: 12px; line-height: 1.2; letter-spacing: 0; }\n@keyframes kl-gift-pop { from { transform: scale(.4); } to { transform: scale(1); } }\n@media (prefers-reduced-motion: reduce) {\n.kl-pk .kl-gifts__step.is-done .kl-gifts__badge { animation: none; }\n.kl-pk .kl-gifts__ph, .kl-pk .kl-gifts__ph img { transition: none; }\n}";

    function build() {
        if (!document.querySelector('#single-product .product-info')) { throw new Error('product column not found'); }
        var style = document.createElement('style');
        style.id = 'kl-gifts-css';
        style.textContent = CSS;
        document.head.appendChild(style);
        var font = document.createElement('link');
        font.rel = 'stylesheet';
        font.href = 'https://fonts.googleapis.com/css2?family=Lora:wght@600&display=swap';
        document.head.appendChild(font);
        root.classList.add('kl-pk');
        giftLadder();
    }

    function start() {
        // kl-pk, kl-lv and kl-bx: a page with its own script (necklaces, Liv, Box).
        if (root.classList.contains('kl-pk') || document.querySelector('.kl-lv-page, .kl-box')) { return; }
        try {
            build();
        } catch (err) {
            root.classList.remove('kl-pk', 'kl-has-gifts');
            Array.prototype.forEach.call(document.querySelectorAll('.kl-gifts, #kl-gifts-css'), function (el) { el.remove(); });
            if (window.console) { console.error('[kailah-gifts]', err); }
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }
})();
