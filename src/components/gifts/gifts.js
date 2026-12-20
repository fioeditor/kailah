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
