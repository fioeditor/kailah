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
