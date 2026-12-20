// Counter and letter chip on the theme's product gallery (Swiper); photos come from the admin.
function galleryChips(tries) {
    var gal = document.querySelector('#single-product .js-swiper-product');
    if (!gal) { return; }
    if (!gal.querySelector('.kl-gal-count')) {
        gal.insertAdjacentHTML('beforeend', '<span class="kl-gal-count" aria-hidden="true" hidden><b></b> / <i></i></span><span class="kl-gal-letter" aria-hidden="true">Letra <b class="js-kl-letter"></b></span>');
        updateLetter();
    }
    var sw = gal.swiper;
    if (!sw) {
        if (tries < 40) { setTimeout(function () { galleryChips(tries + 1); }, 250); }
        return;
    }
    var count = gal.querySelector('.kl-gal-count');
    function show() {
        var total = sw.slides ? sw.slides.length : 0;
        if (total < 2) { count.hidden = true; return; }
        count.querySelector('b').textContent = (sw.activeIndex || 0) + 1;
        count.querySelector('i').textContent = total;
        count.hidden = false;
    }
    show();
    sw.on('slideChange', show);
}
