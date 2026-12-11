(function () {
    'use strict';

    var CSS = __CSS__;
    var HTML = __HTML__;

    var ASSETS = '__ASSETS__';
    var PID = 346640751;
    var PAGE_TAG = 'liv-conversao-v1';
    var FREE_SHIPPING = 250;
    var NATAL_DEADLINE = new Date('2026-12-17T23:59:59-03:00');
    var CDN = 'https://acdn-us.mitiendanube.com/stores/002/193/416/products/';
    function img(name, size) { return CDN + name + '-' + (size || '1024-1024') + '.webp'; }

    // Extras offered in the gift area. Price, stock and the variant come from each product page.
    var EXTRAS = [
        { key: 'liv2', productId: PID, name: 'Outro Liv, outra inicial', desc: 'Para sua mãe, irmã ou amiga.', photo: 'img_2621-5c38d0df80a47476c717804256356451', letter: true },
        { key: 'lume', productId: 336935995, url: '/produtos/brinco-lume-5m3u0/', name: 'Brinco Lume', desc: 'Um ponto de luz em zircônia.', photo: 'wefib1w-feedd9742340dac44217757555585630' },
        { key: 'brisa', productId: 237923308, url: '/produtos/anel-brisa/', name: 'Anel Brisa', desc: 'Minimalista, delicado como o Liv.', photo: 'oysk3ak-0a7d5abdde1215c40317294254991602' }
    ];
    // Same tiers as the Cashing app (checked 2026-12-10); the app adds the gift itself.
    var GIFTS = [
        { qty: 2, name: 'chaveiro porta-joias', short: 'Chaveiro', photo: 'whatsapp-image-2026-11-19-at-10-37-02-484d71cb32de1c0dd517950954596851-640-0-1-119f9651f31729bac117955567959417-1024-1024.webp', match: 'CHAVEIRO PORTA JOIAS' },
        { qty: 3, name: 'bandeja porta-joias', short: 'Bandeja', photo: 'img_5614-91843b8244225edc6f17954687006797-640-0-46ce9356b7993a404017955571273260-1024-1024.webp', match: 'BANDEJA PORTA JOIAS' },
        { qty: 5, name: 'estojo porta-joias', short: 'Estojo', photo: 'estojo-marrom-bba496cc814014977e17951096540026-640-0-f15f8a7883993a9b6417955571830338-1024-1024.webp', match: 'ESTOJO PORTA JOIAS' }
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

    var root = document.documentElement;
    var state = { gallery: [], letterOut: false, variants: [], price: 0, pixRate: 0, installments: 1, letter: null, letter2: null, sel: {}, extras: {}, busy: false };

    function reveal() { root.classList.remove('kl-loading'); }
    function $(sel, ctx) { return (ctx || document).querySelector(sel); }
    function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
    function brl(n) {
        var parts = (Math.round(n * 100) / 100).toFixed(2).split('.');
        return 'R$ ' + parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ',' + parts[1];
    }
    function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
    function smooth() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'; }
    function pieces(n) { return n + (n === 1 ? ' peça' : ' peças'); }
    function setText(el, text) { if (el && el.textContent !== text) { el.textContent = text; } }

    // Measurement: events go to the GTM dataLayer already on the store; add-to-cart itself is
    // reported by the platform because the cart goes through LS.addToCartEnhanced.
    function track(name, params) {
        try {
            window.dataLayer = window.dataLayer || [];
            var ev = { event: name, kl_page: PAGE_TAG, product_id: PID };
            Object.keys(params || {}).forEach(function (k) { ev[k] = params[k]; });
            window.dataLayer.push(ev);
        } catch (e) {}
    }

    /* ---------- data ---------- */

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
    function money(text) {
        var n = parseFloat(String(text || '').replace(/[^\d,]/g, '').replace(',', '.'));
        return isNaN(n) ? null : n;
    }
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
    function cartState() {
        var sub = document.querySelector('.js-cart-subtotal');
        var total = sub ? Number(sub.getAttribute('data-priceraw')) / 100 : 0;
        var count = 0;
        $$('.js-ajax-cart-list .js-cart-item').forEach(function (row) {
            if (row.getAttribute('data-gift') === 'true') { return; }
            var text = (row.textContent || '').toUpperCase();
            for (var i = 0; i < GIFTS.length; i++) { if (text.indexOf(GIFTS[i].match) !== -1) { return; } }
            var input = row.querySelector('.js-cart-quantity-input');
            count += input ? (parseInt(input.value, 10) || 0) : 1;
        });
        return { total: isNaN(total) ? 0 : total, count: count };
    }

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
            var L = v.option0, out = !v.available, low = !out && v.stock != null && v.stock <= 5;
            return '<button type="button" data-l="' + esc(L) + '" aria-pressed="' + (L === state.letter) + '"' + (out ? ' class="kl-lv-out" aria-label="' + esc(L) + ', esgotada: entrar na lista de espera"' : low ? ' class="kl-lv-low"' : '') + '>' + esc(L) + '</button>';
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
        setText($('.js-lv-gsub'), gift ? 'Brinde liberado: ' + gift.name + '.' : 'Leve 2 peças e o chaveiro porta-joias vai de brinde.');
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
            ? 'Brinde liberado: <b>' + gift.name + '</b>' + cartNote + '.' + (next ? ' Com ' + pieces(next.qty) + ', vira ' + next.short.toLowerCase() + '.' : '')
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
