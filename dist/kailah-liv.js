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

    // Scroll behavior that respects reduced motion.
    function smooth() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'; }

    // Product data from the theme: the current product ID and the variants of another product page.
    function productId() {
        try {
            if (window.LS && LS.product && LS.product.id) { return Number(LS.product.id); }
        } catch (e) {}
        var sp = document.querySelector('#single-product[data-variants]');
        var m = sp && sp.getAttribute('data-variants').match(/"product_id":(\d+)/);
        return m ? Number(m[1]) : null;
    }
    function fetchVariants(url) {
        return fetch(url, { credentials: 'same-origin' }).then(function (r) {
            if (!r.ok) { throw new Error(url + ' HTTP ' + r.status); }
            return r.text();
        }).then(function (text) {
            var m = text.match(/id="single-product"[^>]*data-variants="([^"]*)"/);
            if (!m) { throw new Error(url + ': data-variants not found'); }
            var t = document.createElement('textarea');
            t.innerHTML = m[1];
            return JSON.parse(t.value);
        });
    }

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

    // Events go to the store's GTM dataLayer. base carries the page tag (kl_page) and product_id.
    function trackEvent(base, name, params) {
        try {
            window.dataLayer = window.dataLayer || [];
            var ev = { event: name };
            Object.keys(base || {}).forEach(function (k) { ev[k] = base[k]; });
            Object.keys(params || {}).forEach(function (k) { ev[k] = params[k]; });
            window.dataLayer.push(ev);
        } catch (e) {}
    }

    var CSS = ".kl-lv #single-product, .kl-lv #related-products, .kl-lv #complementary-products, .kl-lv #reviewsapp,\n.kl-lv #nube-sdk-slot-before_footer, .kl-lv [data-slot=\"before_footer\"] { display: none !important; }\n.kl-lv-page {\n--lv-bg: #fff;\n--lv-sand: #f7f2ec;\n--lv-ink: #1a1412;\n--lv-soft: #5e5450;\n--lv-line: #e8dfd6;\n--lv-brand: #632f22;\n--lv-brand2: #7a3b2b;\n--lv-gold: #9c7a3c;\n--lv-gold-rule: #c9ab74;\n--lv-night: #120e0c;\n--lv-ivory: #f3ebe1;\n--lv-ok: #2f6b4f;\n--lv-serif: \"Lora\", Georgia, \"Times New Roman\", serif;\n--lv-sans: \"Barlow\", system-ui, sans-serif;\n--lv-out: cubic-bezier(.16, 1, .3, 1);\n--lv-silk: cubic-bezier(.22, .61, .36, 1);\n--lv-slow: .7s;\nbackground: var(--lv-bg);\ncolor: var(--lv-ink);\nfont: 16px/1.6 var(--lv-sans);\n-webkit-font-smoothing: antialiased;\noverflow-x: clip;\n}\n.kl-lv-page *, .kl-lv-page *::before, .kl-lv-page *::after { box-sizing: border-box; min-width: 0; }\n.kl-lv-page h1, .kl-lv-page h2, .kl-lv-page h3 { margin: 0; font-family: var(--lv-serif); font-weight: 500; line-height: 1.1; letter-spacing: 0; text-transform: none; color: inherit; text-wrap: balance; }\n.kl-lv-page p { margin: 0; }\n.kl-lv-page img { display: block; max-width: 100%; height: auto; background: var(--lv-sand); }\n.kl-lv-page a { color: inherit; text-underline-offset: .22em; text-decoration-thickness: 1px; }\n.kl-lv-page ::selection { background: #ead9c0; color: var(--lv-ink); }\n.kl-lv-page :focus-visible { outline: 1px solid var(--lv-brand); outline-offset: 4px; }\n.kl-lv-page button { font-family: var(--lv-sans); }\n.kl-lv-wrap { max-width: 1180px; margin: 0 auto; padding: 0 max(4vw, 16px); }\n.kl-lv-band { padding: clamp(56px, 8vw, 112px) 0; }\n.kl-lv-sand { background: var(--lv-sand); }\n.kl-lv-h2 { font-size: clamp(30px, 4vw, 46px); max-width: 22ch; }\n.kl-lv-center { margin-inline: auto !important; text-align: center; }\n.kl-lv-lede { max-width: 58ch; margin-top: 16px !important; font-size: 17.5px; color: var(--lv-soft); }\n.kl-lv-btn { position: relative; isolation: isolate; overflow: hidden; display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; min-height: 58px; padding: 0 24px; border: 0; border-radius: 999px; background: linear-gradient(180deg, #74392a 0%, var(--lv-brand) 55%, #552719 100%); color: #fbf5ec; font: 500 15.5px var(--lv-sans); letter-spacing: .06em; text-transform: none; cursor: pointer; text-decoration: none; box-shadow: inset 0 1px 0 rgba(255, 236, 205, .18), inset 0 0 0 1px rgba(201, 171, 116, .28), 0 6px 18px -8px rgba(74, 34, 22, .55); transition: box-shadow var(--lv-slow) var(--lv-silk), transform var(--lv-slow) var(--lv-silk), color .4s ease; }\n.kl-lv-btn::after { content: \"\"; position: absolute; inset: 0; z-index: -1; background: linear-gradient(105deg, transparent 35%, rgba(255, 232, 196, .16) 50%, transparent 65%); transform: translateX(-120%); transition: transform 1.4s var(--lv-silk); }\n.kl-lv-btn:hover { color: #fff; transform: translateY(-1px); box-shadow: inset 0 1px 0 rgba(255, 236, 205, .22), inset 0 0 0 1px rgba(201, 171, 116, .5), 0 14px 28px -12px rgba(74, 34, 22, .6); }\n.kl-lv-btn:hover::after { transform: translateX(120%); }\n.kl-lv-btn:active { transform: translateY(0) scale(.99); transition-duration: .2s; }\n.kl-lv-btn[aria-busy=\"true\"] { background: #8a6a5f; cursor: progress; }\n.kl-lv-btn--light { max-width: 340px; background: #fbf6ef; color: var(--lv-ink); box-shadow: inset 0 0 0 1px rgba(201, 171, 116, .7), 0 10px 30px -14px rgba(0, 0, 0, .6); }\n.kl-lv-btn--light::after { background: linear-gradient(105deg, transparent 35%, rgba(201, 171, 116, .22) 50%, transparent 65%); }\n.kl-lv-btn--light:hover { color: var(--lv-ink); box-shadow: inset 0 0 0 1px var(--lv-gold-rule), 0 16px 34px -14px rgba(0, 0, 0, .7); }\n.kl-lv-rv { opacity: 0; transform: translateY(22px); filter: blur(6px); transition: opacity 1.6s var(--lv-silk), transform 1.6s var(--lv-out), filter 1.4s var(--lv-silk); }\n.kl-lv-rv.kl-lv-in { opacity: 1; transform: none; filter: none; }\n.kl-lv-rv .kl-lv-reel > *, .kl-lv-rv .kl-lv-ways > *, .kl-lv-rv .kl-lv-marks > li, .kl-lv-rv .kl-lv-vs > * { opacity: 0; transform: translateY(18px); transition: opacity 1.4s var(--lv-silk), transform 1.4s var(--lv-out); }\n.kl-lv-rv.kl-lv-in .kl-lv-reel > *, .kl-lv-rv.kl-lv-in .kl-lv-ways > *, .kl-lv-rv.kl-lv-in .kl-lv-marks > li, .kl-lv-rv.kl-lv-in .kl-lv-vs > * { opacity: 1; transform: none; }\n.kl-lv-rv.kl-lv-in :is(.kl-lv-reel, .kl-lv-ways, .kl-lv-marks, .kl-lv-vs) > :nth-child(2) { transition-delay: .18s; }\n.kl-lv-rv.kl-lv-in :is(.kl-lv-reel, .kl-lv-ways, .kl-lv-marks, .kl-lv-vs) > :nth-child(3) { transition-delay: .36s; }\n.kl-lv-rv.kl-lv-in :is(.kl-lv-reel, .kl-lv-ways, .kl-lv-marks, .kl-lv-vs) > :nth-child(4) { transition-delay: .54s; }\n.kl-lv-hero { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr) minmax(0, .82fr); grid-template-areas: \"gal info gift\"; gap: clamp(24px, 2.6vw, 40px); max-width: 1380px; margin: 0 auto; padding: clamp(16px, 3vw, 40px) max(3vw, 16px) clamp(48px, 6vw, 80px); align-items: start; }\n.kl-lv-gal { grid-area: gal; position: sticky; top: 96px; }\n.kl-lv-info { grid-area: info; }\n.kl-lv-gift { grid-area: gift; position: sticky; top: 96px; }\n.kl-lv-gwrap { position: relative; }\n.kl-lv-stage { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; aspect-ratio: 1 / 1; border-radius: 2px; background: var(--lv-sand); scrollbar-width: none; }\n.kl-lv-stage::-webkit-scrollbar { display: none; }\n.kl-lv-stage img { flex: 0 0 100%; width: 100%; height: 100%; object-fit: cover; scroll-snap-align: start; }\n.kl-lv-navb { position: absolute; top: calc(50% - 21px); display: grid; place-items: center; width: 42px; height: 42px; padding: 0; border: 0; border-radius: 50%; background: rgba(255, 252, 247, .86); backdrop-filter: blur(6px); color: var(--lv-ink); cursor: pointer; box-shadow: 0 4px 14px -4px rgba(26, 20, 18, .18); opacity: .85; transition: opacity .6s var(--lv-silk), transform .6s var(--lv-silk); }\n.kl-lv-navb:hover { opacity: 1; transform: scale(1.04); }\n.kl-lv-navb svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }\n.kl-lv-navb--p { left: 10px; }\n.kl-lv-navb--n { right: 10px; }\n.kl-lv-count { position: absolute; right: 12px; bottom: 12px; padding: 3px 10px; border-radius: 999px; background: rgba(255, 255, 255, .9); font-size: 12.5px; font-variant-numeric: tabular-nums; color: var(--lv-ink); }\n.kl-lv-thumbs { display: flex; gap: 8px; margin-top: 10px; overflow-x: auto; scrollbar-width: none; }\n.kl-lv-thumbs::-webkit-scrollbar { display: none; }\n.kl-lv-thumbs button { flex: 0 0 62px; height: 62px; padding: 0; border: 1px solid transparent; border-radius: 2px; overflow: hidden; background: none; cursor: pointer; opacity: .62; transition: opacity .6s var(--lv-silk), border-color .6s var(--lv-silk); }\n.kl-lv-thumbs button:hover { opacity: .9; }\n.kl-lv-thumbs button[aria-current=\"true\"] { border-color: var(--lv-gold-rule); opacity: 1; }\n.kl-lv-thumbs img { width: 100%; height: 100%; object-fit: cover; }\n.kl-lv-by { margin-top: 12px !important; font-size: 13.5px; letter-spacing: .03em; color: var(--lv-soft); }\n.kl-lv-h1 { font-size: clamp(42px, 4.4vw, 60px) !important; font-weight: 400 !important; letter-spacing: -.015em !important; }\n.kl-lv-sub { display: flex; align-items: center; gap: 12px; margin-top: 10px !important; font: italic 400 clamp(20px, 1.9vw, 25px)/1.3 var(--lv-serif); color: var(--lv-brand); }\n.kl-lv-sub::before { content: \"\"; flex: none; width: 28px; height: 1px; background: var(--lv-gold-rule); }\n.kl-lv-stars { display: inline-flex; align-items: center; gap: 8px; margin-top: 10px; font-size: 14px; color: var(--lv-soft); text-decoration: none; transition: color .5s var(--lv-silk); }\n.kl-lv-stars:hover { color: var(--lv-ink); }\n.kl-lv-stars span { color: var(--lv-gold); letter-spacing: 2px; }\n.kl-lv-price { position: relative; margin-top: 20px; padding: 18px 0 16px; border-top: 1px solid var(--lv-line); border-bottom: 1px solid var(--lv-line); }\n.kl-lv-price::before { content: \"\"; position: absolute; top: -1px; left: 0; width: 42px; height: 1px; background: var(--lv-gold-rule); }\n.kl-lv-price__inst { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 10px; }\n.kl-lv-price__inst span { font: italic 400 20px var(--lv-serif); color: var(--lv-soft); }\n.kl-lv-price__inst strong { font: 400 clamp(36px, 3.2vw, 44px)/1.05 var(--lv-serif); color: var(--lv-ink); white-space: nowrap; font-variant-numeric: lining-nums; }\n.kl-lv-price__inst em { font-style: normal; font-size: 15px; font-weight: 600; color: var(--lv-brand); }\n.kl-lv-price__full { margin-top: 6px !important; font-size: 15px; color: var(--lv-soft); }\n.kl-lv-price__full span, .kl-lv-price__full b { white-space: nowrap; font-weight: 400; }\n.kl-lv-price__full b { color: var(--lv-ink); }\n.kl-lv-pick { margin-top: 22px; border: 1px solid #cdbfb2; border-radius: 2px; background: #fff; transition: border-color .6s var(--lv-silk), box-shadow .6s var(--lv-silk); }\n.kl-lv-pick:hover, .kl-lv-pick[open] { border-color: var(--lv-ink); }\n.kl-lv-pick[open] { box-shadow: 0 18px 40px -28px rgba(26, 20, 18, .35); }\n.kl-lv-pick summary, .kl-lv-gsum { display: flex; align-items: center; gap: 12px; min-height: 60px; padding: 12px 16px; list-style: none; cursor: pointer; }\n.kl-lv-pick summary::-webkit-details-marker, .kl-lv-gsum::-webkit-details-marker { display: none; }\n.kl-lv-pick__l { font-size: 16px; font-weight: 600; }\n.kl-lv-pick__v { margin-left: auto; font-size: 14px; text-align: right; color: var(--lv-soft); }\n.kl-lv-pick__v b { margin-right: 8px; font: 500 28px/1 var(--lv-serif); vertical-align: -4px; color: var(--lv-ink); }\n.kl-lv-chev { flex: none; width: 8px; height: 8px; margin: -4px 4px 0 0; border-right: 1px solid currentColor; border-bottom: 1px solid currentColor; transform: rotate(45deg); transition: transform .7s var(--lv-out), margin .7s var(--lv-out); }\ndetails[open] > summary .kl-lv-chev { margin-top: 4px; transform: rotate(-135deg); }\n.kl-lv-pick__body { padding: 4px 16px 16px; border-top: 1px solid var(--lv-line); }\n.kl-lv-pick[open] > .kl-lv-pick__body, .kl-lv-xs[open] > :not(summary) { animation: kl-lv-open .9s var(--lv-out) both; }\n@keyframes kl-lv-open { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }\n.kl-lv-pick__body > p { margin: 10px 0 !important; font: italic 400 15px var(--lv-serif); color: var(--lv-soft); }\n.kl-lv-letters { display: grid; grid-template-columns: repeat(auto-fill, minmax(42px, 1fr)); gap: 6px; }\n.kl-lv-letters button { position: relative; height: 46px; padding: 0; border: 1px solid var(--lv-line); border-radius: 2px; background: #fff; color: var(--lv-ink); font: 400 19px var(--lv-serif); cursor: pointer; transition: border-color .5s var(--lv-silk), background-color .5s var(--lv-silk), color .5s var(--lv-silk), transform .5s var(--lv-out); }\n.kl-lv-letters button:hover:not(:disabled) { border-color: var(--lv-gold-rule); transform: translateY(-1px); }\n.kl-lv-letters button[aria-pressed=\"true\"] { border-color: var(--lv-brand); background: var(--lv-brand); color: #fbf5ec; box-shadow: inset 0 0 0 1px rgba(201, 171, 116, .45); }\n.kl-lv-letters button.kl-lv-out { color: #b3a9a2; background: #faf7f4; text-decoration: line-through; text-decoration-thickness: 1px; }\n.kl-lv-letters button.kl-lv-out[aria-pressed=\"true\"] { color: #fbf5ec; background: #8a6a5f; border-color: #8a6a5f; }\n.kl-lv-lnote { min-height: 22px; margin-top: 8px !important; font-size: 14px; color: var(--lv-brand); }\n.kl-lv-info .kl-lv-btn { margin-top: 10px; }\n.kl-lv-msg { min-height: 0; margin-top: 8px !important; font-size: 14px; color: var(--lv-brand); }\n.kl-lv-msg:empty { display: none; }\n.kl-lv-natal { margin-top: 14px !important; padding: 12px 16px; border: 1px solid #eadcc6; border-radius: 2px; background: #fcf8f2; font-size: 14.5px; text-align: center; }\n.kl-lv-natal b { color: var(--lv-brand); }\n.kl-lv-trust { display: grid; grid-template-columns: 1fr 1fr; gap: 10px 16px; margin: 20px 0 0; padding: 0; list-style: none; font-size: 14px; color: #3a302c; }\n.kl-lv-trust li { display: flex; align-items: flex-start; gap: 9px; }\n.kl-lv-trust svg { flex: none; width: 18px; height: 18px; margin-top: 2px; fill: none; stroke: var(--lv-brand); stroke-width: 1.5; }\n.kl-lv-xs { overflow: hidden; border: 1px solid var(--lv-line); border-radius: 3px; background: #fff; box-shadow: 0 24px 50px -36px rgba(26, 20, 18, .45); }\n.kl-lv-gsum { position: relative; min-height: 82px; padding: 18px 20px; background: radial-gradient(120% 140% at 0% 0%, #2a1f1a 0%, var(--lv-night) 60%); color: var(--lv-ivory); transition: background-color .6s var(--lv-silk); }\n.kl-lv-gsum::before { content: \"\"; position: absolute; inset: 5px; border: 1px solid rgba(201, 171, 116, .32); border-radius: 1px; pointer-events: none; transition: border-color .8s var(--lv-silk); }\n.kl-lv-gsum:hover::before { border-color: rgba(201, 171, 116, .6); }\n.kl-lv-gsum > svg { flex: none; width: 30px; height: 30px; fill: none; stroke: var(--lv-gold-rule); stroke-width: 1.3; }\n.kl-lv-gsum b { display: block; font: italic 400 21px/1.2 var(--lv-serif); color: #fff; }\n.kl-lv-gsum small { display: block; margin-top: 3px; font-size: 13.5px; color: #d9cdbf; }\n.kl-lv-gsum .kl-lv-chev { margin-left: auto; color: #fff; }\n.kl-lv-xs:not([open]) .kl-lv-gsum > svg { animation: kl-lv-glow 4.5s ease-in-out 1.5s infinite; }\n@keyframes kl-lv-glow { 0%, 100% { opacity: .75; transform: none; } 50% { opacity: 1; transform: translateY(-2px); } }\n.kl-lv-xi { display: grid; grid-template-columns: 20px 52px minmax(0, 1fr); gap: 12px; align-items: center; margin: 0; padding: 12px 16px; border-top: 1px solid var(--lv-line); font-weight: 400; cursor: pointer; transition: background-color .6s var(--lv-silk); }\n.kl-lv-xi:hover { background: #fcf9f5; }\n.kl-lv-xi:has(input:checked) { background: #fbf6ee; }\n.kl-lv-xi:first-child { border-top: 0; }\n.kl-lv-xi input { width: 19px; height: 19px; margin: 0; accent-color: var(--lv-brand); }\n.kl-lv-xi img { width: 52px; height: 52px; border-radius: 3px; object-fit: cover; }\n.kl-lv-xi b { display: block; font-size: 14.5px; font-weight: 600; }\n.kl-lv-xi p { margin: 1px 0 0 !important; font-size: 13px; line-height: 1.4; color: var(--lv-soft); }\n.kl-lv-xi .kl-lv-xp { display: block; margin-top: 3px; font-size: 14px; font-weight: 600; color: var(--lv-brand); }\n.kl-lv-xi select { width: auto; min-height: 36px; margin-top: 6px; padding: 5px 8px; border: 1px solid var(--lv-line); border-radius: 3px; background: #fff; font: 15px var(--lv-sans); }\n.kl-lv-xi[data-na] { opacity: .45; pointer-events: none; }\n.kl-lv-sum { padding: 14px 16px 16px; border-top: 1px solid var(--lv-line); background: #fcfaf7; }\n.kl-lv-tiers { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin: 0 0 14px; padding: 0; list-style: none; }\n.kl-lv-tiers li { display: flex; flex-direction: column; align-items: center; gap: 4px; text-align: center; font-size: 12px; line-height: 1.25; color: var(--lv-soft); }\n.kl-lv-tiers img { width: 46px; height: 46px; border: 1px solid var(--lv-line); border-radius: 50%; object-fit: cover; filter: saturate(.3); opacity: .65; transition: filter 1.2s var(--lv-silk), opacity 1.2s var(--lv-silk), border-color 1.2s var(--lv-silk), box-shadow 1.2s var(--lv-silk); }\n.kl-lv-tiers li.is-on img { border-color: var(--lv-gold-rule); filter: none; opacity: 1; box-shadow: 0 0 0 3px #fff, 0 0 0 4px rgba(201, 171, 116, .55); }\n.kl-lv-tiers li.is-on { color: var(--lv-brand); font-weight: 600; }\n.kl-lv-sumrow { display: flex; justify-content: space-between; gap: 10px; font-size: 15px; }\n.kl-lv-sumrow strong { font-size: 18px; white-space: nowrap; }\n.kl-lv-sumrow--soft { font-size: 13px; color: var(--lv-soft); }\n.kl-lv-bar { height: 3px; margin: 10px 0 6px; overflow: hidden; border-radius: 5px; background: var(--lv-line); }\n.kl-lv-bar i { display: block; width: 0; height: 100%; background: linear-gradient(90deg, #b8955a, #dcc193); transition: width 1.4s var(--lv-out); }\n.kl-lv-perk { font-size: 13px; color: var(--lv-soft); }\n.kl-lv-perk + .kl-lv-perk { margin-top: 4px !important; }\n.kl-lv-perk b { color: var(--lv-ink); }\n.kl-lv-hl { overflow: hidden; background: var(--lv-night); color: var(--lv-ivory); }\n.kl-lv-hl .kl-lv-wrap { padding-block: clamp(64px, 9vw, 128px); }\n.kl-lv-hl h2 { max-width: 12ch; font: italic 400 clamp(40px, 6.4vw, 84px)/1.02 var(--lv-serif); color: #fff; }\n.kl-lv-hl .kl-lv-lede { max-width: 46ch; color: #cfc3b7; }\n.kl-lv-reel { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(10px, 1.6vw, 20px); margin-top: clamp(36px, 5vw, 64px); }\n.kl-lv-reel figure { margin: 0; }\n.kl-lv-reel .kl-lv-ph { overflow: hidden; aspect-ratio: 3 / 4; border-radius: 2px; background: #211a17; }\n.kl-lv-reel img { width: 100%; height: 100%; object-fit: cover; background: #211a17; animation: kl-lv-kb 26s ease-in-out infinite alternate; }\n.kl-lv-reel figure:nth-child(2) img { animation-delay: -9s; }\n.kl-lv-reel figure:nth-child(3) img { animation-delay: -17s; }\n@keyframes kl-lv-kb { from { transform: scale(1); } to { transform: scale(1.06); } }\n.kl-lv-reel figcaption { margin-top: 14px; font-size: 15px; font-weight: 600; color: #e6d6bd; }\n.kl-lv-reel figcaption span { display: block; margin-top: 2px; font: italic 400 18px var(--lv-serif); color: var(--lv-ivory); }\n.kl-lv-quote { max-width: 30ch; margin-top: clamp(40px, 6vw, 72px) !important; padding-top: 28px; border-top: 1px solid #3a2f2a; font: italic 400 clamp(22px, 2.4vw, 30px)/1.35 var(--lv-serif); color: #fff; }\n.kl-lv-why { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(32px, 6vw, 88px); align-items: center; }\n.kl-lv-why figure { margin: 0; }\n.kl-lv-why figure img { width: 100%; aspect-ratio: 4 / 5; border-radius: 2px; object-fit: cover; }\n.kl-lv-marks { margin: 30px 0 0; padding: 0; list-style: none; }\n.kl-lv-marks li { display: grid; grid-template-columns: 44px minmax(0, 1fr); gap: 14px; padding: 20px 0; border-top: 1px solid var(--lv-line); }\n.kl-lv-marks li:last-child { border-bottom: 1px solid var(--lv-line); }\n.kl-lv-marks i { font: italic 400 26px/1 var(--lv-serif); color: var(--lv-gold); }\n.kl-lv-marks b { display: block; margin-bottom: 4px; font: 500 20px var(--lv-serif); }\n.kl-lv-marks span { font-size: 15.5px; color: var(--lv-soft); }\n.kl-lv-ways { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(14px, 2vw, 24px); margin-top: 40px; }\n.kl-lv-ways img { width: 100%; aspect-ratio: 4 / 5; border-radius: 2px; object-fit: cover; }\n.kl-lv-ways h3 { margin: 18px 0 6px !important; font-size: 24px; font-weight: 400 !important; }\n.kl-lv-ways p { font-size: 15.5px; color: var(--lv-soft); }\n.kl-lv-ways em { font-family: var(--lv-serif); color: var(--lv-brand); }\n.kl-lv-ways img, .kl-lv-why figure img, .kl-lv-aut img, .kl-lv-vs img { transition: transform 1.6s var(--lv-out), filter 1.6s var(--lv-silk); }\n.kl-lv-ways > div:hover img, .kl-lv-vs article:hover img { transform: scale(1.02); }\n.kl-lv-ways > div, .kl-lv-vs article { overflow: hidden; }\n.kl-lv-rvw { display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 2fr); gap: clamp(24px, 4vw, 56px); align-items: start; }\n.kl-lv-score strong { display: block; font: 500 80px/1 var(--lv-serif); }\n.kl-lv-score span { font-size: 20px; letter-spacing: 3px; color: var(--lv-gold); }\n.kl-lv-score p { margin-top: 8px !important; color: var(--lv-soft); }\n.kl-lv-quotes { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1px; border: 1px solid var(--lv-line); background: var(--lv-line); }\n.kl-lv-quotes blockquote { margin: 0; padding: 28px; border: 0; background: #fff; }\n.kl-lv-quotes q { display: block; font: italic 400 19px/1.5 var(--lv-serif); quotes: \"\\201C\" \"\\201D\"; }\n.kl-lv-quotes q::before { color: var(--lv-gold); }\n.kl-lv-quotes cite { display: block; margin-top: 12px; font-size: 13.5px; font-style: normal; color: var(--lv-soft); }\n.kl-lv-quotes cite b { font-weight: 600; color: var(--lv-ink); }\n.kl-lv-ver { margin-left: 6px; font-size: 12.5px; font-weight: 600; color: var(--lv-ok); }\n.kl-lv-vs { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(14px, 3vw, 32px); margin-top: 36px; }\n.kl-lv-vs article { display: flex; flex-direction: column; overflow: hidden; border: 1px solid var(--lv-line); border-radius: 2px; background: #fff; }\n.kl-lv-vs article.kl-lv-vs--me { border-color: var(--lv-gold-rule); box-shadow: 0 24px 50px -36px rgba(26, 20, 18, .45); }\n.kl-lv-vs img { width: 100%; aspect-ratio: 16 / 11; object-fit: cover; }\n.kl-lv-vs__in { display: flex; flex: 1; flex-direction: column; gap: 8px; padding: 22px 24px; }\n.kl-lv-vs h3 { font-size: 26px; }\n.kl-lv-tone { font: italic 400 17px var(--lv-serif); color: var(--lv-brand); }\n.kl-lv-vs ul { margin: 0; padding-left: 18px; font-size: 15.5px; color: var(--lv-soft); }\n.kl-lv-vs__pr { margin-top: auto !important; padding-top: 8px; font-weight: 600; }\n.kl-lv-vs__pr:empty { visibility: hidden; }\n.kl-lv-lk { font-weight: 600; color: var(--lv-brand) !important; }\n.kl-lv-lk::after { content: \" →\"; }\n.kl-lv-aut { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(32px, 6vw, 88px); align-items: center; }\n.kl-lv-aut img { width: 100%; aspect-ratio: 4 / 5; border-radius: 2px; object-fit: cover; object-position: 50% 20%; }\n.kl-lv-aut p { margin-top: 16px !important; font-size: 17px; color: #3a302c; }\n.kl-lv-aut .kl-lv-sig { margin-top: 24px !important; font: italic 400 26px/1.3 var(--lv-serif); color: var(--lv-brand); }\n.kl-lv-faq { max-width: 820px; margin: 32px auto 0; }\n.kl-lv-faq details { border-top: 1px solid var(--lv-line); }\n.kl-lv-faq details:last-child { border-bottom: 1px solid var(--lv-line); }\n.kl-lv-faq summary { position: relative; padding: 20px 40px 20px 0; list-style: none; font: 500 19px/1.35 var(--lv-serif); cursor: pointer; }\n.kl-lv-faq summary::-webkit-details-marker { display: none; }\n.kl-lv-faq summary { transition: color .5s var(--lv-silk); }\n.kl-lv-faq summary:hover { color: var(--lv-brand); }\n.kl-lv-faq summary::after { content: \"+\"; position: absolute; top: 16px; right: 6px; font: 300 26px var(--lv-sans); color: var(--lv-gold); transition: transform .7s var(--lv-out); }\n.kl-lv-faq details[open] > p { animation: kl-lv-open .9s var(--lv-out) both; }\n.kl-lv-faq details[open] summary::after { transform: rotate(45deg); }\n.kl-lv-faq p { max-width: 68ch; margin: 0 0 20px !important; font-size: 16px; color: var(--lv-soft); }\n.kl-lv-fin { position: relative; overflow: hidden; background: var(--lv-night); color: #fff; }\n.kl-lv-fin > img { position: absolute; inset: 0; width: 100%; height: 100% !important; object-fit: cover; opacity: .5; }\n@media (max-width: 760px) { .kl-lv-fin > img { object-position: 80% 62%; opacity: .4; } }\n.kl-lv-fin .kl-lv-wrap { position: relative; padding-block: clamp(80px, 11vw, 150px); }\n.kl-lv-fin h2 { max-width: 13ch; font: italic 400 clamp(36px, 5vw, 60px)/1.05 var(--lv-serif); }\n.kl-lv-fin p { max-width: 42ch; margin: 16px 0 28px !important; font-size: 17px; color: var(--lv-ivory); }\n.kl-lv-stk { position: fixed; left: 0; right: 0; bottom: 0; z-index: 60; display: none; align-items: center; gap: 12px; padding: 10px max(4vw, 14px) calc(10px + env(safe-area-inset-bottom)); border-top: 1px solid var(--lv-line); background: #fff; box-shadow: 0 -6px 20px rgba(26, 20, 18, .06); transform: translateY(110%); transition: transform .8s var(--lv-out); }\n.kl-lv-stk.is-on { transform: none; }\n@media (max-width: 860px) {\n.kl-lv-stk-on .btn-whatsapp, .kl-lv-stk-on body > [data-slot][style*=\"position: fixed\"] { transform: translateY(-72px); transition: transform .8s cubic-bezier(.16, 1, .3, 1); }\n}\n.kl-lv-stk div { line-height: 1.25; }\n.kl-lv-stk b { display: block; font: 500 18px var(--lv-serif); white-space: nowrap; }\n.kl-lv-stk small { font-size: 12.5px; color: var(--lv-soft); }\n.kl-lv-stk .kl-lv-btn { flex: 1; width: auto; min-height: 48px; padding: 0 16px; font-size: 15px; }\n@media (max-width: 1180px) {\n.kl-lv-hero { grid-template-columns: minmax(0, 1fr) minmax(0, .95fr); grid-template-areas: \"gal info\" \"gal gift\"; }\n.kl-lv-gift { position: static; }\n}\n@media (max-width: 860px) {\n.kl-lv-hero { grid-template-columns: minmax(0, 1fr); grid-template-areas: \"gal\" \"info\" \"gift\"; padding-top: 0; }\n.kl-lv-gal { position: relative; top: 0; margin-inline: calc(-1 * max(3vw, 16px)); }\n.kl-lv-stage { border-radius: 0; }\n.kl-lv-thumbs { padding-inline: max(3vw, 16px); }\n.kl-lv-navb { display: none; }\n.kl-lv-why, .kl-lv-rvw, .kl-lv-aut { grid-template-columns: minmax(0, 1fr); }\n.kl-lv-why figure, .kl-lv-aut img { max-width: 520px; }\n.kl-lv-stk { display: flex; }\n}\n@media (max-width: 760px) {\n.kl-lv-reel, .kl-lv-ways { display: flex; gap: 14px; margin-inline: calc(-1 * max(4vw, 16px)); padding: 0 max(4vw, 16px) 6px; overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding-inline: max(4vw, 16px); scrollbar-width: none; }\n.kl-lv-reel figure { flex: 0 0 74%; scroll-snap-align: start; }\n.kl-lv-ways > div { flex: 0 0 78%; scroll-snap-align: start; }\n}\n@media (max-width: 620px) {\n.kl-lv-vs { grid-template-columns: minmax(0, 1fr); }\n}\n@media (max-width: 560px) {\n.kl-lv-quotes { grid-template-columns: minmax(0, 1fr); }\n}\n@media (max-width: 420px) {\n.kl-lv-trust { grid-template-columns: 1fr; }\n}\n@media (prefers-reduced-motion: reduce) {\n.kl-lv-page *, .kl-lv-page *::before, .kl-lv-page *::after { animation: none !important; transition: none !important; }\n.kl-lv-rv, .kl-lv-rv :is(.kl-lv-reel, .kl-lv-ways, .kl-lv-marks, .kl-lv-vs) > * { opacity: 1; transform: none; filter: none; }\n}";
    var HTML = "<div class=\"kl-lv-page\" data-kl-page=\"liv-conversao-v1\">\n\n<section class=\"kl-lv-hero\" id=\"kl-lv-comprar\">\n    <div class=\"kl-lv-gal\">\n        <div class=\"kl-lv-gwrap\">\n            <div class=\"kl-lv-stage js-lv-stage\" tabindex=\"0\" aria-label=\"Fotos do Colar Liv\"></div>\n            <button type=\"button\" class=\"kl-lv-navb kl-lv-navb--p js-lv-prev\" aria-label=\"Foto anterior\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M15 5l-7 7 7 7\"/></svg></button>\n            <button type=\"button\" class=\"kl-lv-navb kl-lv-navb--n js-lv-next\" aria-label=\"Próxima foto\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M9 5l7 7-7 7\"/></svg></button>\n            <span class=\"kl-lv-count js-lv-count\" aria-hidden=\"true\"></span>\n        </div>\n        <div class=\"kl-lv-thumbs js-lv-thumbs\"></div>\n    </div>\n\n    <div class=\"kl-lv-info\">\n        <h1 class=\"kl-lv-h1\">Colar Liv</h1>\n        <p class=\"kl-lv-sub\">Para mulheres que sabem ser elegantes.</p>\n        <p class=\"kl-lv-by\">Desenho autoral de Jessica Magno</p>\n        <a class=\"kl-lv-stars\" href=\"#kl-lv-avaliacoes\"><span aria-hidden=\"true\">★★★★★</span> 5,0 · 7 avaliações de clientes</a>\n\n        <div class=\"kl-lv-price\">\n            <p class=\"kl-lv-price__inst\"><span class=\"js-lv-inst-n\"></span><strong class=\"js-lv-inst\"></strong><em>sem juros</em></p>\n            <p class=\"kl-lv-price__full\">ou <span class=\"js-lv-price\"></span> à vista<span class=\"js-lv-pix-wrap\"> · <b class=\"js-lv-pix\"></b> no Pix</span></p>\n        </div>\n\n        <details class=\"kl-lv-pick js-lv-pick\">\n            <summary>\n                <span class=\"kl-lv-pick__l js-lv-pick-l\">Escolha sua inicial</span>\n                <span class=\"kl-lv-pick__v js-lv-pick-v\">ver as 26 letras</span>\n                <i class=\"kl-lv-chev\" aria-hidden=\"true\"></i>\n            </summary>\n            <div class=\"kl-lv-pick__body\">\n                <p>A sua ou a de quem você ama.</p>\n                <div class=\"kl-lv-letters js-lv-letters\" role=\"group\" aria-label=\"Inicial do colar\"></div>\n            </div>\n        </details>\n        <p class=\"kl-lv-lnote js-lv-lnote\" aria-live=\"polite\"></p>\n\n        <button type=\"button\" class=\"kl-lv-btn js-lv-buy\">Escolher minha inicial</button>\n        <p class=\"kl-lv-msg js-lv-msg\" aria-live=\"polite\"></p>\n\n        <p class=\"kl-lv-natal js-lv-natal\"><b class=\"js-lv-natal-tx\"></b> Pedidos feitos até 17/12 chegam antes do Natal.</p>\n\n        <ul class=\"kl-lv-trust\">\n            <li><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"8\"/><path d=\"M8.5 12.5l2.3 2.3 4.7-5\"/></svg>Banho de ouro 18k</li>\n            <li><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 3l7 3v6c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6z\"/></svg>Sem níquel</li>\n            <li><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"5\" width=\"16\" height=\"15\" rx=\"2\"/><path d=\"M4 10h16M9 3v4M15 3v4\"/></svg>Garantia de 1 ano</li>\n            <li><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"8\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M3 12h18M12 8v12M12 8c-2-4-6-4-6-1.5S10 8 12 8zm0 0c2-4 6-4 6-1.5S14 8 12 8z\"/></svg>Estojo de presente</li>\n        </ul>\n    </div>\n\n    <aside class=\"kl-lv-gift\" aria-label=\"Monte o presente completo\">\n        <details class=\"kl-lv-xs js-lv-xs\">\n            <summary class=\"kl-lv-gsum\">\n                <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"8\" width=\"18\" height=\"13\" rx=\"1.5\"/><path d=\"M3 12h18M12 8v13M12 8c-2-4-6-4-6-1.5S10 8 12 8zm0 0c2-4 6-4 6-1.5S14 8 12 8z\"/></svg>\n                <span><b class=\"js-lv-gtitle\">Clique aqui e ganhe um presente</b><small class=\"js-lv-gsub\">Leve 2 peças e o chaveiro porta-joias vai de brinde.</small></span>\n                <i class=\"kl-lv-chev\" aria-hidden=\"true\"></i>\n            </summary>\n            <div class=\"kl-lv-xlist js-lv-xlist\"></div>\n            <div class=\"kl-lv-sum\">\n                <ol class=\"kl-lv-tiers js-lv-tiers\" aria-label=\"Brindes por quantidade de peças\"></ol>\n                <div class=\"kl-lv-sumrow\"><span class=\"js-lv-scount\">1 peça</span><strong class=\"js-lv-stotal\"></strong></div>\n                <div class=\"kl-lv-sumrow kl-lv-sumrow--soft\"><span class=\"js-lv-sinst\"></span><span class=\"js-lv-spix\"></span></div>\n                <div class=\"kl-lv-bar\" aria-hidden=\"true\"><i class=\"js-lv-fbar\"></i></div>\n                <p class=\"kl-lv-perk js-lv-fmsg\"></p>\n                <p class=\"kl-lv-perk js-lv-gmsg\"></p>\n            </div>\n        </details>\n    </aside>\n</section>\n\n<section class=\"kl-lv-hl\">\n    <div class=\"kl-lv-wrap kl-lv-rv\">\n        <h2>A semijoia que parece joia.</h2>\n        <p class=\"kl-lv-lede\">Elegância de verdade não chama atenção. Ela aparece nos detalhes: no brilho certo do ouro, na letra que cai de lado sobre a clavícula, no acabamento que ninguém diferencia de uma joia de vitrine.</p>\n        <div class=\"kl-lv-reel js-lv-reel\"></div>\n        <p class=\"kl-lv-quote\">Ninguém pergunta se é semijoia. Perguntam onde você comprou.</p>\n    </div>\n</section>\n\n<section class=\"kl-lv-band\">\n    <div class=\"kl-lv-wrap kl-lv-why kl-lv-rv\">\n        <figure><img src=\"__PHOTO_why__\" alt=\"Colar Liv sobre fundo claro, com a inicial na lateral\" loading=\"lazy\" width=\"1024\" height=\"1280\"></figure>\n        <div>\n            <h2 class=\"kl-lv-h2\">Parece joia porque é feito como joia.</h2>\n            <p class=\"kl-lv-lede\">Joia de vitrine se reconhece pelo que não aparece na foto. No Liv, são quatro detalhes.</p>\n            <ul class=\"kl-lv-marks\">\n                <li><i>i.</i><div><b>Desenho autoral</b><span>O Liv nasceu no papel da Jessica Magno. Não é modelo de catálogo: é uma peça que só existe na Kailah.</span></div></li>\n                <li><i>ii.</i><div><b>A inicial soldada a quente</b><span>Na ourivesaria, a letra é soldada na lateral da corrente, como se faz em joia. Não fica pendurada, não gira, cai sempre de lado.</span></div></li>\n                <li><i>iii.</i><div><b>Ouro 18k que mantém o brilho</b><span>Banho de 10 milésimos de ouro 18k, protegido por verniz cataforético contra o escurecimento. Garantia de 1 ano no banho.</span></div></li>\n                <li><i>iv.</i><div><b>Feito para a sua pele</b><span>Livre de níquel. Leve a ponto de você usar o dia inteiro e esquecer que está no pescoço.</span></div></li>\n            </ul>\n        </div>\n    </div>\n</section>\n\n<section class=\"kl-lv-band kl-lv-sand\">\n    <div class=\"kl-lv-wrap kl-lv-rv\">\n        <h2 class=\"kl-lv-h2\">Do café da manhã ao jantar, a mesma peça.</h2>\n        <div class=\"kl-lv-ways js-lv-ways\"></div>\n    </div>\n</section>\n\n<section class=\"kl-lv-band\" id=\"kl-lv-avaliacoes\">\n    <div class=\"kl-lv-wrap kl-lv-rvw kl-lv-rv\">\n        <div class=\"kl-lv-score\"><strong>5,0</strong><span aria-hidden=\"true\">★★★★★</span><p>Média de 7 avaliações de clientes que compraram o Colar Liv.</p></div>\n        <div class=\"kl-lv-quotes js-lv-quotes\"></div>\n    </div>\n</section>\n\n<section class=\"kl-lv-band kl-lv-sand\">\n    <div class=\"kl-lv-wrap kl-lv-rv\">\n        <h2 class=\"kl-lv-h2\">Liv ou Zara: duas formas de assinar com a sua inicial.</h2>\n        <p class=\"kl-lv-lede\">Os dois colares de inicial mais pedidos da Kailah saem da mesma bancada. Muda a presença que cada um tem no pescoço.</p>\n        <div class=\"kl-lv-vs\">\n            <article class=\"kl-lv-vs--me\"><img src=\"__PHOTO_vsLiv__\" alt=\"Colar Liv no pescoço\" loading=\"lazy\" width=\"1024\" height=\"704\"><div class=\"kl-lv-vs__in\"><h3>Colar Liv</h3><p class=\"kl-lv-tone\">A elegância discreta.</p><ul><li>Corrente de elos finos</li><li>Inicial menor, delicada</li><li>Para o dia a dia e para camadas</li></ul><p class=\"kl-lv-vs__pr js-lv-vs-livpr\"></p><button type=\"button\" class=\"kl-lv-btn js-lv-goto\">Escolher minha inicial</button></div></article>\n            <article><img src=\"__PHOTO_vsZara__\" alt=\"Colar Zara no pescoço\" loading=\"lazy\" width=\"640\" height=\"440\"><div class=\"kl-lv-vs__in\"><h3>Colar Zara</h3><p class=\"kl-lv-tone\">A elegância marcante.</p><ul><li>Corrente lisa e brilhante</li><li>Inicial maior, em evidência</li><li>Para quem quer a letra como protagonista</li></ul><p class=\"kl-lv-vs__pr js-lv-vs-zarapr\"></p><a class=\"kl-lv-lk\" href=\"/produtos/colar-zara1/\">Ver o Colar Zara</a></div></article>\n        </div>\n    </div>\n</section>\n\n<section class=\"kl-lv-band\">\n    <div class=\"kl-lv-wrap kl-lv-aut kl-lv-rv\">\n        <div>\n            <h2 class=\"kl-lv-h2\">Toda peça Kailah começa num desenho da Jessica.</h2>\n            <p>A Jessica Magno desenha cada peça. Na ourivesaria da Kailah, o desenho vira peça pelas mãos do ourives: solda a quente, montagem e acabamento à mão, testando proporção, espessura, resistência e conforto antes de qualquer colar levar o nome da marca.</p>\n            <p>É por isso que o Liv tem cara de joia. Ele foi desenhado, testado e corrigido até ficar do jeito que ela mesma usaria.</p>\n            <p class=\"kl-lv-sig\">Semijoias autorais que viram a sua assinatura.</p>\n        </div>\n        <img src=\"__PHOTO_author__\" alt=\"Jessica Magno, designer da Kailah\" loading=\"lazy\" width=\"1080\" height=\"1620\">\n    </div>\n</section>\n\n<section class=\"kl-lv-band kl-lv-sand\" id=\"kl-lv-duvidas\">\n    <div class=\"kl-lv-wrap kl-lv-rv\">\n        <h2 class=\"kl-lv-h2 kl-lv-center\">Antes de escolher a sua</h2>\n        <div class=\"kl-lv-faq\">\n            <details><summary>O Liv escurece?</summary><p>O banho de ouro 18k de 10 milésimos recebe verniz cataforético, que protege o brilho contra o escurecimento. Para durar mais, tire para tomar banho, nadar e treinar, e evite perfume, creme e protetor direto na peça. Se mesmo assim o banho perder a cor em até 1 ano, a Kailah repara ou substitui a peça.</p></details>\n            <details><summary>Dá alergia?</summary><p>O Liv é livre de níquel, o metal que mais causa reação em semijoia. É hipoalergênico e seguro para pele sensível.</p></details>\n            <details><summary>Posso tomar banho com ele?</summary><p>Não é o ideal. Água do chuveiro, mar e piscina, sabonete e suor em excesso desgastam qualquer banho de ouro. Tirar o colar nesses momentos é o que faz ele durar anos.</p></details>\n            <details><summary>Como funciona a garantia de 1 ano?</summary><p>Se o banho perder a cor ou houver defeito de fabricação, a Kailah repara ou substitui a peça, com o frete de volta por conta da marca. Se não houver conserto, você recebe crédito integral no valor da peça. A garantia não cobre danos por mau uso, peças arrebentadas ou banho desgastado por produtos químicos.</p></details>\n            <details class=\"js-lv-natal-faq\"><summary>Chega antes do Natal?</summary><p>Pedidos feitos até 17/12 chegam antes do Natal. O prazo exato para o seu CEP aparece no carrinho, antes de pagar.</p></details>\n            <details><summary>Quanto custa o frete?</summary><p>Acima de R$ 250 o frete é grátis. Abaixo disso, o valor é calculado pelo seu CEP no carrinho. Dois Livs, ou um Liv com um brinco ou um anel, já passam desse valor.</p></details>\n            <details><summary>Escolhi a letra errada. E agora?</summary><p>Você tem 7 dias corridos após receber para pedir a troca, com a peça sem uso e na embalagem original. É só chamar no WhatsApp ou escrever para contato@kailah.com.br com o número do pedido.</p></details>\n            <details><summary>Quais as formas de pagamento?</summary><p class=\"js-lv-faq-pay\">Cartão em até 4x sem juros, ou Pix com 3% de desconto (não acumulável com outras promoções).</p></details>\n        </div>\n    </div>\n</section>\n\n<section class=\"kl-lv-fin\">\n    <img src=\"__PHOTO_fin__\" alt=\"\" loading=\"lazy\" width=\"1920\" height=\"1080\">\n    <div class=\"kl-lv-wrap kl-lv-rv\">\n        <h2>Elegância é um detalhe. O seu tem uma inicial.</h2>\n        <p class=\"js-lv-fintx\">Pedidos até 17/12 chegam antes do Natal. Escolha a letra, a sua ou a de quem você ama.</p>\n        <button type=\"button\" class=\"kl-lv-btn kl-lv-btn--light js-lv-goto\">Escolher minha inicial</button>\n    </div>\n</section>\n\n<div class=\"kl-lv-stk js-lv-stk\"><div><b class=\"js-lv-kprice\"></b><small class=\"js-lv-ksub\"></small></div><button type=\"button\" class=\"kl-lv-btn js-lv-kbtn\">Escolher minha inicial</button></div>\n\n</div>\n";

    var ASSETS = "https://cdn.jsdelivr.net/gh/fioeditor/kailah@1/assets";
    var PID = 346640751;
    var PAGE_TAG = 'liv-conversao-v1';
    var NATAL_DEADLINE = new Date('2026-12-17T23:59:59-03:00');
    function img(name, size) { return CDN + name + '-' + (size || '1024-1024') + '.webp'; }

    // Extras offered in the gift area. Price, stock and the variant come from each product page.
    var EXTRAS = [
        { key: 'liv2', productId: PID, name: 'Outro Liv, outra inicial', desc: 'Para sua mãe, irmã ou amiga.', photo: 'img_2621-5c38d0df80a47476c717804256356451', letter: true },
        { key: 'lume', productId: 336935995, url: '/produtos/brinco-lume-5m3u0/', name: 'Brinco Lume', desc: 'Um ponto de luz em zircônia.', photo: 'wefib1w-feedd9742340dac44217757555585630' },
        { key: 'brisa', productId: 237923308, url: '/produtos/anel-brisa/', name: 'Anel Brisa', desc: 'Minimalista, delicado como o Liv.', photo: 'oysk3ak-0a7d5abdde1215c40317294254991602' }
    ];
    // Photos of the page sections (the purchase gallery comes from the product itself). One place to
    // swap them: files committed to assets/liv/ are referenced as ASSETS + '/liv/<file>'.
    var PHOTOS = {
        reel1: ASSETS + '/liv/reel-ouro.webp',
        reel2: ASSETS + '/liv/reel-solda.webp',
        reel3: ASSETS + '/liv/reel-inicial.webp',
        why: ASSETS + '/liv/detalhes.webp',
        way1: ASSETS + '/liv/ocasiao-reuniao.webp',
        way2: ASSETS + '/liv/ocasiao-jantar.webp',
        way3: ASSETS + '/liv/ocasiao-presente.webp',
        vsLiv: ASSETS + '/liv/card-liv.webp',
        vsZara: img('7-b0da79ba864cc9eeb717829510295172', '640-0'),
        author: ASSETS + '/jessica-1080.jpg',
        fin: ASSETS + '/liv/final.webp'
    };
    function photo(key) {
        if (!PHOTOS[key]) { throw new Error('Liv: photo "' + key + '" missing in PHOTOS'); }
        return PHOTOS[key];
    }
    var REEL = [['reel1', 'Ouro 18k', 'O brilho quente de joia.'], ['reel2', 'Soldada à mão', 'A letra cai sempre de lado.'], ['reel3', 'A sua inicial', 'Discreta. E impossível de não notar.']];
    var WAYS = [['way1', 'Manhã', 'Na reunião', 'Com camisa de seda ou blazer, o Liv é o acabamento que faz o look parecer pensado, sem parecer esforço.'], ['way2', 'Noite', 'No jantar', 'Com decote ou tomara que caia, a inicial de lado aparece no ponto exato da clavícula.'], ['way3', 'Presente', 'Para quem você admira', 'Com a inicial dela. Um presente para usar todos os dias, não para guardar na gaveta.']];
    // Reviews of the Colar Liv from the reviews app, confirmed by the owner (2026-12-11).
    var REVIEWS = [['Perfeito, vale cada centavo.', 'Anita B.', 1], ['O colar que eu comprei é lindo, veio antes do prazo e fiquei impressionada com o acabamento e qualidade. Virei cliente.', 'Déia A.', 0], ['O colar é lindo e super delicado.', 'Ana Carolina M.', 1], ['Gostei da qualidade e da delicadeza do produto!', 'Roselia B.', 1], ['Tenho 3 colares e amo!', 'Aline B.', 0], ['Perfeito!!! Muito lindo e envio rápido!!!', 'Cassia', 1]];

    var state = { gallery: [], letterOut: false, variants: [], price: 0, pixRate: 0, installments: 1, letter: null, letter2: null, sel: {}, extras: {}, busy: false };


    // Measurement: events go to the GTM dataLayer already on the store; add-to-cart itself is
    // reported by the platform because the cart goes through LS.addToCartEnhanced.
    function track(name, params) { trackEvent({ kl_page: PAGE_TAG, product_id: PID }, name, params); }

    /* ---------- data ---------- */

    function readOwnVariants() {
        var sp = document.getElementById('single-product');
        var list = JSON.parse(sp.getAttribute('data-variants'));
        if (!list.length) { throw new Error('Liv: no variants on the page'); }
        state.variants = list;
        var v = list.filter(function (x) { return x.available; })[0] || list[0];
        state.price = v.price_number;
        var pix = money(v.price_with_payment_discount_short);
        state.pixRate = pix && pix < v.price_number ? 1 - pix / v.price_number : 0;
        state.installments = interestFree(v);
    }
    function variantFor(letter) { return state.variants.filter(function (v) { return v.option0 === letter; })[0] || null; }

    /* ---------- gallery ---------- */

    // The gallery is the product's own Nuvemshop gallery, read from the theme slider (hidden), so
    // photos added or reordered in the admin show up here. Entries are CDN bases without the size.
    function imageBase(url) {
        var m = String(url || '').match(/((?:https?:)?\/\/[^\s,]+?)-\d+-\d+\.(?:webp|jpe?g|png)/i);
        return m ? (m[1].indexOf('//') === 0 ? 'https:' + m[1] : m[1]) : null;
    }
    function readGallery() {
        var seen = {};
        state.gallery = $$('#single-product .js-swiper-product .swiper-slide:not(.swiper-slide-duplicate) img').map(function (i) {
            return imageBase(i.getAttribute('data-srcset') || i.getAttribute('srcset') || i.getAttribute('data-src') || i.getAttribute('src'));
        }).filter(function (b) { if (!b || seen[b]) { return false; } seen[b] = true; return true; });
        if (!state.gallery.length) { throw new Error('Liv: product gallery not found in the theme'); }
    }
    function renderGallery(first) {
        var list = first ? [first].concat(state.gallery.filter(function (g) { return g !== first; })) : state.gallery;
        var stage = $('.js-lv-stage');
        stage.innerHTML = list.map(function (g, i) {
            return '<img src="' + g + '-1024-1024.webp" alt="Colar Liv, foto ' + (i + 1) + '" width="1024" height="1024" ' + (i ? 'loading="lazy"' : 'fetchpriority="high"') + ' decoding="async">';
        }).join('');
        $('.js-lv-thumbs').innerHTML = list.map(function (g, i) {
            var src = g + '-100-0.webp';
            return '<button type="button" data-i="' + i + '" aria-label="Ver foto ' + (i + 1) + '"' + (i ? '' : ' aria-current="true"') + '><img src="' + src + '" alt="" loading="lazy" width="62" height="62"></button>';
        }).join('');
        stage.scrollLeft = 0;
        markGallery();
    }
    function galleryIndex() { var s = $('.js-lv-stage'); return Math.round(s.scrollLeft / Math.max(1, s.clientWidth)); }
    function galleryGo(i) {
        var s = $('.js-lv-stage'), n = s.children.length;
        i = (i + n) % n;
        s.scrollTo({ left: i * s.clientWidth, behavior: smooth() });
    }
    function markGallery() {
        var c = galleryIndex(), n = $('.js-lv-stage').children.length;
        $$('.js-lv-thumbs button').forEach(function (b, i) { if (i === c) { b.setAttribute('aria-current', 'true'); } else { b.removeAttribute('aria-current'); } });
        setText($('.js-lv-count'), (c + 1) + ' / ' + n);
    }
    function wireGallery() {
        var stage = $('.js-lv-stage');
        $('.js-lv-thumbs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { galleryGo(Number(b.getAttribute('data-i'))); } });
        $('.js-lv-prev').addEventListener('click', function () { galleryGo(galleryIndex() - 1); });
        $('.js-lv-next').addEventListener('click', function () { galleryGo(galleryIndex() + 1); });
        stage.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowRight') { galleryGo(galleryIndex() + 1); }
            if (e.key === 'ArrowLeft') { galleryGo(galleryIndex() - 1); }
        });
        stage.addEventListener('scroll', function () { requestAnimationFrame(markGallery); }, { passive: true });
        renderGallery();
    }

    /* ---------- letters ---------- */

    function renderLetters() {
        $('.js-lv-letters').innerHTML = state.variants.map(function (v) {
            var L = v.option0, out = !v.available;
            return '<button type="button" data-l="' + esc(L) + '" aria-pressed="' + (L === state.letter) + '"' + (out ? ' class="kl-lv-out" aria-label="' + esc(L) + ', esgotada: entrar na lista de espera"' : '') + '>' + esc(L) + '</button>';
        }).join('');
    }
    // Mirrors the letter on the theme's hidden select: the waitlist app (Cheguei) listens to the
    // theme's variant change and shows its "Lista de espera" button for sold-out letters.
    function syncThemeLetter(L) {
        var sel = document.querySelector('#single-product select.js-variation-option');
        if (!sel) { if (window.console) { console.error('[kailah-liv] theme variant select not found'); } return; }
        sel.value = L;
        sel.dispatchEvent(new Event('change', { bubbles: true }));
    }
    function pickLetter(L) {
        var v = variantFor(L);
        if (!v) { return; }
        state.letter = L;
        state.letterOut = !v.available;
        renderLetters();
        $('.js-lv-pick').open = false;
        syncThemeLetter(L);
        var note = state.letterOut
            ? 'A letra ' + L + ' está esgotada. Entre na lista de espera e avisamos quando ela voltar.'
            : v.stock != null && v.stock <= 5
            ? 'Letra ' + L + ': ' + (v.stock === 1 ? 'resta 1 peça' : 'restam ' + v.stock + ' peças') + ' em estoque.'
            : 'Letra ' + L + ' escolhida. Pronta para envio.';
        setText($('.js-lv-lnote'), note);
        setText($('.js-lv-msg'), '');
        var letterImg = imageBase(v.image_url);
        if (letterImg) { renderGallery(letterImg); }
        track('kl_liv_letter', { letter: L, available: !state.letterOut });
        update();
    }

    /* ---------- gift area ---------- */

    function letterOptions() {
        return '<option value="">Escolha a inicial</option>' + state.variants.filter(function (v) { return v.available; }).map(function (v) {
            return '<option' + (v.option0 === state.letter2 ? ' selected' : '') + '>' + esc(v.option0) + '</option>';
        }).join('');
    }
    function renderExtras() {
        $('.js-lv-xlist').innerHTML = EXTRAS.map(function (x) {
            var d = state.extras[x.key];
            var ok = d && d.ok;
            var price = d ? d.price : null;
            var low = ok && d.stock != null && d.stock <= 5 ? ' Últimas ' + d.stock + ' peças.' : '';
            return '<label class="kl-lv-xi"' + (ok ? '' : ' data-na') + '><input type="checkbox" data-k="' + x.key + '"' + (state.sel[x.key] ? ' checked' : '') + (ok ? '' : ' disabled') + '>' +
                '<img src="' + img(x.photo, '100-0') + '" alt="" loading="lazy" width="52" height="52">' +
                '<span><b>' + esc(x.name) + '</b><p>' + esc(ok ? x.desc + low : (d ? 'Indisponível no momento.' : 'Carregando…')) + '</p>' +
                (price ? '<span class="kl-lv-xp">+ ' + brl(price) + '</span>' : '') +
                (x.letter && state.sel[x.key] ? '<select class="js-lv-l2" aria-label="Inicial do segundo Liv">' + letterOptions() + '</select>' : '') +
                '</span></label>';
        }).join('');
    }
    function renderTiers() {
        $('.js-lv-tiers').innerHTML = GIFTS.map(function (g) {
            return '<li data-qty="' + g.qty + '"><img src="' + CDN + g.photo + '" alt="" loading="lazy" width="46" height="46"><span>' + g.short + '<br>' + pieces(g.qty) + '</span></li>';
        }).join('');
    }

    /* ---------- totals ---------- */

    function selection() {
        var t = state.price, n = 1;
        EXTRAS.forEach(function (x) {
            var d = state.extras[x.key];
            if (state.sel[x.key] && d && d.ok) { t += d.price; n++; }
        });
        return { t: Math.round(t * 100) / 100, n: n };
    }
    function update() {
        var s = selection();
        var cart = cartState();
        var n = state.installments;
        var allPieces = s.n + cart.count;
        var allTotal = s.t + cart.total;

        setText($('.js-lv-inst-n'), n > 1 ? n + 'x de' : '');
        setText($('.js-lv-inst'), brl(n > 1 ? state.price / n : state.price));
        setText($('.js-lv-price'), brl(state.price));
        $('.js-lv-pix-wrap').hidden = !state.pixRate;
        setText($('.js-lv-pix'), brl(state.price * (1 - state.pixRate)));

        setText($('.js-lv-pick-l'), state.letter ? 'Sua inicial' : 'Escolha sua inicial');
        $('.js-lv-pick-v').innerHTML = state.letter ? '<b>' + esc(state.letter) + '</b>trocar' : 'ver as 26 letras';

        var gift = null, next = null;
        GIFTS.forEach(function (g) { if (allPieces >= g.qty) { gift = g; } else if (!next) { next = g; } });
        setText($('.js-lv-gtitle'), s.n > 1 ? 'Seu presente: ' + pieces(s.n) : 'Clique aqui e ganhe um presente');
        setText($('.js-lv-gsub'), gift ? 'Brinde liberado: ' + gift.name.toLowerCase() + '.' : 'Leve 2 peças e o chaveiro porta-joias vai de brinde.');
        $$('.js-lv-tiers li').forEach(function (li) { li.classList.toggle('is-on', allPieces >= Number(li.getAttribute('data-qty'))); });
        setText($('.js-lv-scount'), pieces(s.n));
        setText($('.js-lv-stotal'), brl(s.t));
        setText($('.js-lv-sinst'), n > 1 ? n + 'x de ' + brl(s.t / n) + ' sem juros' : '');
        setText($('.js-lv-spix'), state.pixRate ? brl(s.t * (1 - state.pixRate)) + ' no Pix' : '');
        $('.js-lv-fbar').style.width = Math.min(100, allTotal / FREE_SHIPPING * 100) + '%';
        $('.js-lv-fmsg').innerHTML = allTotal >= FREE_SHIPPING
            ? '<b>Frete grátis liberado</b> para o seu pedido.'
            : 'Faltam <b>' + brl(FREE_SHIPPING - allTotal) + '</b> para o frete grátis.';
        var cartNote = cart.count ? ' (contando o que já está na sua sacola)' : '';
        $('.js-lv-gmsg').innerHTML = gift
            ? 'Brinde liberado: <b>' + gift.name.toLowerCase() + '</b>' + cartNote + '.' + (next ? ' Com ' + pieces(next.qty) + ', vira ' + next.short.toLowerCase() + '.' : '')
            : 'Leve 2 peças e ganhe um <b>chaveiro porta-joias</b>.';

        var need2 = state.sel.liv2 && !state.letter2;
        var label = !state.letter ? 'Escolher minha inicial'
            : state.letterOut ? 'Entrar na lista de espera · letra ' + state.letter
            : need2 ? 'Escolha a inicial do segundo Liv'
            : s.n > 1 ? 'Comprar ' + pieces(s.n) + ' · ' + brl(s.t)
            : 'Comprar meu Liv · letra ' + state.letter;
        if (!state.busy) { setText($('.js-lv-buy'), label); }
        setText($('.js-lv-kprice'), brl(s.t));
        setText($('.js-lv-ksub'), n > 1 ? n + 'x de ' + brl(s.t / n) + ' sem juros' : '');
        setText($('.js-lv-kbtn'), !state.letter ? 'Escolher minha inicial' : state.letterOut ? 'Lista de espera' : need2 ? 'Escolher minha inicial' : 'Comprar agora');
        setText($('.js-lv-vs-livpr'), brl(state.price) + (n > 1 ? ' · ' + n + 'x de ' + brl(state.price / n) : ''));
        setText($('.js-lv-faq-pay'), 'Cartão em até ' + n + 'x sem juros' + (state.pixRate ? ', ou Pix com ' + Math.round(state.pixRate * 100) + '% de desconto (não acumulável com outras promoções).' : '.'));
    }

    /* ---------- cart ---------- */

    function setMsg(html) { $('.js-lv-msg').innerHTML = html; }

    // Opens the Cheguei form through the app's own button (rendered in the hidden theme form after
    // the variant change). The app may take a moment to react, so it is polled briefly.
    function waitlist(source) {
        track('kl_liv_waitlist_click', { letter: state.letter, source: source || 'hero' });
        setMsg('');
        var tries = 0;
        (function find() {
            var b = $$('#single-product [id^="nube-sdk-slot"] button').filter(function (x) { return /lista de espera/i.test(x.textContent); })[0];
            if (b) { b.click(); return; }
            if (++tries < 15) { setTimeout(find, 200); return; }
            if (window.console) { console.error('[kailah-liv] waitlist button (Cheguei) not found'); }
            setMsg('Não deu para abrir a lista de espera. <a href="https://wa.me/5515936182043" target="_blank" rel="noopener">Fale com a gente no WhatsApp</a> e reservamos a sua letra.');
        })();
    }

    function buy(source) {
        if (state.busy) { return; }
        if (!state.letter) {
            var pick = $('.js-lv-pick');
            pick.open = true;
            pick.scrollIntoView({ behavior: smooth(), block: 'center' });
            var first = $('.js-lv-letters button:not([disabled])');
            if (first) { first.focus({ preventScroll: true }); }
            return;
        }
        if (state.letterOut) { waitlist(source); return; }
        if (state.sel.liv2 && !state.letter2) {
            var xs = $('.js-lv-xs');
            xs.open = true;
            xs.scrollIntoView({ behavior: smooth(), block: 'center' });
            var sel = $('.js-lv-l2');
            if (sel) { sel.focus({ preventScroll: true }); }
            return;
        }
        var s = selection();
        var btn = $('.js-lv-buy');
        state.busy = true;
        btn.setAttribute('aria-busy', 'true');
        btn.textContent = 'Levando para a sacola…';
        setMsg('');
        track('kl_liv_buy_click', { letter: state.letter, pieces: s.n, value: s.t, source: source || 'hero', extras: EXTRAS.filter(function (x) { return state.sel[x.key]; }).map(function (x) { return x.key; }).join(',') });
        var failed = [];
        addToCart({ add_to_cart: PID, 'variation[0]': state.letter, quantity: 1 })
            .then(function () {
                return EXTRAS.filter(function (x) { return state.sel[x.key] && state.extras[x.key] && state.extras[x.key].ok; }).reduce(function (chain, x) {
                    return chain.then(function () {
                        var fields = { add_to_cart: x.productId, quantity: 1 };
                        if (x.letter) { fields['variation[0]'] = state.letter2; }
                        return addToCart(fields).catch(function (err) {
                            failed.push(x.name);
                            if (window.console) { console.error('[kailah-liv]', err); }
                        });
                    });
                }, Promise.resolve());
            })
            .then(function () {
                if (!failed.length) { location.href = '/comprar/'; return; }
                state.busy = false;
                btn.removeAttribute('aria-busy');
                update();
                setMsg('Seu Liv foi para a sacola, mas não deu para incluir: ' + esc(failed.join(', ')) + '. <a href="/comprar/">Ver sacola</a>');
            })
            .catch(function (err) {
                if (window.console) { console.error('[kailah-liv]', err); }
                state.busy = false;
                btn.removeAttribute('aria-busy');
                update();
                setMsg('Não deu para colocar o Liv na sacola. Tente de novo ou <a href="https://wa.me/5515936182043" target="_blank" rel="noopener">fale com a gente no WhatsApp</a>.');
            });
    }

    /* ---------- live data ---------- */

    function loadExtras() {
        EXTRAS.forEach(function (x) {
            if (x.letter) {
                state.extras[x.key] = { ok: state.variants.some(function (v) { return v.available; }), price: state.price, stock: null };
                return;
            }
            fetchVariants(x.url).then(function (list) {
                var v = list.length === 1 ? list[0] : null;
                state.extras[x.key] = v ? { ok: !!v.available, price: v.price_number, stock: v.stock } : { ok: false, price: null, stock: null };
                if (!state.extras[x.key].ok) { state.sel[x.key] = false; }
            }).catch(function (err) {
                state.extras[x.key] = { ok: false, price: null, stock: null };
                if (window.console) { console.error('[kailah-liv]', err); }
            }).then(function () { renderExtras(); update(); });
        });
        renderExtras();
        fetchVariants('/produtos/colar-zara1/').then(function (list) {
            var v = list.filter(function (x) { return x.available; })[0] || list[0];
            var n = interestFree(v);
            setText($('.js-lv-vs-zarapr'), brl(v.price_number) + (n > 1 ? ' · ' + n + 'x de ' + brl(v.price_number / n) : ''));
        }).catch(function (err) { if (window.console) { console.error('[kailah-liv]', err); } });
    }

    function natal() {
        var now = new Date();
        if (now > NATAL_DEADLINE) {
            $('.js-lv-natal').hidden = true;
            $('.js-lv-natal-faq').hidden = true;
            setText($('.js-lv-fintx'), 'Escolha a letra, a sua ou a de quem você ama.');
            return;
        }
        var d = Math.floor((NATAL_DEADLINE - now) / 864e5);
        setText($('.js-lv-natal-tx'), d < 1 ? 'Hoje é o último dia para receber antes do Natal.' : d === 1 ? 'Falta 1 dia para o prazo de Natal.' : 'Faltam ' + d + ' dias para o prazo de Natal.');
    }

    function renderSections() {
        $('.js-lv-reel').innerHTML = REEL.map(function (r) {
            return '<figure><div class="kl-lv-ph"><img src="' + photo(r[0]) + '" alt="' + esc(r[1]) + '" loading="lazy" width="1024" height="1024"></div><figcaption>' + esc(r[1]) + '<span>' + esc(r[2]) + '</span></figcaption></figure>';
        }).join('');
        $('.js-lv-ways').innerHTML = WAYS.map(function (w) {
            return '<div><img src="' + photo(w[0]) + '" alt="' + esc(w[2]) + '" loading="lazy" width="1024" height="1280"><h3>' + esc(w[2]) + '</h3><p><em>' + esc(w[1]) + '.</em> ' + esc(w[3]) + '</p></div>';
        }).join('');
        $('.js-lv-quotes').innerHTML = REVIEWS.map(function (r) {
            return '<blockquote><q>' + esc(r[0]) + '</q><cite><b>' + esc(r[1]) + '</b>' + (r[2] ? '<span class="kl-lv-ver">Compra verificada</span>' : '') + '</cite></blockquote>';
        }).join('');
    }

    function wireMotion() {
        var buyBtn = $('.js-lv-buy'), stk = $('.js-lv-stk'), queued = false;
        // Position check instead of an IntersectionObserver: a fast jump past the button (anchor,
        // fling) never makes it intersect, so the observer would not fire.
        function sticky() {
            queued = false;
            var on = buyBtn.getBoundingClientRect().bottom < 0;
            stk.classList.toggle('is-on', on);
            root.classList.toggle('kl-lv-stk-on', on);
        }
        window.addEventListener('scroll', function () { if (!queued) { queued = true; requestAnimationFrame(sticky); } }, { passive: true });
        sticky();
        if (!('IntersectionObserver' in window)) { $$('.kl-lv-rv').forEach(function (el) { el.classList.add('kl-lv-in'); }); return; }
        var rv = new IntersectionObserver(function (es) {
            es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('kl-lv-in'); rv.unobserve(e.target); } });
        }, { threshold: 0.1 });
        $$('.kl-lv-rv').forEach(function (el) { rv.observe(el); });
    }

    function wire() {
        $('.js-lv-letters').addEventListener('click', function (e) {
            var b = e.target.closest('button');
            if (b && !b.disabled) { pickLetter(b.getAttribute('data-l')); }
        });
        $('.js-lv-pick').addEventListener('toggle', function () { if (this.open) { track('kl_liv_letters_open'); } });
        $('.js-lv-xs').addEventListener('toggle', function () { track(this.open ? 'kl_liv_gift_open' : 'kl_liv_gift_close'); });
        $('.js-lv-xlist').addEventListener('change', function (e) {
            var t = e.target;
            if (t.classList.contains('js-lv-l2')) { state.letter2 = t.value || null; update(); return; }
            var k = t.getAttribute('data-k');
            if (!k) { return; }
            state.sel[k] = t.checked;
            if (k === 'liv2' && !t.checked) { state.letter2 = null; }
            track('kl_liv_extra', { extra: k, checked: t.checked });
            renderExtras();
            update();
            if (k === 'liv2' && t.checked) { var s = $('.js-lv-l2'); if (s) { s.focus(); } }
        });
        $('.js-lv-buy').addEventListener('click', function () { buy('hero'); });
        $('.js-lv-kbtn').addEventListener('click', function () { buy('sticky'); });
        $$('.js-lv-goto').forEach(function (b) {
            b.addEventListener('click', function () {
                $('#kl-lv-comprar').scrollIntoView({ behavior: smooth(), block: 'start' });
                if (!state.letter) { $('.js-lv-pick').open = true; }
            });
        });
        if (window.MutationObserver) {
            var queued = false;
            var mo = new MutationObserver(function () {
                if (queued) { return; }
                queued = true;
                setTimeout(function () { queued = false; update(); }, 120);
            });
            var sub = document.querySelector('.js-cart-subtotal');
            if (sub) { mo.observe(sub, { attributes: true, attributeFilter: ['data-priceraw'] }); }
            $$('.js-ajax-cart-list').forEach(function (l) { mo.observe(l, { childList: true, subtree: true }); });
        }
    }

    function addStyles() {
        var style = document.createElement('style');
        style.id = 'kl-liv-css';
        style.textContent = CSS;
        document.head.appendChild(style);
        var font = document.createElement('link');
        font.rel = 'stylesheet';
        font.href = 'https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Barlow:wght@400;500;600&display=swap';
        document.head.appendChild(font);
    }

    function build() {
        var sp = document.getElementById('single-product');
        if (!sp || !window.LS || !window.jQueryNuvem) { throw new Error('Liv: theme product block or LS missing'); }
        readOwnVariants();
        readGallery();
        addStyles();
        var wrap = document.createElement('div');
        wrap.innerHTML = HTML.replace(/__PHOTO_(\w+)__/g, function (m, key) { return photo(key); });
        sp.parentNode.insertBefore(wrap.firstElementChild, sp);
        root.classList.add('kl-lv');
        renderSections();
        renderTiers();
        renderLetters();
        wireGallery();
        wire();
        natal();
        wireMotion();
        update();
        reveal();
        loadExtras();
        track('kl_liv_view');
    }

    // Exposed for the Zara engine, which loads this file only on the Liv page.
    window.KailahLiv = {
        start: function () {
            if (root.classList.contains('kl-lv')) { reveal(); return true; }
            try {
                build();
                return true;
            } catch (err) {
                root.classList.remove('kl-lv');
                var page = document.querySelector('.kl-lv-page');
                if (page) { page.remove(); }
                var css = document.getElementById('kl-liv-css');
                if (css) { css.remove(); }
                if (window.console) { console.error('[kailah-liv]', err); }
                return false;
            }
        }
    };
})();
