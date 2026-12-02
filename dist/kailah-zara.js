/* Kailah · Colar Zara product page.
   Loaded by the store's "Códigos externos > Para a loja" field (see loader.html).
   Runs only on the Zara product page. It keeps the theme's real purchase flow
   (gallery, letter picker, price, discount app, quantity, add to cart, shipping)
   and only reorders and restyles it, then adds the page sections around it.
   Without this script the theme page shows as it is. */
(function () {
    'use strict';

    var PRODUCT_ID = 226136895;
    var ASSETS = "https://cdn.jsdelivr.net/gh/fioeditor/kailah@1/assets";
    var CSS = ".kl-on {\n--kl-brown: #632f22;\n--kl-deep: #4a2219;\n--kl-cream: #f6efe8;\n--kl-paper: #fbf8f4;\n--kl-gold: #b8925a;\n--kl-sand: #e3c9a8;\n--kl-ink: #2a1a14;\n--kl-text: #4b3b34;\n--kl-mute: #6f6058;\n--kl-line: #e6ddd4;\n--kl-serif: \"Lora\", Georgia, \"Times New Roman\", serif;\n--kl-ease: cubic-bezier(.2, .7, .2, 1);\n}\n.kl-on ::selection { background: var(--kl-brown); color: #fff; }\n.kl-on .kl-main a:focus-visible, .kl-on .kl-end a:focus-visible, .kl-on .kl-reviews button:focus-visible,\n.kl-on .kl-main button:focus-visible, .kl-on .kl-end summary:focus-visible, .kl-on .kl-link-btn:focus-visible,\n.kl-on #single-product .kl-trust a:focus-visible { outline: 2px solid var(--kl-brown); outline-offset: 3px; }\n.kl-on #single-product .product-info { display: flex; flex-direction: column; min-width: 0; }\n.kl-on #single-product #product_form { display: contents; }\n.kl-on #single-product .product-info > *,\n.kl-on #single-product #product_form > * { order: 50; flex: 0 0 auto; }\n.kl-on #single-product .product-info > .page-header-product,\n.kl-on #single-product .product-info > .divider,\n.kl-on #single-product #product_form > .divider { display: none; }\n.kl-on #single-product .product-info > .font-small.mt-3 { order: 6; color: var(--kl-mute); }\n.kl-on #single-product .product-info > .js-nubesdk-slot,\n.kl-on #single-product .product-info > .js-product-name { order: 10; }\n.kl-on #single-product .kl-promise { order: 11; }\n.kl-on #single-product .product-info > .js-price-container { order: 12; }\n.kl-on #single-product .product-info > .js-product-payments-container { order: 13; }\n.kl-on #single-product #product_form > .js-product-variants { order: 20; }\n.kl-on #single-product .product-info > [data-slot]:has([data-component=\"discount-product-page-card\"]),\n.kl-on #single-product #product_form > [data-slot]:has([data-component=\"discount-product-page-card\"]),\n.kl-on #single-product .product-info > .js-nubesdk-slot:has([data-component=\"discount-product-page-card\"]),\n.kl-on #single-product #product_form > .js-nubesdk-slot:has([data-component=\"discount-product-page-card\"]) { order: 21; }\n.kl-on #single-product .kl-save { order: 22; }\n.kl-on #single-product .kl-yourletter { order: 23; }\n.kl-on #single-product #product_form > .js-nubesdk-slot,\n.kl-on #single-product #product_form > .form-row:not(.js-product-variants) { order: 24; }\n.kl-on #single-product #product_form > .js-added-to-cart-product-message { order: 25; }\n.kl-on #single-product .kl-trust { order: 30; }\n.kl-on #single-product .product-info > [data-slot=\"product_after_price_pdp\"] { order: 35; }\n.kl-on #single-product .product-info > .js-product-detail-bottom { order: 40; }\n.kl-on [data-store^=\"product-description\"],\n.kl-on [data-store=\"home-faq\"],\n.kl-on .section-faq,\n.kl-on [data-store=\"home-testimonials\"],\n.kl-on #reviewsapp { display: none !important; }\n.kl-on #single-product .js-product-name {\nfont-family: var(--kl-serif);\nfont-weight: 600;\nfont-size: 32px;\nline-height: 1.05;\nletter-spacing: .01em;\ntext-transform: none;\ncolor: var(--kl-ink);\nmargin: 4px 0 6px !important;\n}\n.kl-on .kl-promise { font-size: 16px; line-height: 1.5; color: var(--kl-text); margin: 0 0 16px; max-width: 42ch; text-wrap: pretty; }\n.kl-on #single-product .js-price-display { color: var(--kl-ink); font-variant-numeric: tabular-nums; }\n.kl-on .kl-save { font-size: 14px; font-weight: 600; color: var(--kl-brown); margin: 2px 0 12px; }\n.kl-on .kl-save[hidden] { display: none !important; }\n.kl-on .kl-yourletter { font-size: 14px; color: var(--kl-text); margin: 0 0 10px; }\n.kl-on .kl-yourletter b { color: var(--kl-brown); font-size: 17px; font-family: var(--kl-serif); }\n.kl-on .kl-pick-no, .kl-on.kl-nopick .kl-pick-yes { display: none; }\n.kl-on.kl-nopick .kl-pick-no { display: inline; }\n.kl-on.kl-need-pick .kl-pick-no { color: var(--kl-brown); font-weight: 700; }\n.kl-on #single-product .js-product-variants .btn-variant { transition: background-color .2s ease-out, border-color .2s ease-out, color .2s ease-out; }\n.kl-on #single-product .js-product-variants .btn-variant:hover { border-color: var(--kl-brown); }\n.kl-on #single-product .js-product-variants .btn-variant.selected { background: var(--kl-brown); border-color: var(--kl-brown); color: #fff; }\n.kl-on.kl-nopick #single-product .js-product-variants .btn-variant.selected { background: transparent; border-color: var(--main-foreground-opacity-30, #d6ccc4); color: var(--main-foreground, var(--kl-ink)); }\n.kl-on.kl-nopick #single-product .js-insta-variation-label { visibility: hidden; }\n.kl-on.kl-need-pick #single-product .js-product-variants { outline: 2px solid var(--kl-brown); outline-offset: 6px; border-radius: 6px; animation: kl-nudge .45s ease-out; }\n@keyframes kl-nudge { 25% { transform: translateX(-6px); } 75% { transform: translateX(6px); } }\n.kl-on #single-product .js-addtocart.btn-primary { background: var(--kl-brown); border-color: var(--kl-brown); letter-spacing: .08em; transition: background-color .2s ease-out; }\n.kl-on #single-product .js-addtocart.btn-primary:hover { background: var(--kl-deep); border-color: var(--kl-deep); }\n.kl-on .kl-trust { list-style: none; margin: 18px 0 20px; padding: 16px 0 0; border-top: 1px solid var(--kl-line); display: grid; grid-template-columns: 1fr 1fr; gap: 14px 16px; }\n.kl-on .kl-trust li { display: flex; gap: 10px; align-items: flex-start; font-size: 13px; line-height: 1.35; color: var(--kl-mute); }\n.kl-on .kl-trust b { display: block; font-size: 13.5px; color: var(--kl-ink); font-weight: 600; }\n.kl-on .kl-trust svg { flex: none; width: 22px; height: 22px; margin-top: 1px; fill: none; stroke: var(--kl-brown); stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }\n.kl-on [data-component=\"discount-product-page-card\"] { border-color: var(--kl-line) !important; border-radius: 10px !important; padding: 12px !important; gap: 10px !important; }\n.kl-on [data-component=\"discount-product-page-card\"] button[class*=\"044FC6\"] { color: var(--kl-brown) !important; text-decoration: underline; text-underline-offset: 2px; }\n.kl-on [data-component=\"discount-product-page-card\"] button[aria-pressed] { border-color: var(--kl-line) !important; transition: border-color .2s ease-out, background-color .2s ease-out; }\n.kl-on [data-component=\"discount-product-page-card\"] button[aria-pressed]:hover { border-color: var(--kl-sand) !important; }\n.kl-on [data-component=\"discount-product-page-card\"] button[aria-pressed=\"true\"] { border-color: var(--kl-brown) !important; background: #fbf3ee !important; }\n.kl-on #single-product .js-swiper-product { border-radius: 8px; }\n.kl-on .kl-gal-count, .kl-on .kl-gal-letter { position: absolute; z-index: 5; bottom: 12px; pointer-events: none; font-size: 12px; line-height: 1; padding: 7px 11px; border-radius: 99px; }\n.kl-on .kl-gal-count { right: 12px; background: rgba(255, 255, 255, .92); color: var(--kl-ink); font-variant-numeric: tabular-nums; }\n.kl-on .kl-gal-count i { font-style: normal; }\n.kl-on .kl-gal-count[hidden], .kl-on.kl-nopick .kl-gal-letter { display: none !important; }\n.kl-on .kl-gal-letter { left: 12px; background: var(--kl-brown); color: #fff; font-weight: 600; letter-spacing: .04em; }\n.kl-on .kl-gal-letter b { font-size: 14px; margin-left: 2px; }\n.kl-on #single-product .product-thumb { width: 64px; height: 64px; padding-bottom: 0 !important; border-radius: 6px; overflow: hidden; opacity: .55; transition: opacity .2s ease-out; }\n.kl-on #single-product .product-thumb img { height: 100%; }\n.kl-on #single-product .product-thumb:hover, .kl-on #single-product .product-thumb.selected { opacity: 1; }\n.kl-on #single-product .product-thumb.selected::after { content: \"\"; position: absolute; inset: 0; z-index: 2; border: 2px solid var(--kl-brown); border-radius: 6px; }\n.kl-on .js-kl-letter.kl-swap { animation: kl-swap .35s var(--kl-ease); }\n@keyframes kl-swap { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }\n.kl-on .kl-wrap { max-width: 1120px; margin: 0 auto; padding: 0 20px; }\n.kl-on .kl-narrow { max-width: 760px; }\n.kl-on .kl-center { text-align: center; }\n.kl-on .kl-sec { padding: 56px 0; color: var(--kl-text); }\n.kl-on .kl-sec img { display: block; width: 100%; height: auto; }\n.kl-on .kl-h2 { font-family: var(--kl-serif); font-weight: 600; font-size: 28px; line-height: 1.12; letter-spacing: -.005em; color: var(--kl-ink); margin: 0 0 20px; text-wrap: balance; }\n.kl-on .kl-lead { font-size: 16px; line-height: 1.55; margin: -6px auto 28px; max-width: 56ch; }\n.kl-on .kl-sec p { text-wrap: pretty; }\n.kl-on .kl-anat { background: var(--kl-brown); color: var(--kl-cream); }\n.kl-on .kl-anat .kl-h2 { color: #fff; }\n.kl-on .kl-anat__grid { display: grid; gap: 28px; align-items: center; }\n.kl-on .kl-anat__fig { margin: 0 -20px; }\n.kl-on .kl-anat__fig img { aspect-ratio: 1; object-fit: cover; }\n.kl-on .kl-anat__list { margin: 0; display: grid; }\n.kl-on .kl-anat__list > div { padding: 16px 0; border-top: 1px solid rgba(246, 239, 232, .2); }\n.kl-on .kl-anat__list > div:first-child { border-top: 0; padding-top: 0; }\n.kl-on .kl-anat__list dt { font-family: var(--kl-serif); font-size: 19px; font-weight: 600; color: var(--kl-sand); margin: 0 0 4px; }\n.kl-on .kl-anat__list dd { margin: 0; font-size: 15.5px; line-height: 1.6; color: #f2e7dc; max-width: 52ch; }\n.kl-on .kl-anat__list dd b { color: #fff; font-weight: 600; }\n.kl-on .kl-stories { background: var(--kl-paper); }\n.kl-on .kl-stories__grid { display: grid; grid-auto-flow: column; grid-auto-columns: 78%; gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory; margin: 0 -20px; padding: 0 20px 6px; scrollbar-width: none; }\n.kl-on .kl-stories__grid::-webkit-scrollbar { display: none; }\n.kl-on .kl-story { margin: 0; scroll-snap-align: start; }\n.kl-on .kl-story img { aspect-ratio: 4 / 5; object-fit: cover; border-radius: 8px; }\n.kl-on .kl-story figcaption { padding: 16px 2px 0; }\n.kl-on .kl-story h3 { font-family: var(--kl-serif); font-size: 21px; font-weight: 600; color: var(--kl-ink); margin: 0 0 6px; }\n.kl-on .kl-story p { font-size: 15px; line-height: 1.6; margin: 0; }\n.kl-on .kl-check { background: #fff; }\n.kl-on .kl-check__list { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--kl-line); }\n.kl-on .kl-check__list li { display: grid; gap: 8px; padding: 18px 0; border-bottom: 1px solid var(--kl-line); }\n.kl-on .kl-check__list p { margin: 0; font-size: 15px; line-height: 1.55; }\n.kl-on .kl-check__list p b { display: block; color: var(--kl-ink); font-size: 16px; margin-bottom: 2px; }\n.kl-on .kl-check__ans { display: inline-flex; align-items: center; gap: 8px; font-weight: 600; font-size: 14.5px; color: var(--kl-brown); }\n.kl-on .kl-check__ans svg { width: 18px; height: 18px; flex: none; fill: none; stroke: var(--kl-brown); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }\n.kl-on .kl-letters { background: var(--kl-cream); }\n.kl-on .kl-letters__grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }\n.kl-on .kl-let { position: relative; display: block; width: 100%; padding: 0; border: 0; border-radius: 8px; overflow: hidden; background: #fff; cursor: pointer; aspect-ratio: 1; }\n.kl-on .kl-let img { width: 100%; height: 100%; object-fit: cover; transition: transform .5s var(--kl-ease); }\n.kl-on .kl-let span { position: absolute; left: 8px; bottom: 8px; min-width: 28px; height: 28px; padding: 0 8px; display: grid; place-items: center; border-radius: 99px; background: rgba(255, 255, 255, .94); color: var(--kl-ink); font-weight: 700; font-size: 14px; transition: background-color .2s ease-out, color .2s ease-out; }\n.kl-on .kl-let::after { content: \"\"; position: absolute; inset: 0; border: 2px solid transparent; border-radius: 8px; transition: border-color .2s ease-out; }\n.kl-on .kl-let[aria-pressed=\"true\"]::after { border-color: var(--kl-brown); }\n.kl-on .kl-let[aria-pressed=\"true\"] span { background: var(--kl-brown); color: #fff; }\n.kl-on .kl-let--type { display: grid; place-items: center; background: #fff; }\n.kl-on .kl-let--type b { font-family: var(--kl-serif); font-size: 64px; font-weight: 600; color: var(--kl-brown); line-height: 1; }\n@media (hover: hover) {\n.kl-on .kl-let:hover img { transform: scale(1.04); }\n.kl-on .kl-let:hover::after { border-color: var(--kl-sand); }\n}\n.kl-on .kl-reviews { background: var(--kl-paper); padding-bottom: 28px; }\n.kl-on .kl-reviews__head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 6px 20px; margin-bottom: 18px; }\n.kl-on .kl-reviews__head .kl-h2 { margin: 0; }\n.kl-on .kl-sold { margin: 0; font-size: 15px; color: var(--kl-mute); }\n.kl-on .kl-sold b { font-family: var(--kl-serif); font-size: 22px; color: var(--kl-brown); font-variant-numeric: tabular-nums; }\n.kl-on .kl-sold[hidden] { display: none; }\n.kl-on .kl-proof { position: relative; }\n.kl-on .kl-proof__track { list-style: none; margin: 0 -20px; padding: 8px 20px 18px; scroll-padding: 0 20px; display: grid; grid-auto-flow: column; grid-auto-columns: 86%; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; }\n.kl-on .kl-proof__track::-webkit-scrollbar { display: none; }\n.kl-on .kl-proof__track li { scroll-snap-align: start; border-radius: 12px; overflow: hidden; background: #1c1f22; box-shadow: 0 6px 18px rgba(42, 26, 20, .12); transition: transform .35s var(--kl-ease), box-shadow .35s var(--kl-ease); }\n.kl-on .kl-proof__track img { aspect-ratio: 5 / 6; object-fit: cover; transition: transform .6s var(--kl-ease); }\n.kl-on .kl-proof__nav { position: absolute; inset: 0 0 18px; pointer-events: none; display: flex; align-items: center; justify-content: space-between; }\n.kl-on .kl-proof__nav button { pointer-events: auto; width: 44px; height: 44px; margin: 0 6px; border-radius: 50%; border: 0; background: rgba(255, 255, 255, .94); color: var(--kl-brown); display: grid; place-items: center; cursor: pointer; box-shadow: 0 4px 14px rgba(42, 26, 20, .18); transition: opacity .2s ease-out, background-color .2s ease-out, color .2s ease-out; }\n.kl-on .kl-proof__nav button:disabled { opacity: 0; pointer-events: none; }\n.kl-on .kl-proof__nav svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }\n.kl-on .kl-proof__bar { position: relative; height: 2px; background: var(--kl-line); border-radius: 2px; overflow: hidden; }\n.kl-on .kl-proof__bar span { position: absolute; top: 0; left: 0; width: 33%; height: 100%; background: var(--kl-brown); border-radius: 2px; transition: left .12s linear, width .2s ease-out; }\n@media (hover: hover) {\n.kl-on .kl-proof__track li:hover { transform: translateY(-4px); box-shadow: 0 12px 22px rgba(42, 26, 20, .18); }\n.kl-on .kl-proof__track li:hover img { transform: scale(1.025); }\n.kl-on .kl-proof__nav button:not(:disabled):hover { background: var(--kl-brown); color: #fff; }\n}\n.kl-on .kl-reviews-app { background: var(--kl-paper); padding: 0 20px; }\n.kl-on .kl-reviews-app > * { max-width: 1080px; margin: 0 auto; }\n.kl-on .kl-reviews-app--capped { max-height: 760px; overflow: hidden; -webkit-mask-image: linear-gradient(#000 82%, transparent); mask-image: linear-gradient(#000 82%, transparent); }\n.kl-on .kl-reviews-more { background: var(--kl-paper); text-align: center; padding: 4px 20px 48px; }\n.kl-on .kl-link-btn { border: 1px solid var(--kl-brown); background: transparent; color: var(--kl-brown); font-weight: 600; font-size: 14px; letter-spacing: .04em; padding: 12px 24px; border-radius: 6px; cursor: pointer; transition: background-color .2s ease-out, color .2s ease-out; }\n.kl-on .kl-link-btn:hover { background: var(--kl-brown); color: #fff; }\n.kl-on .kl-about { background: #fff; }\n.kl-on .kl-about__grid { display: grid; gap: 28px; align-items: center; }\n.kl-on .kl-about__grid img { aspect-ratio: 4 / 5; object-fit: cover; object-position: 50% 22%; border-radius: 8px; }\n.kl-on .kl-about__text p { font-size: 16px; line-height: 1.7; margin: 0 0 14px; max-width: 58ch; }\n.kl-on .kl-faq { background: var(--kl-paper); }\n.kl-on .kl-faq details { border-top: 1px solid var(--kl-line); }\n.kl-on .kl-faq details:last-child { border-bottom: 1px solid var(--kl-line); }\n.kl-on .kl-faq summary { list-style: none; cursor: pointer; display: flex; justify-content: space-between; gap: 16px; padding: 17px 0; font-size: 16px; font-weight: 600; color: var(--kl-ink); }\n.kl-on .kl-faq summary::-webkit-details-marker { display: none; }\n.kl-on .kl-faq summary::after { content: \"+\"; font-weight: 400; font-size: 22px; line-height: 1; color: var(--kl-brown); }\n.kl-on .kl-faq details[open] summary::after { content: \"\\2013\"; }\n.kl-on .kl-faq details p { margin: 0 0 18px; font-size: 15px; line-height: 1.6; max-width: 68ch; }\n.kl-on .kl-sec a:not(.kl-cta) { color: var(--kl-brown); text-decoration: underline; text-underline-offset: 3px; }\n.kl-on .kl-final { background: var(--kl-cream); padding: 64px 0; }\n.kl-on .kl-final p { font-size: 16px; line-height: 1.6; margin: 0 auto 24px; max-width: 48ch; }\n.kl-on .kl-cta { display: inline-block; background: var(--kl-brown); color: #fff; font-weight: 600; font-size: 15px; letter-spacing: .08em; text-transform: uppercase; text-decoration: none; padding: 16px 30px; border-radius: 6px; transition: background-color .2s ease-out; }\n.kl-on .kl-cta:hover { background: var(--kl-deep); color: #fff; }\n.kl-on .header-fixed { transition: top .25s ease-out, opacity .25s ease-out; }\n.kl-on.kl-scrolled .header-fixed { top: 0 !important; opacity: 1 !important; }\n.kl-on:not(.kl-scrolled) .header-fixed { top: -8rem !important; opacity: 0 !important; }\n@media (max-width: 767px) {\n.kl-on #single-product .row > .col-12[data-store^=\"product-image\"] { padding-left: 0 !important; padding-right: 0 !important; }\n.kl-on #single-product .row[data-store^=\"product-image\"] { margin-left: 0; margin-right: 0; }\n.kl-on #single-product .row[data-store^=\"product-image\"] > .col-md { padding-left: 0 !important; padding-right: 0 !important; margin-top: 0 !important; }\n.kl-on #single-product .js-swiper-product { border-radius: 0; }\n.kl-on #single-product .row[data-store^=\"product-image\"] > .order-last { padding-left: 16px; padding-right: 16px; margin-top: 10px !important; }\n.kl-on #single-product .js-product-name { font-size: 28px; }\n}\n@media (min-width: 768px) {\n.kl-on .kl-sec { padding: 88px 0; }\n.kl-on .kl-h2 { font-size: 36px; margin-bottom: 24px; }\n.kl-on #single-product .js-product-name { font-size: 40px; }\n.kl-on #single-product .row > .col-12[data-store^=\"product-image\"] > .row { position: sticky; top: 130px; }\n.kl-on #single-product .product-thumb { width: 72px; height: 72px; }\n.kl-on .kl-anat__grid { grid-template-columns: 1fr 1fr; gap: 64px; }\n.kl-on .kl-anat__fig { margin: 0; border-radius: 12px; overflow: hidden; }\n.kl-on .kl-stories__grid { grid-auto-flow: row; grid-template-columns: repeat(3, 1fr); grid-auto-columns: auto; gap: 28px; overflow: visible; margin: 0; padding: 0; }\n.kl-on .kl-check__list li { grid-template-columns: 1fr auto; align-items: center; gap: 24px; }\n.kl-on .kl-letters__grid { grid-template-columns: repeat(9, 1fr); gap: 12px; }\n.kl-on .kl-let--type b { font-size: 48px; }\n.kl-on .kl-proof__track { margin: 0; padding: 8px 0 18px; scroll-padding: 0; grid-auto-columns: calc((100% - 24px) / 3); }\n.kl-on .kl-proof__nav button { margin: 0 -22px; }\n.kl-on .kl-about__grid { grid-template-columns: 5fr 6fr; gap: 72px; }\n.kl-on .kl-reviews-app--capped { max-height: 640px; }\n}\n@media (min-width: 1100px) {\n.kl-on .kl-letters__grid { grid-template-columns: repeat(13, 1fr); }\n}\n@media (prefers-reduced-motion: reduce) {\n.kl-on.kl-need-pick #single-product .js-product-variants,\n.kl-on .js-kl-letter.kl-swap { animation: none; }\n.kl-on .kl-proof__track li, .kl-on .kl-proof__track img, .kl-on .kl-let img, .kl-on .kl-proof__bar span { transition: none; }\n.kl-on .kl-proof__track li:hover, .kl-on .kl-proof__track li:hover img, .kl-on .kl-let:hover img { transform: none; }\n}";
    var HTML_BUY = "<p class=\"kl-promise\">Sua inicial em ouro 18k, soldada à mão na lateral da corrente.</p>\n<p class=\"kl-save js-kl-save\" hidden></p>\n<p class=\"kl-yourletter\" aria-live=\"polite\"><span class=\"kl-pick-yes\">Sua letra: <b class=\"js-kl-letter\"></b></span><span class=\"kl-pick-no\">Escolha a sua inicial acima para continuar</span></p>\n<ul class=\"kl-trust\">\n    <li><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3z\"/><path d=\"M9 12l2 2 4-4\"/></svg><span><b>Garantia de 1 ano</b>para usar todo dia</span></li>\n    <li><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"8\"/><path d=\"M8.5 8.5l7 7\"/></svg><span><b>Sem níquel</b>hipoalergênico</span></li>\n    <li><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"8\" width=\"16\" height=\"12\" rx=\"1.5\"/><path d=\"M4 12h16M12 8v12\"/></svg><span><b>Estojo com ímã</b>incluso em todo Zara</span></li>\n    <li><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 12a8 8 0 0 1 14-5l2 2M20 12a8 8 0 0 1-14 5l-2-2\"/><path d=\"M20 4v5h-5M4 20v-5h5\"/></svg><span><b>Troca em 7 dias</b>após o recebimento</span></li>\n</ul>\n";
    var HTML_MAIN = "<div class=\"kl-main\">\n\n    <section class=\"kl-sec kl-anat\">\n        <div class=\"kl-wrap kl-anat__grid\">\n            <figure class=\"kl-anat__fig\"><img src=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/inserir-um-titulo-1-5d209ae2baa086421217774198469577-640-0.webp\" srcset=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/inserir-um-titulo-1-5d209ae2baa086421217774198469577-640-0.webp 640w, https://acdn-us.mitiendanube.com/stores/002/193/416/products/inserir-um-titulo-1-5d209ae2baa086421217774198469577-1024-1024.webp 1024w\" sizes=\"(min-width: 768px) 50vw, 100vw\" width=\"1024\" height=\"1024\" loading=\"lazy\" decoding=\"async\" alt=\"Colar Zara com anotações: banhado a 10 milésimos de ouro 18k, não escurece, solda quente com acabamento de alta joalheria, garantia de 1 ano e extensor exclusivo com 2 regulagens\"></figure>\n            <div>\n                <h2 class=\"kl-h2\">Acabamento de joia numa semijoia de todo dia</h2>\n                <dl class=\"kl-anat__list\">\n                    <div><dt>Solda quente</dt><dd>A letra é unida à corrente por um <b>ourives</b>, o joalheiro que trabalha o metal com as mãos. Com solda de prata aquecida, ela fica presa na lateral da corrente.</dd></div>\n                    <div><dt>10 milésimos de ouro 18k</dt><dd>É a camada de ouro aplicada sobre a peça, que dá a cor e o brilho de joia. Os milésimos indicam a espessura dessa camada.</dd></div>\n                    <div><dt>Verniz que protege</dt><dd>Por cima do banho vai um verniz cataforético, uma película que previne o escurecimento e preserva o brilho.</dd></div>\n                    <div><dt>Extensor embutido</dt><dd>40 cm de corrente e 5 cm de extensor que continua a própria corrente, com 2 regulagens para ajustar a altura.</dd></div>\n                </dl>\n            </div>\n        </div>\n    </section>\n\n    <section class=\"kl-sec kl-stories\">\n        <div class=\"kl-wrap\">\n            <h2 class=\"kl-h2 kl-center\">A peça que você coloca e não tira mais</h2>\n            <div class=\"kl-stories__grid\">\n            <figure class=\"kl-story\"><img src=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/1-e8acc98a11535e63d817829510293795-640-0.webp\" srcset=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/1-e8acc98a11535e63d817829510293795-640-0.webp 640w, https://acdn-us.mitiendanube.com/stores/002/193/416/products/1-e8acc98a11535e63d817829510293795-1024-1024.webp 1024w\" sizes=\"(min-width: 768px) 33vw, 80vw\" width=\"640\" height=\"800\" loading=\"lazy\" decoding=\"async\" alt=\"Mulher usando o Colar Zara\"><figcaption><h3>A sua inicial</h3><p>Um detalhe pequeno que diz quem você é. Combina com camiseta, vestido de festa e a roupa de trabalho.</p></figcaption></figure>\n            <figure class=\"kl-story\"><img src=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/3-846921b15263bdc0eb17829510294572-640-0.webp\" srcset=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/3-846921b15263bdc0eb17829510294572-640-0.webp 640w, https://acdn-us.mitiendanube.com/stores/002/193/416/products/3-846921b15263bdc0eb17829510294572-1024-1024.webp 1024w\" sizes=\"(min-width: 768px) 33vw, 80vw\" width=\"640\" height=\"800\" loading=\"lazy\" decoding=\"async\" alt=\"Colar Zara usado com anéis dourados\"><figcaption><h3>A de quem você ama</h3><p>A letra de um filho, de uma mãe, de alguém que está longe. Vai no estojo com ímã, pronta para presentear.</p></figcaption></figure>\n            <figure class=\"kl-story\"><img src=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/6-4e66916c66732297ee17829510294164-640-0.webp\" srcset=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/6-4e66916c66732297ee17829510294164-640-0.webp 640w, https://acdn-us.mitiendanube.com/stores/002/193/416/products/6-4e66916c66732297ee17829510294164-1024-1024.webp 1024w\" sizes=\"(min-width: 768px) 33vw, 80vw\" width=\"640\" height=\"800\" loading=\"lazy\" decoding=\"async\" alt=\"Colar Zara em mix com outra corrente dourada\"><figcaption><h3>No seu mix</h3><p>Como a letra fica na lateral, o Zara não disputa espaço com outras correntes. Fica lindo sozinho e melhor ainda em camada.</p></figcaption></figure>\n            </div>\n        </div>\n    </section>\n\n    <section class=\"kl-sec kl-check\">\n        <div class=\"kl-wrap kl-narrow\">\n            <h2 class=\"kl-h2 kl-center\">Antes de comprar um colar de letra, confira cinco pontos</h2>\n            <p class=\"kl-lead kl-center\">É o que separa a peça que dura da que escurece em poucas semanas.</p>\n            <ul class=\"kl-check__list\">\n                <li><p><b>Tem proteção sobre o banho?</b> Sem verniz, o banho fica exposto ao suor e ao perfume.</p><span class=\"kl-check__ans\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 12.5l4.5 4.5L19 7.5\"/></svg>Verniz cataforético</span></li>\n                <li><p><b>Qual a espessura do banho?</b> A espessura da camada de ouro costuma vir informada em milésimos.</p><span class=\"kl-check__ans\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 12.5l4.5 4.5L19 7.5\"/></svg>10 milésimos de ouro 18k</span></li>\n                <li><p><b>Tem níquel?</b> É o metal que mais causa alergia em semijoias.</p><span class=\"kl-check__ans\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 12.5l4.5 4.5L19 7.5\"/></svg>Sem níquel</span></li>\n                <li><p><b>Como a letra é presa?</b> Um pingente solto pode virar e enroscar na corrente.</p><span class=\"kl-check__ans\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 12.5l4.5 4.5L19 7.5\"/></svg>Soldada à mão na lateral</span></li>\n                <li><p><b>Tem garantia?</b> Quem confia na peça assume um prazo.</p><span class=\"kl-check__ans\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 12.5l4.5 4.5L19 7.5\"/></svg>1 ano de garantia</span></li>\n            </ul>\n        </div>\n    </section>\n\n    <section class=\"kl-sec kl-letters\">\n        <div class=\"kl-wrap\">\n            <h2 class=\"kl-h2 kl-center\">Veja a sua letra no colar</h2>\n            <p class=\"kl-lead kl-center\">Toque numa letra para escolher.</p>\n            <ul class=\"kl-letters__grid\">\n                <li><button type=\"button\" class=\"kl-let js-kl-pick\" data-letter=\"A\" aria-pressed=\"false\" aria-label=\"Escolher a letra A\"><img src=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/colar-zara-letra-a-2a901e45c294d2433b17827390250036-640-0.webp\" width=\"640\" height=\"640\" loading=\"lazy\" decoding=\"async\" alt=\"\"><span>A</span></button></li>\n                <li><button type=\"button\" class=\"kl-let js-kl-pick\" data-letter=\"B\" aria-pressed=\"false\" aria-label=\"Escolher a letra B\"><img src=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/colar-zara-letra-b-d61390859e6b522cb817827390250222-640-0.webp\" width=\"640\" height=\"640\" loading=\"lazy\" decoding=\"async\" alt=\"\"><span>B</span></button></li>\n                <li><button type=\"button\" class=\"kl-let js-kl-pick\" data-letter=\"C\" aria-pressed=\"false\" aria-label=\"Escolher a letra C\"><img src=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/colar-zara-letra-c-ef498b06176e5ac86a17827390250286-640-0.webp\" width=\"640\" height=\"640\" loading=\"lazy\" decoding=\"async\" alt=\"\"><span>C</span></button></li>\n                <li><button type=\"button\" class=\"kl-let js-kl-pick\" data-letter=\"D\" aria-pressed=\"false\" aria-label=\"Escolher a letra D\"><img src=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/colar-zara-letra-d-5a8244645fbc51088a17827390249024-640-0.webp\" width=\"640\" height=\"640\" loading=\"lazy\" decoding=\"async\" alt=\"\"><span>D</span></button></li>\n                <li><button type=\"button\" class=\"kl-let js-kl-pick\" data-letter=\"E\" aria-pressed=\"false\" aria-label=\"Escolher a letra E\"><img src=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/colar-zara-letra-e-e7a6c01de8fa60f0d917827390249701-640-0.webp\" width=\"640\" height=\"640\" loading=\"lazy\" decoding=\"async\" alt=\"\"><span>E</span></button></li>\n                <li><button type=\"button\" class=\"kl-let js-kl-pick\" data-letter=\"F\" aria-pressed=\"false\" aria-label=\"Escolher a letra F\"><img src=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/colar-zara-letra-f-063456bbabd4c021e317827390253480-640-0.webp\" width=\"640\" height=\"640\" loading=\"lazy\" decoding=\"async\" alt=\"\"><span>F</span></button></li>\n                <li><button type=\"button\" class=\"kl-let js-kl-pick\" data-letter=\"G\" aria-pressed=\"false\" aria-label=\"Escolher a letra G\"><img src=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/colar-zara-letra-g-79b904f6173d37f25a17827390253413-640-0.webp\" width=\"640\" height=\"640\" loading=\"lazy\" decoding=\"async\" alt=\"\"><span>G</span></button></li>\n                <li><button type=\"button\" class=\"kl-let js-kl-pick\" data-letter=\"H\" aria-pressed=\"false\" aria-label=\"Escolher a letra H\"><img src=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/colar-zara-letra-h-ced5de085230685d9017827390255044-640-0.webp\" width=\"640\" height=\"640\" loading=\"lazy\" decoding=\"async\" alt=\"\"><span>H</span></button></li>\n                <li><button type=\"button\" class=\"kl-let js-kl-pick\" data-letter=\"I\" aria-pressed=\"false\" aria-label=\"Escolher a letra I\"><img src=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/colar-zara-letra-i-8a4c763a08f8a3877017827390248858-640-0.webp\" width=\"640\" height=\"640\" loading=\"lazy\" decoding=\"async\" alt=\"\"><span>I</span></button></li>\n                <li><button type=\"button\" class=\"kl-let js-kl-pick\" data-letter=\"J\" aria-pressed=\"false\" aria-label=\"Escolher a letra J\"><img src=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/colar-zara-letra-j-d7184e7c0c1739dc5517827390248391-640-0.webp\" width=\"640\" height=\"640\" loading=\"lazy\" decoding=\"async\" alt=\"\"><span>J</span></button></li>\n                <li><button type=\"button\" class=\"kl-let js-kl-pick\" data-letter=\"K\" aria-pressed=\"false\" aria-label=\"Escolher a letra K\"><img src=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/colar-zara-letra-k-f94475e87170e32ca417827390253516-640-0.webp\" width=\"640\" height=\"640\" loading=\"lazy\" decoding=\"async\" alt=\"\"><span>K</span></button></li>\n                <li><button type=\"button\" class=\"kl-let js-kl-pick\" data-letter=\"L\" aria-pressed=\"false\" aria-label=\"Escolher a letra L\"><img src=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/colar-zara-letra-l-8dc181578153c7570517827390252148-640-0.webp\" width=\"640\" height=\"640\" loading=\"lazy\" decoding=\"async\" alt=\"\"><span>L</span></button></li>\n                <li><button type=\"button\" class=\"kl-let js-kl-pick\" data-letter=\"M\" aria-pressed=\"false\" aria-label=\"Escolher a letra M\"><img src=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/colar-zara-letra-m-615cdbb6eeb55dcbb717827390253512-640-0.webp\" width=\"640\" height=\"640\" loading=\"lazy\" decoding=\"async\" alt=\"\"><span>M</span></button></li>\n                <li><button type=\"button\" class=\"kl-let js-kl-pick\" data-letter=\"N\" aria-pressed=\"false\" aria-label=\"Escolher a letra N\"><img src=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/colar-zara-letra-n-fb2eab10ddef63175117827390250115-640-0.webp\" width=\"640\" height=\"640\" loading=\"lazy\" decoding=\"async\" alt=\"\"><span>N</span></button></li>\n                <li><button type=\"button\" class=\"kl-let js-kl-pick\" data-letter=\"O\" aria-pressed=\"false\" aria-label=\"Escolher a letra O\"><img src=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/colar-zara-letra-o-22beafd3e81f5e394a17827390252661-640-0.webp\" width=\"640\" height=\"640\" loading=\"lazy\" decoding=\"async\" alt=\"\"><span>O</span></button></li>\n                <li><button type=\"button\" class=\"kl-let js-kl-pick\" data-letter=\"P\" aria-pressed=\"false\" aria-label=\"Escolher a letra P\"><img src=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/colar-zara-letra-p-a19f57198fbc91551d17827390252271-640-0.webp\" width=\"640\" height=\"640\" loading=\"lazy\" decoding=\"async\" alt=\"\"><span>P</span></button></li>\n                <li><button type=\"button\" class=\"kl-let js-kl-pick\" data-letter=\"Q\" aria-pressed=\"false\" aria-label=\"Escolher a letra Q\"><img src=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/colar-zara-letra-q-34ac309bd0018fd61c17827390247559-640-0.webp\" width=\"640\" height=\"640\" loading=\"lazy\" decoding=\"async\" alt=\"\"><span>Q</span></button></li>\n                <li><button type=\"button\" class=\"kl-let js-kl-pick\" data-letter=\"R\" aria-pressed=\"false\" aria-label=\"Escolher a letra R\"><img src=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/colar-zara-letra-r-6f768fd3dfc0156a3517827390248581-640-0.webp\" width=\"640\" height=\"640\" loading=\"lazy\" decoding=\"async\" alt=\"\"><span>R</span></button></li>\n                <li><button type=\"button\" class=\"kl-let js-kl-pick\" data-letter=\"S\" aria-pressed=\"false\" aria-label=\"Escolher a letra S\"><img src=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/colar-zara-letra-s-d8e9547a428c74887717827390253153-640-0.webp\" width=\"640\" height=\"640\" loading=\"lazy\" decoding=\"async\" alt=\"\"><span>S</span></button></li>\n                <li><button type=\"button\" class=\"kl-let js-kl-pick\" data-letter=\"T\" aria-pressed=\"false\" aria-label=\"Escolher a letra T\"><img src=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/colar-zara-letra-t-b34040883f6b03f42517827390249563-640-0.webp\" width=\"640\" height=\"640\" loading=\"lazy\" decoding=\"async\" alt=\"\"><span>T</span></button></li>\n                <li><button type=\"button\" class=\"kl-let js-kl-pick\" data-letter=\"U\" aria-pressed=\"false\" aria-label=\"Escolher a letra U\"><img src=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/colar-zara-letra-u-4b5a3ae75428e5272617827390249448-640-0.webp\" width=\"640\" height=\"640\" loading=\"lazy\" decoding=\"async\" alt=\"\"><span>U</span></button></li>\n                <li><button type=\"button\" class=\"kl-let js-kl-pick\" data-letter=\"V\" aria-pressed=\"false\" aria-label=\"Escolher a letra V\"><img src=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/colar-zara-letra-v-66ddc86e4a86e324f917827390248322-640-0.webp\" width=\"640\" height=\"640\" loading=\"lazy\" decoding=\"async\" alt=\"\"><span>V</span></button></li>\n                <li><button type=\"button\" class=\"kl-let js-kl-pick\" data-letter=\"W\" aria-pressed=\"false\" aria-label=\"Escolher a letra W\"><img src=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/colar-zara-letra-w-81bc96721d8acc159c17827390247964-640-0.webp\" width=\"640\" height=\"640\" loading=\"lazy\" decoding=\"async\" alt=\"\"><span>W</span></button></li>\n                <li><button type=\"button\" class=\"kl-let js-kl-pick\" data-letter=\"X\" aria-pressed=\"false\" aria-label=\"Escolher a letra X\"><img src=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/colar-zara-letra-x-3bd50fcd447c4bd0b917827390247725-640-0.webp\" width=\"640\" height=\"640\" loading=\"lazy\" decoding=\"async\" alt=\"\"><span>X</span></button></li>\n                <li><button type=\"button\" class=\"kl-let js-kl-pick\" data-letter=\"Y\" aria-pressed=\"false\" aria-label=\"Escolher a letra Y\"><img src=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/colar-zara-letra-y-e6fc8ad60cab3f723d17827390251465-640-0.webp\" width=\"640\" height=\"640\" loading=\"lazy\" decoding=\"async\" alt=\"\"><span>Y</span></button></li>\n                <li><button type=\"button\" class=\"kl-let kl-let--type js-kl-pick\" data-letter=\"Z\" aria-pressed=\"false\" aria-label=\"Escolher a letra Z\"><b aria-hidden=\"true\">Z</b><span>Z</span></button></li>\n            </ul>\n        </div>\n    </section>\n\n</div>\n";
    var HTML_REVIEWS = "<section class=\"kl-sec kl-reviews\" id=\"kl-avaliacoes\" aria-labelledby=\"kl-reviews-title\">\n    <div class=\"kl-wrap\">\n        <div class=\"kl-reviews__head\">\n            <h2 class=\"kl-h2\" id=\"kl-reviews-title\">O que dizem as clientes</h2>\n            <p class=\"kl-sold js-kl-sold\" hidden><b></b> colares vendidos</p>\n        </div>\n        <div class=\"kl-proof js-kl-proof-stage\">\n            <ul class=\"kl-proof__track js-kl-proof-track\">\n                <li><img src=\"__ASSETS__/prova-01-640.jpg\" srcset=\"__ASSETS__/prova-01-640.jpg 640w, __ASSETS__/prova-01-1080.jpg 1080w\" sizes=\"(min-width: 768px) 340px, 86vw\" width=\"1080\" height=\"1296\" loading=\"lazy\" decoding=\"async\" alt=\"Mensagem de cliente no WhatsApp com fotos do estojo Kailah e do colar com a letra E: Meu colar acabou de chegar e eu estou apaixonada! Simplesmente lindo, delicado e ainda mais bonito pessoalmente! Amei demais!\"></li>\n                <li><img src=\"__ASSETS__/prova-03-640.jpg\" srcset=\"__ASSETS__/prova-03-640.jpg 640w, __ASSETS__/prova-03-1080.jpg 1080w\" sizes=\"(min-width: 768px) 340px, 86vw\" width=\"1080\" height=\"1296\" loading=\"lazy\" decoding=\"async\" alt=\"Comentários no Instagram. deiaalmeida.r: O meu chegou hj antes do prazo é lindo e super delicado o acabamento me surpreendeu. angelacspires: Chegou o meu, amei demais! Delicado, bem feito, uma verdadeira joia. ribasbaah: A minha chegou hoje! É liiindaaaaaa! Super delicada! A caixinha é um xuxu. veronica.lehmkuhl: Comprei, e é lindo e bem resistente. ribasbaah: O mais lindo daaaaa vidaaaaaa! O meu é B! Perfeito e a caixinha é um luxo. edilamar21: As peças são perfeitas já comprei várias. Acabamento impecável. Estão de parabéns. Comprem sem medo. Comprometidas com o consumidor. Trabalho impecável.\"></li>\n                <li><img src=\"__ASSETS__/prova-05-640.jpg\" srcset=\"__ASSETS__/prova-05-640.jpg 640w, __ASSETS__/prova-05-1080.jpg 1080w\" sizes=\"(min-width: 768px) 340px, 86vw\" width=\"1080\" height=\"1296\" loading=\"lazy\" decoding=\"async\" alt=\"Mensagem de cliente no WhatsApp com foto de dois colares, nas letras B e A, em estojos: Acabou de receber!!!! Lindos, delicados, amei\"></li>\n                <li><img src=\"__ASSETS__/prova-02-640.jpg\" srcset=\"__ASSETS__/prova-02-640.jpg 640w, __ASSETS__/prova-02-1080.jpg 1080w\" sizes=\"(min-width: 768px) 340px, 86vw\" width=\"1080\" height=\"1296\" loading=\"lazy\" decoding=\"async\" alt=\"Três mensagens de clientes no WhatsApp. Boa tarde! Recebi minhas semijoias... Foi minha primeira compra com vocês e eu preciso dizer que estou ENCANTADA. Atendimento, qualidade do produto, detalhes que vem junto ao pedido, entrega rápida! Olhe, vocês me ganharam!! Passando para agradece o recebimento da joia. E dizer que minha namorada, simplesmente, ficou apaixona com os detalhes, leveza da peça e a beleza dela. Acertei em cheio por ter escolhido a joia de vocês, como presente pra ela. Passando para agradecer pelo meu pedido. O colar chegou super rápido e eu amei a qualidade, é lindo demais! Com certeza vou comprar mais vezes. Muito obrigada!\"></li>\n                <li><img src=\"__ASSETS__/prova-04-640.jpg\" srcset=\"__ASSETS__/prova-04-640.jpg 640w, __ASSETS__/prova-04-1080.jpg 1080w\" sizes=\"(min-width: 768px) 340px, 86vw\" width=\"1080\" height=\"1296\" loading=\"lazy\" decoding=\"async\" alt=\"Mensagem de cliente no WhatsApp com foto do colar com a letra M no estojo, sobre a caixa da Kailah: Já chegou! Apaixonada, muito lindo! Muito obg, a entrada foi super rápida!\"></li>\n                <li><img src=\"__ASSETS__/prova-06-640.jpg\" srcset=\"__ASSETS__/prova-06-640.jpg 640w, __ASSETS__/prova-06-1080.jpg 1080w\" sizes=\"(min-width: 768px) 340px, 86vw\" width=\"1080\" height=\"1296\" loading=\"lazy\" decoding=\"async\" alt=\"Mensagens diretas e comentário de clientes no Instagram. Boa tarde! Passando para avisar que o meu colar chegou e eu amei! Estou muito satisfeita com a compra. Vocês ganharam uma cliente! O colar é LINDO. Estou apaixonada! Hoje uma cliente minha elogiou e diz que eu era doida de andar com essa corrente de ouro. marcia.paes.2017: Voltei aqui! Recebi o Liv! Comprei pra minha neta por indicação da Jéssica porque tem a letra um pouquinho menor. Como eu gosto de cordão do tipo veneziana, não tinha dado muita bola para o Liv. O meu era (e é) o Zara. Pois bem! Agora não sei qual usar... porque minha neta tem a mesma inicial que minha e esse já é meu! Lá vou eu comprar outro! Obrigada queridos! Chegou perfeito, rápido e parabéns pelo capricho e bom gosto! Sucesso sempre.\"></li>\n            </ul>\n            <div class=\"kl-proof__nav\">\n                <button type=\"button\" class=\"js-kl-proof-prev\" aria-label=\"Mensagem anterior\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M15 5l-7 7 7 7\"/></svg></button>\n                <button type=\"button\" class=\"js-kl-proof-next\" aria-label=\"Próxima mensagem\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M9 5l7 7-7 7\"/></svg></button>\n            </div>\n        </div>\n        <div class=\"kl-proof__bar\" aria-hidden=\"true\"><span class=\"js-kl-proof-bar\"></span></div>\n    </div>\n</section>\n";
    var HTML_END = "<div class=\"kl-end\">\n\n    <section class=\"kl-sec kl-about\">\n        <div class=\"kl-wrap kl-about__grid\">\n            <img src=\"__ASSETS__/jessica-640.jpg\" srcset=\"__ASSETS__/jessica-640.jpg 640w, __ASSETS__/jessica-1080.jpg 1080w\" sizes=\"(min-width: 768px) 42vw, 100vw\" width=\"1080\" height=\"1620\" loading=\"lazy\" decoding=\"async\" alt=\"Jessica Magno, designer da Kailah, sentada numa poltrona de couro usando colares e anéis dourados\">\n            <div class=\"kl-about__text\">\n                <h2 class=\"kl-h2\">Desenhado por Jessica Magno, do papel ao acabamento de joia</h2>\n                <p>A Kailah nasceu do desejo de criar peças com identidade, que fossem além do simplesmente bonito. Cada semijoia começa num desenho autoral e ganha forma na nossa produção própria, unindo ourivesaria, técnica e acabamento de joia em cada detalhe.</p>\n                <p>O Zara nasceu da vontade de ter um colar de letra diferente de todos os outros. Por isso a letra fica de lado.</p>\n            </div>\n        </div>\n    </section>\n\n    <section class=\"kl-sec kl-faq\">\n        <div class=\"kl-wrap kl-narrow\">\n            <h2 class=\"kl-h2 kl-center\">Perguntas frequentes</h2>\n            <details open><summary>O colar escurece com o tempo?</summary><p>O banho de 10 milésimos de ouro 18k recebe uma camada de verniz cataforético, que previne o escurecimento e mantém o brilho. Seguindo os <a href=\"https://kailah.com.br/cuidados-e-conservacao/\">cuidados de uso</a>, o brilho dura muito mais. Se o banho perder a cor, a garantia de 1 ano cobre o reparo ou a troca.</p></details>\n            <details><summary>Tenho alergia a semijoia. Posso usar?</summary><p>Pode. O Zara é livre de níquel, o metal que mais causa reação.</p></details>\n            <details><summary>Posso tomar banho com ele?</summary><p>Não. Tire o colar para o banho e para fazer exercício, e evite cremes, perfume, protetor solar e álcool. Uma limpeza leve a cada 15 dias ajuda a manter o brilho.</p></details>\n            <details><summary>Qual o tamanho no corpo?</summary><p>São 40 cm, na altura do colo, com 5 cm de extensor embutido na própria corrente e 2 regulagens.</p></details>\n            <details><summary>O frete é grátis?</summary><p>Sim, em compras a partir de R$ 250. Você vê o valor e o prazo para o seu CEP antes de pagar.</p></details>\n            <details><summary>Vai embalado para presente?</summary><p>Todo Zara vai no estojo Kailah com fecho de ímã.</p></details>\n            <details><summary>Escolhi a letra errada. Dá para trocar?</summary><p>Dá. Você tem 7 dias corridos após o recebimento para pedir a troca ou a devolução, com a peça sem uso, na embalagem original, com o brinde, o cartão e a etiqueta. O frete não é restituído. Os detalhes estão em <a href=\"https://kailah.com.br/trocas-e-devolucoes/\">Trocas e devoluções</a>.</p></details>\n            <details><summary>O que a garantia de 1 ano cobre?</summary><p>Se o banho perder a cor ou houver defeito de fabricação, a Kailah repara ou troca a peça e paga o reenvio. Mau uso e contato com produtos químicos, mar ou piscina não são cobertos. Veja <a href=\"https://kailah.com.br/nossa-garantia/\">Nossa garantia</a>.</p></details>\n        </div>\n    </section>\n\n    <section class=\"kl-sec kl-final\">\n        <div class=\"kl-wrap kl-narrow kl-center\">\n            <h2 class=\"kl-h2\">Escolha a sua letra</h2>\n            <p>Ouro 18k, verniz que protege o brilho, sem níquel e soldado à mão. Com 1 ano de garantia e estojo com ímã.</p>\n            <a class=\"kl-cta js-kl-goto\" href=\"#product-name\">Escolher minha inicial</a>\n        </div>\n    </section>\n\n</div>\n";

    var root = document.documentElement;

    function reveal() { root.classList.remove('kl-loading'); }

    function productId() {
        try {
            if (window.LS && LS.product && LS.product.id) { return Number(LS.product.id); }
        } catch (e) { /* LS not ready */ }
        var sp = document.querySelector('#single-product[data-variants]');
        var m = sp && sp.getAttribute('data-variants').match(/"product_id":(\d+)/);
        return m ? Number(m[1]) : null;
    }

    function each(selector, fn) {
        var els = document.querySelectorAll(selector);
        for (var i = 0; i < els.length; i++) { fn(els[i]); }
    }
    function setText(el, text) { if (el.textContent !== text) { el.textContent = text; } }
    function html(str) { return str.replace(/__ASSETS__/g, ASSETS); }
    function scrollToPicker() {
        var picker = document.querySelector('#single-product .js-product-variants');
        if (picker) { picker.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    }

    /* The theme always preselects the first letter. Here nothing looks chosen until
       the visitor picks one, and a purchase without a letter is stopped and nudged. */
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
        each('.js-kl-pick', function (el) {
            el.setAttribute('aria-pressed', !root.classList.contains('kl-nopick') && el.getAttribute('data-letter') === letter ? 'true' : 'false');
        });
    }

    function money(text) {
        var n = parseFloat(String(text || '').replace(/[^\d,]/g, '').replace(',', '.'));
        return isNaN(n) ? null : n;
    }
    function brl(n) {
        var parts = n.toFixed(2).split('.');
        return 'R$ ' + parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ',' + parts[1];
    }

    /* "Você economiza" line, read from the prices the discount app itself shows.
       It hides itself if the app changes its markup. */
    function updateSavings() {
        var out = document.querySelector('.js-kl-save');
        if (!out) { return; }
        var card = document.querySelector('[data-component="discount-product-page-card"]');
        var buttons = card ? card.querySelectorAll('button[aria-pressed]') : [];
        var first = null, picked = null;
        for (var i = 0; i < buttons.length; i++) {
            var b = buttons[i];
            var was = money(b.querySelector('s') && b.querySelector('s').textContent);
            var now = money(b.querySelector('strong') && b.querySelector('strong').textContent);
            var qty = (b.textContent || '').match(/Leve\s*(\d+)/i);
            if (!was || !now || was <= now || !qty) { continue; }
            var item = { qty: qty[1], value: was - now };
            if (!first) { first = item; }
            if (b.getAttribute('aria-pressed') === 'true') { picked = item; }
        }
        var chosen = picked || first;
        if (!chosen) { out.hidden = true; return; }
        setText(out, picked
            ? 'Levando ' + chosen.qty + ', você economiza ' + brl(chosen.value)
            : 'Leve ' + chosen.qty + ' e economize ' + brl(chosen.value));
        out.hidden = false;
    }

    /* Sales counter shown by the theme ("+7490 vendidos"), reused in the reviews heading. */
    function soldCount() {
        var el = document.querySelector('#single-product .product-info > .font-small');
        var m = el && el.textContent.replace(/\s+/g, ' ').match(/\+?\s*([\d.]+)\s*vendidos/i);
        var n = m ? parseInt(m[1].replace(/\./g, ''), 10) : 0;
        each('.js-kl-sold', function (out) {
            if (n >= 100) {
                out.querySelector('b').textContent = '+' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
                out.hidden = false;
            }
        });
    }

    /* Gallery: photo counter and the chosen letter over the main image. */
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

    /* Customer prints carousel: native scroll-snap, arrows, progress bar and a gentle
       autoplay that pauses on hover, focus, touch, off screen and with reduced motion. */
    function proofCarousel() {
        var track = document.querySelector('.js-kl-proof-track');
        if (!track) { return; }
        var stage = document.querySelector('.js-kl-proof-stage') || track;
        var prev = document.querySelector('.js-kl-proof-prev');
        var next = document.querySelector('.js-kl-proof-next');
        var bar = document.querySelector('.js-kl-proof-bar');
        function step() {
            var card = track.querySelector('li');
            return card ? card.getBoundingClientRect().width + 12 : track.clientWidth;
        }
        function edges() {
            if (prev) { prev.disabled = track.scrollLeft < 4; }
            if (next) { next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 4; }
            if (bar && track.scrollWidth > 0) {
                bar.style.width = Math.min(100, track.clientWidth / track.scrollWidth * 100) + '%';
                bar.style.left = (track.scrollLeft / track.scrollWidth * 100) + '%';
            }
        }
        var resumeAt = 0;
        function nudge() { resumeAt = Date.now() + 9000; }
        if (prev) { prev.addEventListener('click', function () { nudge(); track.scrollBy({ left: -step(), behavior: 'smooth' }); }); }
        if (next) { next.addEventListener('click', function () { nudge(); track.scrollBy({ left: step(), behavior: 'smooth' }); }); }
        track.addEventListener('scroll', function () { requestAnimationFrame(edges); }, { passive: true });
        window.addEventListener('resize', function () { requestAnimationFrame(edges); }, { passive: true });
        edges();

        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { return; }
        var visible = false, held = false;
        stage.addEventListener('mouseenter', function () { held = true; });
        stage.addEventListener('mouseleave', function () { held = false; });
        stage.addEventListener('focusin', function () { held = true; });
        stage.addEventListener('focusout', function () { held = false; });
        track.addEventListener('touchstart', nudge, { passive: true });
        track.addEventListener('wheel', nudge, { passive: true });
        if ('IntersectionObserver' in window) {
            new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; }, { threshold: 0.4 }).observe(track);
        } else {
            visible = true;
        }
        setInterval(function () {
            if (held || !visible || document.hidden || Date.now() < resumeAt) { return; }
            var atEnd = track.scrollLeft + track.clientWidth > track.scrollWidth - 4;
            track.scrollTo({ left: atEnd ? 0 : track.scrollLeft + step(), behavior: 'smooth' });
        }, 4500);
    }

    /* The reviews app (Avalie) renders a cross-origin iframe in the before_footer slot, later
       than our script. Its inside cannot be styled; the heading and prints go right before it,
       and the slot gets a frame with a capped height and a "ver todas" toggle. */
    function placeReviews(head, tries) {
        var slot = document.querySelector('[data-slot="before_footer"]');
        var frame = slot && slot.querySelector('iframe');
        if (!frame) {
            if (tries < 60) { setTimeout(function () { placeReviews(head, tries + 1); }, 250); }
            return;
        }
        var box = slot.closest('.js-nubesdk-slot') || slot;
        if (box.classList.contains('kl-reviews-app')) { return; }
        box.parentNode.insertBefore(head, box);
        box.classList.add('kl-reviews-app', 'kl-reviews-app--capped');
        var more = document.createElement('div');
        more.className = 'kl-reviews-more';
        more.innerHTML = '<button type="button" class="kl-link-btn" aria-expanded="false">Ver todas as avaliações</button>';
        box.parentNode.insertBefore(more, box.nextSibling);
        more.querySelector('button').addEventListener('click', function () {
            var open = box.classList.toggle('kl-reviews-app--capped') === false;
            this.setAttribute('aria-expanded', open ? 'true' : 'false');
            this.textContent = open ? 'Mostrar menos' : 'Ver todas as avaliações';
            if (!open) { head.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
        });
    }

    /* The theme's fixed header slides in on scroll down and out on scroll up, which flickers
       when the visitor moves back and forth. Here it shows once past the top and stays. */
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

    function build() {
        var sp = document.getElementById('single-product');
        var info = sp && sp.querySelector('.product-info');
        var footer = document.querySelector('footer.js-footer') || document.querySelector('footer');
        if (!sp || !info) { reveal(); return; }

        var style = document.createElement('style');
        style.id = 'kl-zara-css';
        style.textContent = CSS;
        document.head.appendChild(style);
        var font = document.createElement('link');
        font.rel = 'stylesheet';
        font.href = 'https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,500..700;1,500..600&display=swap';
        document.head.appendChild(font);

        root.classList.add('kl-on', 'kl-zara', 'kl-nopick');

        info.insertAdjacentHTML('beforeend', html(HTML_BUY));
        sp.insertAdjacentHTML('afterend', html(HTML_MAIN));

        var tmp = document.createElement('div');
        tmp.innerHTML = html(HTML_REVIEWS);
        var reviewsHead = tmp.firstElementChild;
        var endWrap = document.createElement('div');
        endWrap.innerHTML = html(HTML_END);
        var end = endWrap.firstElementChild;
        if (footer && footer.parentNode) {
            footer.parentNode.insertBefore(end, footer);
        } else {
            document.querySelector('.kl-main').appendChild(end);
        }
        /* Prints go right before the reviews app; until it shows up they sit after the main sections. */
        document.querySelector('.kl-main').appendChild(reviewsHead);
        placeReviews(reviewsHead, 0);

        document.addEventListener('click', function (e) {
            if (e.target.closest && e.target.closest('#single-product .js-addtocart')) { needPick(e); }
        }, true);
        document.addEventListener('submit', function (e) {
            if (e.target && e.target.id === 'product_form') { needPick(e); }
        }, true);
        document.addEventListener('click', function (e) {
            var t = e.target;
            if (!t.closest) { return; }
            if (t.closest('#single-product .js-insta-variant')) {
                root.classList.remove('kl-nopick', 'kl-need-pick');
                setTimeout(updateLetter, 50);
            }
            var pick = t.closest('.js-kl-pick');
            if (pick) {
                var bullet = document.querySelector('#single-product .js-insta-variant[data-option="' + pick.getAttribute('data-letter') + '"]');
                if (bullet) { bullet.click(); scrollToPicker(); }
            }
            if (t.closest('.js-kl-goto')) {
                e.preventDefault();
                scrollToPicker();
            }
        });
        document.addEventListener('change', function (e) {
            if (e.target.matches && e.target.matches('.js-variation-option')) {
                root.classList.remove('kl-nopick', 'kl-need-pick');
                updateLetter();
            }
        }, true);

        if (window.MutationObserver) {
            var queued = false;
            new MutationObserver(function () {
                if (queued) { return; }
                queued = true;
                requestAnimationFrame(function () { queued = false; updateSavings(); });
            }).observe(info, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-pressed'] });
        }

        updateLetter();
        updateSavings();
        soldCount();
        galleryChips(0);
        proofCarousel();
        stableHeader();
        reveal();
    }

    function start() {
        if (root.classList.contains('kl-on')) { reveal(); return; }
        if (productId() !== PRODUCT_ID) { reveal(); return; }
        try {
            build();
        } catch (err) {
            /* Never leave the page hidden because of an error here. */
            reveal();
            if (window.console) { console.error('[kailah-zara]', err); }
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }
})();
