// Letter picker over the theme's own variant select: no letter preselected, buying is blocked
// until one is chosen (kl-nopick), sold-out letters stay clickable for the waitlist app.
function scrollToPicker() {
    var picker = document.querySelector('#single-product .js-product-variants');
    if (picker) { picker.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
}

function needPick(e) {
    if (!root.classList.contains('kl-nopick')) { return; }
    e.preventDefault();
    e.stopImmediatePropagation();
    root.classList.remove('kl-need-pick');
    void root.offsetWidth;
    root.classList.add('kl-need-pick');
    scrollToPicker();
}

function currentLetter() {
    var select = document.querySelector('#single-product .js-variation-option');
    var option = select && select.options[select.selectedIndex];
    return option ? option.text.trim() : '';
}
function updateLetter() {
    var letter = currentLetter();
    each('.js-kl-letter', function (el) {
        if (el.textContent === letter) { return; }
        el.textContent = letter;
        el.classList.remove('kl-swap');
        void el.offsetWidth;
        el.classList.add('kl-swap');
    });
    syncPicker();
}

function stockByLetter() {
    var map = {};
    try {
        var sp = document.getElementById('single-product');
        JSON.parse(sp.getAttribute('data-variants')).forEach(function (v) {
            if (v.option0) { map[v.option0] = !!v.available; }
        });
    } catch (e) {}
    return map;
}

function letterPicker() {
    var select = document.querySelector('#single-product .js-variation-option');
    var group = select && select.closest('.form-group');
    if (!group || document.querySelector('.kl-picker')) { return; }
    var stock = stockByLetter();
    var box = document.createElement('div');
    box.className = 'kl-picker';
    box.innerHTML = '<p class="kl-picker__title" id="kl-picker-title">Escolha sua inicial<span class="kl-picker__cur"><b class="js-kl-letter"></b></span></p>' +
        '<p class="kl-picker__hint">a sua ou a de quem você ama</p>' +
        '<div class="kl-picker__grid" role="group" aria-labelledby="kl-picker-title"></div>';
    var grid = box.querySelector('.kl-picker__grid');
    Array.prototype.forEach.call(select.options, function (opt) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'kl-letter';
        b.textContent = opt.text.trim();
        b.setAttribute('data-value', opt.value);
        b.setAttribute('aria-pressed', 'false');
        // Sold-out letters stay selectable: choosing one is what makes the Cheguei app show "Lista de espera".
        if (stock[opt.value] === false) {
            b.classList.add('kl-letter--out');
            b.setAttribute('aria-label', opt.text.trim() + ', esgotada');
        }
        grid.appendChild(b);
    });
    grid.addEventListener('click', function (e) {
        var b = e.target.closest && e.target.closest('.kl-letter');
        if (!b) { return; }
        select.value = b.getAttribute('data-value');
        select.dispatchEvent(new Event('change', { bubbles: true }));
    });
    group.parentNode.insertBefore(box, group);
    group.classList.add('kl-picker-src');
    root.classList.add('kl-has-picker');
}

function syncPicker() {
    var select = document.querySelector('#single-product .js-variation-option');
    var picked = !root.classList.contains('kl-nopick');
    each('.kl-letter', function (b) {
        var on = picked && select && b.getAttribute('data-value') === select.value;
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
}

function wirePick() {
    document.addEventListener('click', function (e) {
        if (e.target.closest && e.target.closest('#single-product .js-addtocart')) { needPick(e); }
    }, true);
    document.addEventListener('submit', function (e) {
        if (e.target && e.target.id === 'product_form') { needPick(e); }
    }, true);
    document.addEventListener('change', function (e) {
        if (e.target.matches && e.target.matches('.js-variation-option')) {
            root.classList.remove('kl-nopick', 'kl-need-pick');
            updateLetter();
        }
    }, true);
}
