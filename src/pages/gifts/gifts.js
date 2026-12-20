// Every product page without a page of its own: the theme page stays as it is and only gets the
// gift ladder. The loader does not hide the product here, so a failure leaves the theme untouched.
var CSS = __CSS__;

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
