// DOM helpers shared by every page. kl-loading is set by the loader to hide the product until the page is ready.
var root = document.documentElement;

function reveal() { root.classList.remove('kl-loading'); }
function $(sel, ctx) { return (ctx || document).querySelector(sel); }
function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
function each(selector, fn) {
    var els = document.querySelectorAll(selector);
    for (var i = 0; i < els.length; i++) { fn(els[i]); }
}
function setText(el, text) { if (el && el.textContent !== text) { el.textContent = text; } }
function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
