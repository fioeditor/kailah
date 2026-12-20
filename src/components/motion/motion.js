// Sections fade in when scrolled into view (.kl-reveal inside .kl-main / .kl-end).
function softReveal() {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { return; }
    var items = document.querySelectorAll('.kl-main .kl-reveal, .kl-end .kl-reveal');
    var io = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
            if (entries[i].isIntersecting) {
                entries[i].target.classList.add('kl-in');
                io.unobserve(entries[i].target);
            }
        }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    for (var i = 0; i < items.length; i++) {
        items[i].style.setProperty('--kl-i', String(i % 5));
        if (items[i].getBoundingClientRect().top > window.innerHeight) {
            items[i].classList.add('kl-pre');
            io.observe(items[i]);
        }
    }
}
