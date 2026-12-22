// Store facts used by more than one page.
// CDN: base of the product photos. FREE_SHIPPING: what the site shows (R$ 250).
// GIFTS: the gift tiers of the Cashing app, which adds the gifts itself. loadGifts() replaces this list
// with the tiers configured in the app right now; the list below (checked 2026-12-22) is only for
// code that cannot wait for it (the Liv page). photo is a file under CDN.
var CDN = 'https://acdn-us.mitiendanube.com/stores/002/193/416/products/';
var FREE_SHIPPING = 250;
var GIFTS = [
    { qty: 2, name: 'Chaveiro porta‑joias', short: 'Chaveiro', match: 'CHAVEIRO PORTA JOIAS', photo: 'whatsapp-image-2026-11-19-at-10-37-02-484d71cb32de1c0dd517950954596851-640-0-1-119f9651f31729bac117955567959417-1024-1024.webp' },
    { qty: 3, name: 'Bandeja porta‑joias', short: 'Bandeja', match: 'BANDEJA PORTA JOIAS', photo: 'img_5614-91843b8244225edc6f17954687006797-640-0-46ce9356b7993a404017955571273260-1024-1024.webp' },
    { qty: 5, name: 'Estojo porta‑joias', short: 'Estojo', match: 'ESTOJO PORTA JOIAS', photo: 'estojo-marrom-bba496cc814014977e17951096540026-640-0-f15f8a7883993a9b6417955571830338-1024-1024.webp' }
];

// Only tiers that any cart can reach by number of pieces: the others are left out instead of
// promising a gift under a condition the ladder does not explain.
function loadGifts() {
    return fetch('https://api.cashing.com.br/api/v3/gifts?id_store=2193416').then(function (r) {
        if (!r.ok) { throw new Error('Cashing gifts HTTP ' + r.status); }
        return r.json();
    }).then(function (list) {
        GIFTS = list.filter(function (t) {
            return t.type === 'product' && t.min_qtd > 0 && !(Number(t.min_value) > 0) && t.rules && t.rules.type === 'all' &&
                t.gifts.length && t.gifts[0].variants.some(function (v) { return v.stock === null || v.stock > 0; });
        }).map(function (t) {
            var match = t.gifts[0].name.toUpperCase().replace(/\s*BRINDE\s*$/, '');
            var name = match.charAt(0) + match.slice(1).toLowerCase().replace('porta joias', 'porta\u2011joias');
            return { qty: t.min_qtd, name: name, match: match, photo: t.gifts[0].variants[0].image.replace(CDN, '') };
        }).sort(function (a, b) { return a.qty - b.qty; });
    });
}
