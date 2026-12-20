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
