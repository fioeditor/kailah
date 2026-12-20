// Prices: brl formats a number in reais, money reads a price text, interestFree reads the
// largest interest-free installment count from a variant of data-variants.
function brl(n) {
    var parts = (Math.round(n * 100) / 100).toFixed(2).split('.');
    return 'R$ ' + parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ',' + parts[1];
}
function money(text) {
    var n = parseFloat(String(text || '').replace(/[^\d,]/g, '').replace(',', '.'));
    return isNaN(n) ? null : n;
}
function interestFree(variant) {
    var best = 1;
    try {
        var data = JSON.parse(variant.installments_data);
        Object.keys(data).forEach(function (gateway) {
            Object.keys(data[gateway]).forEach(function (n) {
                if (data[gateway][n].without_interests && Number(n) > best) { best = Number(n); }
            });
        });
    } catch (e) {}
    return best;
}
function pieces(n) { return n + (n === 1 ? ' peça' : ' peças'); }
