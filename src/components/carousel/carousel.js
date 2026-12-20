// Scroll-snap carousel (.js-kl-stories + .js-kl-dots): one item at a time on mobile, autoplay
// every STORY_INTERVAL ms (set by the page) while visible; 3 columns on desktop by CSS.
function storiesCarousel() {
    var track = document.querySelector('.js-kl-stories');
    var dots = document.querySelectorAll('.js-kl-dots .kl-dot');
    if (!track || !dots.length) { return; }
    var mobile = window.matchMedia('(max-width: 767px)');
    function index() {
        var w = track.firstElementChild ? track.firstElementChild.getBoundingClientRect().width : track.clientWidth;
        return Math.round(track.scrollLeft / Math.max(1, w));
    }
    function go(i) {
        var item = track.children[i];
        if (item) { track.scrollTo({ left: item.offsetLeft - track.offsetLeft, behavior: 'smooth' }); }
    }
    function mark() {
        var i = index();
        for (var d = 0; d < dots.length; d++) { dots[d].setAttribute('aria-current', d === i ? 'true' : 'false'); }
    }
    var resumeAt = 0;
    function hold() { resumeAt = Date.now() + 4000; }
    for (var d = 0; d < dots.length; d++) {
        (function (n) { dots[n].addEventListener('click', function () { hold(); go(n); }); })(d);
    }
    track.addEventListener('scroll', function () { requestAnimationFrame(mark); }, { passive: true });
    track.addEventListener('touchstart', hold, { passive: true });
    track.addEventListener('pointerdown', hold, { passive: true });
    mark();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { return; }
    var visible = false;
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; }, { threshold: 0.5 }).observe(track);
    } else {
        visible = true;
    }
    setInterval(function () {
        if (!mobile.matches || !visible || document.hidden || Date.now() < resumeAt) { return; }
        var i = index() + 1;
        go(i >= track.children.length ? 0 : i);
    }, STORY_INTERVAL);
}
