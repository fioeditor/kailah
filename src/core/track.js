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
