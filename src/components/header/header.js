// Keeps the theme's fixed header from showing and hiding on every scroll direction change.
function stableHeader() {
    var shown = false;
    function check() {
        var y = window.pageYOffset;
        var nextState = shown ? y > 120 : y > 220;
        if (nextState !== shown) {
            shown = nextState;
            root.classList.toggle('kl-scrolled', shown);
        }
    }
    window.addEventListener('scroll', function () { requestAnimationFrame(check); }, { passive: true });
    check();
}
