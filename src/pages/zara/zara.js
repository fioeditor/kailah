var ASSETS = '__ASSETS__';
var CSS = __CSS__;
var HTML_BUY = __HTML_BUY__;
var HTML_MAIN = __HTML_MAIN__;
var HTML_END = __HTML_END__;
var STORY_INTERVAL = 1000;


function html(str) { return str.replace(/__ASSETS__/g, ASSETS); }

function addStyles() {
    var style = document.createElement('style');
    style.id = 'kl-zara-css';
    style.textContent = CSS;
    document.head.appendChild(style);
    var font = document.createElement('link');
    font.rel = 'stylesheet';
    font.href = 'https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,500..700;1,500..600&display=swap';
    document.head.appendChild(font);
}

function buildPickerOnly() {
    if (!document.querySelector('#single-product .js-variation-option')) { reveal(); return; }
    addStyles();
    root.classList.add('kl-pk', 'kl-nopick');
    wirePick();
    letterPicker();
    updateLetter();
    giftLadder();
    reveal();
}

function build() {
    var sp = document.getElementById('single-product');
    var info = sp && sp.querySelector('.product-info');
    var footer = document.querySelector('footer.js-footer') || document.querySelector('footer');
    if (!sp || !info) { reveal(); return; }

    addStyles();
    root.classList.add('kl-on', 'kl-pk', 'kl-zara', 'kl-nopick');

    info.insertAdjacentHTML('beforeend', html(HTML_BUY));
    sp.insertAdjacentHTML('afterend', html(HTML_MAIN));

    var endWrap = document.createElement('div');
    endWrap.innerHTML = html(HTML_END);
    var end = endWrap.firstElementChild;
    if (footer && footer.parentNode) {
        footer.parentNode.insertBefore(end, footer);
    } else {
        document.querySelector('.kl-main').appendChild(end);
    }
    frameReviews(0);

    wirePick();
    document.addEventListener('click', function (e) {
        var t = e.target;
        if (!t.closest) { return; }
        if (t.closest('#single-product .js-insta-variant')) {
            root.classList.remove('kl-nopick', 'kl-need-pick');
            setTimeout(updateLetter, 50);
        }
        if (t.closest('.js-kl-goto')) {
            e.preventDefault();
            scrollToPicker();
        }
    });

    if (window.MutationObserver) {
        var queued = false;
        new MutationObserver(function () {
            if (queued) { return; }
            queued = true;
            requestAnimationFrame(function () { queued = false; updateSavings(); });
        }).observe(info, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-pressed'] });
    }

    letterPicker();
    updateLetter();
    updateSavings();
    giftLadder();
    galleryChips(0);
    storiesCarousel();
    softReveal();
    stableHeader();
    reveal();
}

// The Liv has its own page in dist/kailah-liv.js, loaded from the same place as this file so the
// loader pasted in the store does not change. If it fails, the Liv keeps the letter picker.
function buildLiv() {
    var src = ASSETS.replace(/\/assets$/, '/dist/kailah-liv.js') + '?h=' + Math.floor(Date.now() / 3600000);
    var s = document.createElement('script');
    s.src = src;
    s.async = true;
    s.onload = function () {
        if (!(window.KailahLiv && window.KailahLiv.start())) { buildPickerOnly(); }
    };
    s.onerror = function () {
        if (window.console) { console.error('[kailah-zara] could not load ' + src); }
        buildPickerOnly();
    };
    (document.head || root).appendChild(s);
}

var PAGES = {
    226136895: build,
    226142573: buildPickerOnly,
    346640751: buildLiv,
    278956245: buildPickerOnly
};

function start() {
    if (root.classList.contains('kl-pk')) { reveal(); return; }
    var page = PAGES[productId()];
    if (!page) { reveal(); return; }
    try {
        page();
    } catch (err) {
        reveal();
        if (window.console) { console.error('[kailah-zara]', err); }
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
} else {
    start();
}
