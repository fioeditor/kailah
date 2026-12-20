(function () {
    'use strict';

    var ASSETS = '__ASSETS__';
    var CSS = __CSS__;
    var HTML = __HTML__;

    var BOX_PRODUCT = 385569694;
    // Native Nuvemshop kits (Box + colar). Price, installments and letter stock come from the kit pages.
    var KITS = {
        zara: { url: '/produtos/box-zara-1cc21/', colar: 226136895, name: 'Colar Zara', short: 'Zara', photo: 'zara.jpg' },
        liv: { url: '/produtos/box-liv-n5116/', colar: 346640751, name: 'Colar Liv', short: 'Liv', photo: 'liv.jpg' }
    };
    var FREE_SHIPPING = 250;
    var WHATSAPP = 'https://wa.me/5515936182043';

    var root = document.documentElement;
    var state = { colar: null, letter: null, kits: {}, extras: [], busy: false };

    function reveal() { root.classList.remove('kl-loading'); }
    function $(sel, ctx) { return (ctx || document).querySelector(sel); }
    function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
    function brl(n) {
        var parts = n.toFixed(2).split('.');
        return 'R$ ' + parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ',' + parts[1];
    }
    function smooth() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'; }

    function productId() {
        try {
            if (window.LS && LS.product && LS.product.id) { return Number(LS.product.id); }
        } catch (e) {}
        var sp = document.querySelector('#single-product[data-variants]');
        var m = sp && sp.getAttribute('data-variants').match(/"product_id":(\d+)/);
        return m ? Number(m[1]) : null;
    }

    /* ---------- reading product and kit pages ---------- */

    function fetchPage(url) {
        return fetch(url, { credentials: 'same-origin' }).then(function (r) {
            if (!r.ok) { throw new Error(url + ' HTTP ' + r.status); }
            return r.text();
        });
    }
    function pageVariants(text, url) {
        var m = text.match(/id="single-product"[^>]*data-variants="([^"]*)"/);
        if (!m) { throw new Error(url + ': data-variants not found'); }
        var t = document.createElement('textarea');
        t.innerHTML = m[1];
        return JSON.parse(t.value);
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
    function parseKit(text, url) {
        var id = text.match(/LS\.kit_id = (\d+)/);
        if (!id) { throw new Error(url + ': LS.kit_id not found'); }
        var re = /product_id: (\d+),\s*kit_component_id: (\d+),[\s\S]*?quantity: (\d+),\s*default_variant_id: (\d+),[\s\S]*?default_available: (true|false),\s*variants: (\[[^\n]*\])/g;
        var comps = [], m;
        while ((m = re.exec(text))) {
            comps.push({
                productId: Number(m[1]),
                kcId: Number(m[2]),
                qty: Number(m[3]),
                defaultVariant: Number(m[4]),
                available: m[5] === 'true',
                variants: JSON.parse(m[6])
            });
        }
        if (!comps.length) { throw new Error(url + ': LS.kit_components not found'); }
        var v = pageVariants(text, url)[0];
        return { id: Number(id[1]), price: v.price_number, available: !!v.available, parcels: interestFree(v), comps: comps };
    }

    function colarComp(key) {
        var kit = state.kits[key];
        if (!kit) { return null; }
        return kit.comps.filter(function (c) { return c.productId === KITS[key].colar; })[0] || null;
    }
    function othersAvailable(key) {
        return state.kits[key].comps.every(function (c) {
            if (c.productId === KITS[key].colar) { return true; }
            return c.available || c.variants.some(function (v) { return v.available; });
        });
    }
    function letterVariant(key, letter) {
        var comp = colarComp(key);
        return comp && comp.variants.filter(function (v) { return v.option0 === letter; })[0];
    }
    function kitSelections(key, letter) {
        return state.kits[key].comps.map(function (c) {
            var variant = c.productId === KITS[key].colar
                ? letterVariant(key, letter).variant_id
                : (c.defaultVariant || (c.variants[0] && c.variants[0].variant_id));
            return { kit_component_id: c.kcId, variant_id: variant, quantity: c.qty };
        });
    }

    /* ---------- page state ---------- */

    function total() {
        var t = state.colar && state.kits[state.colar] ? state.kits[state.colar].price : 0;
        state.extras.forEach(function (x) { if (x.input.checked) { t += x.price; } });
        return Math.round(t * 100) / 100;
    }
    function lowestKit() {
        var prices = Object.keys(state.kits).map(function (k) { return state.kits[k].price; });
        return prices.length ? Math.min.apply(null, prices) : null;
    }

    function update() {
        var t = total();
        var kit = state.colar && state.kits[state.colar];
        var parcels = kit ? kit.parcels : 0;
        var low = lowestKit();
        // The "from" label sits on its own small line so the price stays on one line on phones.
        $('.js-bx-total-pr').innerHTML = kit ? brl(t) : (low ? '<small>a partir de</small>' + brl(low) : '');
        $('.js-bx-parc').textContent = kit && parcels > 1 ? 'ou ' + parcels + 'x de ' + brl(t / parcels) + ' sem juros' : '';
        $('.js-bx-sticky-pr').textContent = kit ? brl(t) : (low ? 'a partir de ' + brl(low) : '');

        var extras = state.extras.filter(function (x) { return x.input.checked; }).map(function (x) { return x.name; });
        var colarTx = state.colar ? KITS[state.colar].name + (state.letter ? ' com a letra ' + state.letter : ' com a inicial') : 'colar com a inicial';
        $('.js-bx-items').innerHTML = 'No seu box: <b>' + colarTx + ', foto Polaroid, porta-joias e a caixa</b>' + (extras.length ? ' + ' + extras.join(', ') : '');
        writeCaption(state.colar && state.letter ? KITS[state.colar].short + ', letra ' + state.letter + ', para ela' : '');

        var missing = FREE_SHIPPING - t;
        var shipTx = $('.js-bx-ship-tx'), bar = $('.js-bx-bar');
        if (!kit) { shipTx.textContent = 'Frete grátis a partir de ' + brl(FREE_SHIPPING); bar.style.width = '0%'; }
        else if (missing > 0) { shipTx.innerHTML = 'Faltam <b>' + brl(missing) + '</b> para o frete grátis'; bar.style.width = Math.min(100, t / FREE_SHIPPING * 100) + '%'; }
        else { shipTx.innerHTML = '<b>Frete grátis</b> neste pedido'; bar.style.width = '100%'; }

        $('.js-bx-sticky-tx').textContent = !state.colar ? 'Box de Natal · escolha o colar'
            : (!state.letter ? KITS[state.colar].name + ' · escolha a letra' : KITS[state.colar].name + ' · letra ' + state.letter);
        var ready = !!(kit && state.letter);
        $('.js-bx-cta').setAttribute('aria-disabled', ready ? 'false' : 'true');
        if (ready && !state.busy) { setMsg(''); }
    }

    // The caption under the letters is written by hand each time the choice changes.
    function writeCaption(text) {
        var el = $('.js-bx-caption');
        if (el.textContent === text) { return; }
        el.textContent = text;
        el.classList.remove('is-writing');
        if (text) {
            void el.offsetWidth;
            el.classList.add('is-writing');
        }
    }

    function setMsg(text, isHtml) {
        var el = $('.js-bx-msg');
        if (isHtml) { el.innerHTML = text; } else { el.textContent = text; }
    }

    function renderLetters() {
        var grid = $('.js-bx-letters');
        grid.innerHTML = '';
        var comp = colarComp(state.colar);
        if (!comp) { return; }
        var boxOk = othersAvailable(state.colar);
        comp.variants.forEach(function (v) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'kl-bx-letter';
            b.textContent = v.option0;
            b.setAttribute('data-letter', v.option0);
            b.setAttribute('aria-pressed', v.option0 === state.letter ? 'true' : 'false');
            if (!v.available || !boxOk) {
                b.disabled = true;
                b.setAttribute('aria-label', v.option0 + ', esgotada');
            }
            grid.appendChild(b);
        });
    }

    function pickColar(key, scroll) {
        if (!state.kits[key]) { return; }
        state.colar = key;
        $$('.kl-bx-opt').forEach(function (o) { o.setAttribute('aria-pressed', o.getAttribute('data-colar') === key ? 'true' : 'false'); });
        var v = state.letter && letterVariant(key, state.letter);
        if (!v || !v.available) { state.letter = null; }
        renderLetters();
        var box = $('.kl-bx-letters');
        box.classList.add('is-open');
        box.setAttribute('aria-hidden', 'false');
        $('.js-bx-extras-step').hidden = false;
        var thumb = $('.js-bx-thumb-colar');
        thumb.setAttribute('data-img', ASSETS + '/box/' + KITS[key].photo);
        thumb.setAttribute('data-alt', KITS[key].name + ' no colo');
        $('img', thumb).src = ASSETS + '/box/' + KITS[key].photo;
        if (thumb.getAttribute('aria-current') === 'true') { thumb.click(); }
        if (scroll) { $('#kl-bx-compra').scrollIntoView({ behavior: smooth(), block: 'start' }); }
        update();
    }

    function pickLetter(letter) {
        state.letter = letter;
        $$('.kl-bx-letter').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-letter') === letter ? 'true' : 'false'); });
        update();
    }

    /* ---------- cart ---------- */

    // Uses the platform's own AJAX add-to-cart with a hidden form, the same call the theme makes.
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
                if (name === 'kit_selections') { i.className = 'js-kit-selections'; }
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

    function buy() {
        if (state.busy) { return; }
        if (!state.colar) {
            setMsg('Escolha o colar no passo 1.');
            $('.kl-bx-opts').scrollIntoView({ behavior: smooth(), block: 'center' });
            return;
        }
        if (!state.letter) {
            setMsg('Agora escolha a letra no passo 2.');
            $('.js-bx-letters').scrollIntoView({ behavior: smooth(), block: 'center' });
            return;
        }
        var cta = $('.js-bx-cta');
        var label = cta.textContent;
        state.busy = true;
        cta.setAttribute('aria-busy', 'true');
        cta.textContent = 'Montando o seu box…';
        setMsg('');
        var kit = state.kits[state.colar];
        var failed = [];
        addToCart({ add_to_cart: kit.id, kit_selections: JSON.stringify(kitSelections(state.colar, state.letter)), quantity: 1 })
            .then(function () {
                return state.extras.filter(function (x) { return x.input.checked; }).reduce(function (chain, x) {
                    return chain.then(function () {
                        return addToCart({ add_to_cart: x.productId, quantity: 1 }).catch(function (err) {
                            failed.push(x.name);
                            if (window.console) { console.error('[kailah-box]', err); }
                        });
                    });
                }, Promise.resolve());
            })
            .then(function () {
                if (!failed.length) { location.href = '/comprar/'; return; }
                state.busy = false;
                cta.removeAttribute('aria-busy');
                cta.textContent = label;
                setMsg('O box foi para o carrinho, mas não deu para incluir: ' + failed.join(', ') + '. <a href="/comprar/">Ver carrinho</a>', true);
            })
            .catch(function (err) {
                if (window.console) { console.error('[kailah-box]', err); }
                state.busy = false;
                cta.removeAttribute('aria-busy');
                cta.textContent = label;
                setMsg('Não deu para colocar o box no carrinho. Tente de novo ou <a href="' + WHATSAPP + '" target="_blank" rel="noopener">fale com a gente no WhatsApp</a>.', true);
            });
    }

    /* ---------- data loading ---------- */

    function loadKits() {
        var keys = Object.keys(KITS);
        return Promise.all(keys.map(function (key) {
            return fetchPage(KITS[key].url).then(function (text) {
                state.kits[key] = parseKit(text, KITS[key].url);
            }).catch(function (err) {
                if (window.console) { console.error('[kailah-box]', err); }
            });
        })).then(function () {
            keys.forEach(function (key) {
                var kit = state.kits[key];
                var comp = kit && colarComp(key);
                var ok = !!(kit && kit.available && comp && othersAvailable(key) && comp.variants.some(function (v) { return v.available; }));
                $$('.js-bx-price[data-colar="' + key + '"]').forEach(function (el) { el.textContent = kit ? brl(kit.price) : ''; });
                $$('.kl-bx-opt[data-colar="' + key + '"], [data-pick="' + key + '"]').forEach(function (el) { el.disabled = !ok; });
                if (kit && !ok) {
                    $$('.js-bx-price[data-colar="' + key + '"]').forEach(function (el) { el.textContent = 'esgotado'; });
                }
            });
            if (!keys.some(function (k) { return state.kits[k]; })) {
                setMsg('Não conseguimos carregar as opções do box agora. Recarregue a página ou <a href="' + WHATSAPP + '" target="_blank" rel="noopener">fale com a gente no WhatsApp</a>.', true);
            }
            update();
        });
    }

    function loadExtras() {
        $$('.kl-bx-x').forEach(function (row) {
            var url = row.getAttribute('data-url');
            var x = { input: $('input', row), name: $('.kl-bx-x__nm', row).textContent, productId: null, price: 0 };
            fetchPage(url).then(function (text) {
                var v = pageVariants(text, url)[0];
                x.productId = v.product_id;
                x.price = v.price_number;
                $('.kl-bx-x__pr', row).textContent = v.available ? '+ ' + brl(v.price_number) : 'esgotado';
                if (v.available) {
                    x.input.disabled = false;
                    state.extras.push(x);
                } else {
                    row.classList.add('is-out');
                }
            }).catch(function (err) {
                row.hidden = true;
                if (window.console) { console.error('[kailah-box]', err); }
            });
            x.input.addEventListener('change', update);
        });
    }

    /* ---------- gallery, sticky bar ---------- */

    function wireGallery() {
        var video = $('.js-bx-video'), photo = $('.js-bx-photo'), sound = $('.js-bx-sound');
        var stage = $('.kl-bx-stage');
        var videoTools = $('.kl-bx-video-tools', stage);
        var videoToggle = $('.js-bx-video-toggle', videoTools);
        var strip = $('.kl-bx-thumbs');
        var thumbs = $$('.kl-bx-thumb', strip);
        var current = 0;
        var count = $('.kl-bx-count');
        var rail = $('.kl-bx-scroll');
        var slider = $('input', rail);
        var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
        var wantsVideo = !motion.matches;
        var videoInView = !('IntersectionObserver' in window);
        var photoDirection = 1;
        var photoTransition;
        function syncVideo() {
            if (!wantsVideo || !videoInView || video.hidden || document.hidden) {
                video.pause();
                return;
            }
            if (video.paused) {
                var play = video.play();
                if (play && play.catch) { play.catch(function () {}); }
            }
        }
        function updateVideoToggle() {
            videoToggle.setAttribute('aria-label', video.paused ? 'Reproduzir vídeo' : 'Pausar vídeo');
            $('.js-bx-play-icon', videoToggle).toggleAttribute('hidden', !video.paused);
            $('.js-bx-pause-icon', videoToggle).toggleAttribute('hidden', video.paused);
        }
        video.addEventListener('play', updateVideoToggle);
        video.addEventListener('pause', updateVideoToggle);
        videoToggle.addEventListener('click', function () {
            wantsVideo = video.paused;
            syncVideo();
        });
        document.addEventListener('visibilitychange', syncVideo);
        if (!videoInView) {
            new IntersectionObserver(function (entries) {
                videoInView = entries[0].intersectionRatio >= .25;
                syncVideo();
            }, { threshold: .25 }).observe(stage);
        }
        syncVideo();
        photo.addEventListener('load', function () {
            if (photo.hidden || motion.matches || !photo.animate) { return; }
            photoTransition = photo.animate([
                { opacity: .74, transform: 'translateX(' + (photoDirection * 8) + 'px)' },
                { opacity: 1, transform: 'none' }
            ], { duration: 280, easing: 'cubic-bezier(.16, 1, .3, 1)' });
        });
        if (motion.addEventListener) {
            motion.addEventListener('change', function () {
                if (motion.matches) {
                    wantsVideo = false;
                    syncVideo();
                    if (photoTransition) { photoTransition.cancel(); }
                }
            });
        }
        function updateCount() {
            count.textContent = String(current + 1).padStart(2, '0') + ' / ' + thumbs.length;
        }
        function syncScroll() {
            var limit = strip.scrollWidth - strip.clientWidth;
            rail.hidden = limit <= 0;
            slider.value = limit > 0 ? Math.round(100 * strip.scrollLeft / limit) : 0;
            slider.style.setProperty('--bx-scroll-size', (100 * strip.clientWidth / strip.scrollWidth) + '%');
        }
        slider.addEventListener('input', function () {
            strip.scrollLeft = (strip.scrollWidth - strip.clientWidth) * slider.value / 100;
        });
        strip.addEventListener('scroll', syncScroll, { passive: true });
        window.addEventListener('resize', syncScroll);
        syncScroll();
        updateCount();
        function show(index) {
            var direction = index - current;
            current = (index + thumbs.length) % thumbs.length;
            updateCount();
            var thumb = thumbs[current];
            thumbs.forEach(function (t) { t.setAttribute('aria-current', String(t === thumb)); });
            var isVideo = thumb.hasAttribute('data-video');
            video.hidden = videoTools.hidden = !isVideo;
            photo.hidden = isVideo;
            syncVideo();
            if (isVideo) {
                if (photoTransition) { photoTransition.cancel(); }
            } else {
                var nextPhoto = thumb.getAttribute('data-img');
                if (photo.getAttribute('src') !== nextPhoto || direction) {
                    if (photoTransition) { photoTransition.cancel(); }
                    photoDirection = direction < 0 ? -1 : 1;
                    photo.src = nextPhoto;
                }
                photo.alt = thumb.getAttribute('data-alt');
            }
            var offset = thumb.getBoundingClientRect().left - strip.getBoundingClientRect().left;
            strip.scrollBy({ left: offset - (strip.clientWidth - thumb.offsetWidth) / 2, behavior: smooth() });
        }
        thumbs.forEach(function (thumb, index) {
            thumb.addEventListener('click', function () { show(index); });
        });
        $('.kl-bx-nav--prev').addEventListener('click', function () { show(current - 1); });
        $('.kl-bx-nav--next').addEventListener('click', function () { show(current + 1); });
        var start = null;
        stage.addEventListener('touchstart', function (event) {
            start = event.touches.length === 1 && !event.target.closest('button') ? event.touches[0] : null;
        }, { passive: true });
        stage.addEventListener('touchcancel', function () { start = null; });
        stage.addEventListener('touchend', function (event) {
            if (!start) { return; }
            var dx = event.changedTouches[0].clientX - start.clientX;
            var dy = event.changedTouches[0].clientY - start.clientY;
            start = null;
            if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.5) { show(current + (dx < 0 ? 1 : -1)); }
        }, { passive: true });
        sound.addEventListener('click', function () {
            video.muted = !video.muted;
            sound.setAttribute('aria-pressed', video.muted ? 'false' : 'true');
            $('.js-bx-sound-tx').textContent = video.muted ? 'Ativar som' : 'Tirar som';
            $('.js-bx-wave').setAttribute('opacity', video.muted ? '.25' : '1');
        });
    }

    function wireSticky() {
        var bar = $('.js-bx-sticky');
        if (!('IntersectionObserver' in window)) { return; }
        new IntersectionObserver(function (entries) {
            var e = entries[0];
            var on = !e.isIntersecting && e.boundingClientRect.top < 0;
            bar.classList.toggle('is-on', on);
            bar.setAttribute('aria-hidden', on ? 'false' : 'true');
            $('button', bar).tabIndex = on ? 0 : -1;
        }, { threshold: 0 }).observe($('.js-bx-total'));
    }

    function mountPrints() {
        $$('.kl-box .kl-bx-print').forEach(function (p) {
            p.insertAdjacentHTML('beforeend', '<i class="kl-bx-corner kl-bx-corner--tl"></i><i class="kl-bx-corner kl-bx-corner--tr"></i><i class="kl-bx-corner kl-bx-corner--br"></i><i class="kl-bx-corner kl-bx-corner--bl"></i>');
        });
    }

    function wireSectionEntrances() {
        if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { return; }
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) { return; }
                var target = entry.target;
                target.classList.replace('kl-bx-reveal-pending', 'kl-bx-entered');
                observer.unobserve(target);
            });
        }, { rootMargin: '0px 0px -56px 0px' });
        $$('.kl-box .kl-bx-title, .kl-box .kl-bx-band > section:not(.kl-bx-spread), .kl-box .kl-bx-pieces, .kl-box .kl-bx-duo__grid').forEach(function (target) {
            target.classList.add('kl-bx-reveal-pending');
            observer.observe(target);
        });
    }

    function addStyles() {
        var style = document.createElement('style');
        style.id = 'kl-box-css';
        style.textContent = CSS;
        document.head.appendChild(style);
        var font = document.createElement('link');
        font.rel = 'stylesheet';
        font.href = 'https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700&family=Caveat:wght@500;600&display=swap';
        document.head.appendChild(font);
    }

    function build() {
        var sp = document.getElementById('single-product');
        if (!sp || !window.LS || !window.jQueryNuvem) { reveal(); return; }
        addStyles();
        var wrap = document.createElement('div');
        wrap.innerHTML = HTML.replace(/__ASSETS__/g, ASSETS);
        sp.parentNode.insertBefore(wrap.firstElementChild, sp);
        root.classList.add('kl-bx');

        $$('.kl-bx-opt').forEach(function (o) { o.addEventListener('click', function () { pickColar(o.getAttribute('data-colar'), false); }); });
        $$('[data-pick]').forEach(function (b) { b.addEventListener('click', function () { pickColar(b.getAttribute('data-pick'), true); }); });
        $('.js-bx-letters').addEventListener('click', function (e) {
            var b = e.target.closest && e.target.closest('.kl-bx-letter');
            if (b && !b.disabled) { pickLetter(b.getAttribute('data-letter')); }
        });
        $('.js-bx-cta').addEventListener('click', buy);
        $$('.js-bx-goto').forEach(function (b) {
            b.addEventListener('click', function () { $('#kl-bx-compra').scrollIntoView({ behavior: smooth(), block: 'start' }); });
        });
        mountPrints();
        wireSectionEntrances();
        wireGallery();
        wireSticky();
        update();
        reveal();
        loadKits();
        loadExtras();
    }

    function start() {
        if (root.classList.contains('kl-bx') || productId() !== BOX_PRODUCT) { reveal(); return; }
        try {
            build();
        } catch (err) {
            root.classList.remove('kl-bx');
            var page = document.querySelector('.kl-box');
            if (page) { page.remove(); }
            reveal();
            if (window.console) { console.error('[kailah-box]', err); }
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }
})();
