// "Leve N e economize" line read from the progressive-discount app card (Cashing).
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
