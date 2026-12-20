// Frame for the reviews app iframe (slot before_footer): capped height and "Ver todas as avaliações".
function frameReviews(tries) {
    var slot = document.querySelector('[data-slot="before_footer"]');
    var frame = slot && slot.querySelector('iframe');
    if (!frame) {
        if (tries < 60) { setTimeout(function () { frameReviews(tries + 1); }, 250); }
        return;
    }
    var box = slot.closest('.js-nubesdk-slot') || slot;
    if (box.classList.contains('kl-reviews-app')) { return; }
    box.classList.add('kl-reviews-app', 'kl-reviews-app--capped');
    box.id = box.id || 'kl-avaliacoes';
    var more = document.createElement('div');
    more.className = 'kl-reviews-more';
    more.innerHTML = '<button type="button" class="kl-link-btn" aria-expanded="false">Ver todas as avaliações</button>';
    box.parentNode.insertBefore(more, box.nextSibling);
    more.querySelector('button').addEventListener('click', function () {
        var open = box.classList.toggle('kl-reviews-app--capped') === false;
        this.setAttribute('aria-expanded', open ? 'true' : 'false');
        this.textContent = open ? 'Mostrar menos' : 'Ver todas as avaliações';
        if (!open) { box.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
}
