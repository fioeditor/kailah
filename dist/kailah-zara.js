(function () {
    'use strict';

    var ASSETS = "https://cdn.jsdelivr.net/gh/fioeditor/kailah@1/assets";
    var CSS = ".kl-on, .kl-pk {\n--kl-brown: #632f22;\n--kl-deep: #4a2219;\n--kl-cream: #f6efe8;\n--kl-paper: #fbf8f4;\n--kl-gold: #b8925a;\n--kl-sand: #e3c9a8;\n--kl-ink: #2a1a14;\n--kl-text: #4b3b34;\n--kl-mute: #6f6058;\n--kl-line: #e6ddd4;\n--kl-serif: \"Lora\", Georgia, \"Times New Roman\", serif;\n--kl-ease: cubic-bezier(.2, .7, .2, 1);\n--kl-out: cubic-bezier(.16, 1, .3, 1);\n--kl-alt: #f8f3ee;\n--kl-tint: #f1e5d8;\n}\n.kl-on ::selection { background: var(--kl-brown); color: #fff; }\n.kl-on .kl-main a:focus-visible, .kl-on .kl-end a:focus-visible,\n.kl-on .kl-main button:focus-visible, .kl-on .kl-end summary:focus-visible, .kl-on .kl-link-btn:focus-visible,\n.kl-on #single-product .kl-trust a:focus-visible { outline: 2px solid var(--kl-brown); outline-offset: 3px; }\n.kl-on #single-product .product-info { display: flex; flex-direction: column; min-width: 0; }\n.kl-on #single-product #product_form { display: contents; }\n.kl-on #single-product .product-info > *,\n.kl-on #single-product #product_form > * { order: 50; flex: 0 0 auto; }\n.kl-on #single-product .product-info > .page-header-product,\n.kl-on #single-product .product-info > .divider,\n.kl-on #single-product #product_form > .divider { display: none; }\n.kl-on #single-product .product-info > .font-small.mt-3 { order: 6; color: var(--kl-mute); }\n.kl-on #single-product .product-info > .js-nubesdk-slot,\n.kl-on #single-product .product-info > .js-product-name { order: 10; }\n.kl-on #single-product .kl-promise { order: 11; }\n.kl-on #single-product .product-info > .js-price-container { order: 12; }\n.kl-on #single-product .product-info > .js-product-payments-container { order: 13; }\n.kl-on #single-product #product_form > .js-product-variants { order: 20; }\n.kl-on #single-product .product-info > [data-slot]:has([data-component=\"discount-product-page-card\"]),\n.kl-on #single-product #product_form > [data-slot]:has([data-component=\"discount-product-page-card\"]),\n.kl-on #single-product .product-info > .js-nubesdk-slot:has([data-component=\"discount-product-page-card\"]),\n.kl-on #single-product #product_form > .js-nubesdk-slot:has([data-component=\"discount-product-page-card\"]) { order: 21; }\n.kl-on #single-product .kl-save { order: 22; }\n.kl-on #single-product .kl-yourletter { order: 23; }\n.kl-on #single-product #product_form > .js-nubesdk-slot,\n.kl-on #single-product #product_form > .form-row:not(.js-product-variants) { order: 24; }\n.kl-on #single-product #product_form > .js-added-to-cart-product-message { order: 25; }\n.kl-on #single-product .kl-trust { order: 30; }\n.kl-on #single-product .product-info > [data-slot=\"product_after_price_pdp\"] { order: 35; }\n.kl-on #single-product .product-info > .js-product-detail-bottom { order: 40; }\n.kl-on [data-store^=\"product-description\"],\n.kl-on [data-store=\"home-faq\"],\n.kl-on .section-faq,\n.kl-on [data-store=\"home-testimonials\"],\n.kl-on #reviewsapp,\n.kl-on #complementary-products,\n.kl-on #related-products { display: none !important; }\n.kl-on #single-product .js-product-name {\nfont-family: var(--kl-serif);\nfont-weight: 600;\nfont-size: 32px;\nline-height: 1.05;\nletter-spacing: .01em;\ntext-transform: none;\ncolor: var(--kl-ink);\nmargin: 4px 0 6px !important;\n}\n.kl-on .kl-promise { font-size: 16px; line-height: 1.5; color: var(--kl-text); margin: 0 0 16px; max-width: 42ch; text-wrap: pretty; }\n.kl-on #single-product .js-price-display { color: var(--kl-ink); font-variant-numeric: tabular-nums; }\n.kl-on .kl-save { font-size: 14px; font-weight: 600; color: var(--kl-brown); margin: 2px 0 12px; }\n.kl-on .kl-save[hidden] { display: none !important; }\n.kl-on .kl-yourletter { font-size: 14px; color: var(--kl-text); margin: 0 0 10px; }\n.kl-on .kl-yourletter b { color: var(--kl-brown); font-size: 17px; font-family: var(--kl-serif); }\n.kl-on .kl-pick-no, .kl-on.kl-nopick .kl-pick-yes { display: none; }\n.kl-on.kl-nopick .kl-pick-no { display: inline; }\n.kl-on.kl-need-pick .kl-pick-no { color: var(--kl-brown); font-weight: 700; }\n.kl-on #single-product .js-product-variants .btn-variant { transition: background-color .2s ease-out, border-color .2s ease-out, color .2s ease-out; }\n.kl-on #single-product .js-product-variants .btn-variant:hover { border-color: var(--kl-brown); }\n.kl-on #single-product .js-product-variants .btn-variant.selected { background: var(--kl-brown); border-color: var(--kl-brown); color: #fff; }\n.kl-on.kl-nopick #single-product .js-product-variants .btn-variant.selected { background: transparent; border-color: var(--main-foreground-opacity-30, #d6ccc4); color: var(--main-foreground, var(--kl-ink)); }\n.kl-on.kl-nopick #single-product .js-insta-variation-label { visibility: hidden; }\n.kl-pk.kl-need-pick #single-product .js-product-variants { outline: 2px solid var(--kl-brown); outline-offset: 6px; border-radius: 6px; animation: kl-nudge .45s ease-out; }\n@keyframes kl-nudge { 25% { transform: translateX(-6px); } 75% { transform: translateX(6px); } }\n.kl-pk.kl-has-picker #single-product .js-product-variants .js-variant-container { flex: 0 0 100%; max-width: 100%; }\n.kl-pk.kl-has-picker #single-product .kl-picker-src { display: none !important; }\n.kl-on.kl-has-picker .kl-yourletter .kl-pick-yes { display: none; }\n.kl-pk .kl-picker { margin: 4px 0 16px; }\n.kl-pk .kl-picker__title { display: flex; align-items: baseline; gap: 10px; margin: 0; font-size: 15px; font-weight: 600; letter-spacing: 0; text-transform: none; color: var(--kl-ink); }\n.kl-pk .kl-picker__cur b { font-family: var(--kl-serif); font-size: 20px; font-weight: 600; line-height: 1; color: var(--kl-brown); display: inline-block; }\n.kl-pk.kl-nopick .kl-picker__cur { display: none; }\n.kl-pk .kl-picker__hint { margin: 2px 0 14px; font-family: var(--kl-serif); font-style: italic; font-size: 15px; line-height: 1.4; color: var(--kl-mute); }\n.kl-pk .kl-picker__grid { display: grid; grid-template-columns: repeat(9, minmax(0, 38px)); gap: 6px; }\n.kl-pk .kl-letter { position: relative; aspect-ratio: 1; min-width: 0; padding: 0; border: 1px solid transparent; border-radius: 10px; background: #f6f1ec; color: var(--kl-ink); font-family: inherit; font-size: 14px; font-weight: 500; line-height: 1; cursor: pointer; transition: background-color .2s ease-out, border-color .2s ease-out, color .2s ease-out; }\n.kl-pk .kl-letter:focus-visible { outline: 2px solid var(--kl-brown); outline-offset: 2px; }\n.kl-pk .kl-letter[aria-pressed=\"true\"] { background: var(--kl-brown); color: #fff; }\n.kl-pk .kl-letter--out { background: transparent; border-color: #efe8e2; color: #c2b5ab; text-decoration: line-through; text-decoration-thickness: 1px; }\n.kl-pk .kl-letter--out[aria-pressed=\"true\"] { background: transparent; border-color: var(--kl-brown); color: var(--kl-brown); }\n.kl-pk:not(.kl-on) #single-product #product_form { display: flex; flex-direction: column; }\n.kl-pk:not(.kl-on) #single-product #product_form > .js-nubesdk-slot:has(> [data-slot=\"after_product_detail_add_to_cart\"]) { order: 1; }\n.kl-pk:not(.kl-on) #single-product #product_form > [data-slot=\"after_add_to_cart_pdp\"],\n.kl-pk:not(.kl-on) #single-product #product_form > .js-added-to-cart-product-message { order: 2; }\n.kl-on #single-product #product_form > .js-nubesdk-slot:has(> [data-slot=\"after_product_detail_add_to_cart\"]) { order: 25; }\n@media (hover: hover) {\n.kl-pk .kl-letter:not([aria-pressed=\"true\"]):hover { background: #fff; border-color: var(--kl-brown); color: var(--kl-brown); }\n}\n@media (max-width: 359px) {\n.kl-pk .kl-picker__grid { grid-template-columns: repeat(7, minmax(0, 38px)); }\n}\n.kl-on #single-product .js-addtocart.btn-primary {\nmin-height: 54px;\nborder: 0;\nborder-radius: 10px;\ncolor: var(--kl-cream);\nfont-size: 15px;\nfont-weight: 600;\nletter-spacing: .14em;\nbackground-color: var(--kl-brown);\nbackground-image:\nurl(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)' opacity='.22'/%3E%3C/svg%3E\"),\nradial-gradient(90% 140% at 14% 0%, rgba(214, 170, 120, .24) 0%, rgba(184, 146, 90, .08) 40%, transparent 65%),\nlinear-gradient(165deg, #6e3324 0%, #5a2a1e 50%, #3a1912 100%);\nbackground-size: 180px 180px, 220% 220%, 100% 100%;\nbackground-position: 0 0, 0 0, 0 0;\nbackground-repeat: repeat, no-repeat, no-repeat;\nbackground-blend-mode: overlay, normal, normal;\nbox-shadow: inset 0 1px 0 rgba(227, 201, 168, .4), inset 0 -1px 0 rgba(30, 12, 8, .35), 0 12px 24px -14px rgba(74, 34, 25, .8);\ntext-shadow: 0 1px 0 rgba(30, 12, 8, .35);\ntransition: background-position .6s var(--kl-out), box-shadow .3s ease-out;\n}\n.kl-on #single-product .js-addtocart.btn-primary:hover { background-position: 0 0, 38% 0, 0 0; box-shadow: inset 0 1px 0 rgba(227, 201, 168, .5), inset 0 -1px 0 rgba(30, 12, 8, .35), 0 16px 28px -14px rgba(74, 34, 25, .9); }\n.kl-on #single-product .js-addtocart.btn-primary:active { box-shadow: inset 0 2px 6px rgba(30, 12, 8, .35), 0 8px 16px -12px rgba(74, 34, 25, .7); }\n.kl-on #single-product .js-addtocart.btn-primary:focus-visible { outline: 2px solid var(--kl-brown); outline-offset: 3px; }\n.kl-on #single-product .js-addtocart.btn-primary:disabled { background: #b9aaa1; box-shadow: none; text-shadow: none; }\n.kl-on #single-product .form-quantity { border-radius: 10px; }\n.kl-on #single-product .form-quantity > .form-row { min-height: 52px; }\n.kl-on .kl-trust { list-style: none; margin: 18px 0 20px; padding: 16px 0 0; border-top: 1px solid var(--kl-line); display: grid; grid-template-columns: 1fr 1fr; gap: 14px 16px; }\n.kl-on .kl-trust li { display: flex; gap: 10px; align-items: flex-start; font-size: 13px; line-height: 1.35; color: var(--kl-mute); }\n.kl-on .kl-trust b { display: block; font-size: 13.5px; color: var(--kl-ink); font-weight: 600; }\n.kl-on .kl-trust svg { flex: none; width: 22px; height: 22px; margin-top: 1px; fill: none; stroke: var(--kl-brown); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }\n.kl-on [data-component=\"discount-product-page-card\"] { border-color: var(--kl-line) !important; border-radius: 10px !important; padding: 12px !important; gap: 10px !important; }\n.kl-on [data-component=\"discount-product-page-card\"] button[class*=\"044FC6\"] { color: var(--kl-brown) !important; text-decoration: underline; text-underline-offset: 2px; }\n.kl-on [data-component=\"discount-product-page-card\"] button[aria-pressed] { border-color: var(--kl-line) !important; transition: border-color .2s ease-out, background-color .2s ease-out; }\n.kl-on [data-component=\"discount-product-page-card\"] button[aria-pressed]:hover { border-color: var(--kl-sand) !important; }\n.kl-on [data-component=\"discount-product-page-card\"] button[aria-pressed=\"true\"] { border-color: var(--kl-brown) !important; background: #fbf3ee !important; }\n.kl-on #single-product .js-swiper-product { border-radius: 8px; }\n.kl-on .kl-gal-count, .kl-on .kl-gal-letter { position: absolute; z-index: 5; bottom: 12px; pointer-events: none; font-size: 12px; line-height: 1; padding: 7px 11px; border-radius: 99px; }\n.kl-on .kl-gal-count { right: 12px; background: rgba(255, 255, 255, .92); color: var(--kl-ink); font-variant-numeric: tabular-nums; }\n.kl-on .kl-gal-count i { font-style: normal; }\n.kl-on .kl-gal-count[hidden], .kl-on.kl-nopick .kl-gal-letter { display: none !important; }\n.kl-on .kl-gal-letter { left: 12px; background: var(--kl-brown); color: #fff; font-weight: 600; letter-spacing: .04em; }\n.kl-on .kl-gal-letter b { font-size: 14px; margin-left: 2px; }\n.kl-on #single-product .product-thumb { width: 64px; height: 64px; padding-bottom: 0 !important; border-radius: 6px; overflow: hidden; opacity: .55; transition: opacity .2s ease-out; }\n.kl-on #single-product .product-thumb img { height: 100%; }\n.kl-on #single-product .product-thumb:hover, .kl-on #single-product .product-thumb.selected { opacity: 1; }\n.kl-on #single-product .product-thumb.selected::after { content: \"\"; position: absolute; inset: 0; z-index: 2; border: 2px solid var(--kl-brown); border-radius: 6px; }\n.kl-pk .js-kl-letter.kl-swap { animation: kl-swap .35s var(--kl-ease); }\n@keyframes kl-swap { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }\n.kl-on .kl-wrap { max-width: 1120px; margin: 0 auto; padding: 0 20px; }\n.kl-on .kl-narrow { max-width: 760px; }\n.kl-on .kl-center { text-align: center; }\n.kl-on .kl-sec { padding: 56px 0; color: var(--kl-text); background: #fff; }\n.kl-on .kl-sec img { display: block; width: 100%; height: auto; }\n.kl-on .kl-h2 { font-family: var(--kl-serif); font-weight: 600; font-size: 28px; line-height: 1.14; letter-spacing: -.005em; color: var(--kl-ink); margin: 0 0 22px; text-wrap: balance; }\n.kl-on .kl-lead { font-size: 16px; line-height: 1.55; margin: -8px auto 28px; max-width: 56ch; }\n.kl-on .kl-sec p { text-wrap: pretty; }\n.kl-on .kl-sec h3 { font-family: var(--kl-serif); font-weight: 600; color: var(--kl-ink); }\n.kl-on .kl-ico { flex: none; width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; background: var(--kl-tint); color: var(--kl-brown); transition: background-color .3s var(--kl-ease), color .3s var(--kl-ease), transform .3s var(--kl-ease); }\n.kl-on .kl-ico svg, .kl-on .kl-check__tick svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }\n.kl-on .kl-anat { background: var(--kl-alt); }\n.kl-on .kl-anat__grid { display: grid; gap: 32px; align-items: center; }\n.kl-on .kl-anat__fig { margin: 0; border-radius: 14px; overflow: hidden; box-shadow: 0 18px 40px -22px rgba(74, 34, 25, .35); }\n.kl-on .kl-anat__fig img { aspect-ratio: 1; object-fit: cover; }\n.kl-on .kl-anat__list { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }\n.kl-on .kl-anat__list li { display: flex; gap: 16px; align-items: flex-start; padding: 14px 12px; margin: 0 -12px; border-radius: 12px; transition: background-color .3s var(--kl-ease); }\n.kl-on .kl-anat__list h3 { font-size: 19px; margin: 2px 0 4px; }\n.kl-on .kl-anat__list p { margin: 0; font-size: 15.5px; line-height: 1.6; max-width: 52ch; }\n.kl-on .kl-anat__list p b { color: var(--kl-ink); font-weight: 600; }\n@media (hover: hover) {\n.kl-on .kl-anat__list li:hover { background: rgba(255, 255, 255, .7); }\n.kl-on .kl-anat__list li:hover .kl-ico { background: var(--kl-brown); color: #fff; transform: rotate(-6deg); }\n}\n.kl-on .kl-stories__track { list-style: none; margin: 0 -20px; padding: 0 20px; display: grid; grid-auto-flow: column; grid-auto-columns: 100%; gap: 20px; overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding: 0 20px; scrollbar-width: none; }\n.kl-on .kl-stories__track::-webkit-scrollbar { display: none; }\n.kl-on .kl-story { scroll-snap-align: start; scroll-snap-stop: always; }\n.kl-on .kl-story figure { margin: 0 0 16px; border-radius: 12px; overflow: hidden; }\n.kl-on .kl-story img { aspect-ratio: 4 / 5; object-fit: cover; transition: transform .8s var(--kl-ease); }\n.kl-on .kl-story h3 { font-size: 21px; margin: 0 0 6px; }\n.kl-on .kl-story p { font-size: 15px; line-height: 1.6; margin: 0; max-width: 40ch; }\n.kl-on .kl-dots { display: flex; justify-content: center; gap: 8px; margin-top: 22px; }\n.kl-on .kl-dot { width: 8px; height: 8px; padding: 0; border: 0; border-radius: 99px; background: var(--kl-line); cursor: pointer; transition: width .35s var(--kl-ease), background-color .35s var(--kl-ease); }\n.kl-on .kl-dot[aria-current=\"true\"] { width: 24px; background: var(--kl-brown); }\n.kl-on .kl-dot:focus-visible { outline: 2px solid var(--kl-brown); outline-offset: 3px; }\n@media (hover: hover) {\n.kl-on .kl-story:hover img { transform: scale(1.035); }\n}\n.kl-on .kl-check { background: var(--kl-alt); }\n.kl-on .kl-check__list { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }\n.kl-on .kl-check__list li { display: grid; justify-items: center; text-align: center; gap: 12px; padding: 20px; border-radius: 12px; background: #fff; border: 1px solid var(--kl-line); transition: border-color .3s var(--kl-ease), transform .3s var(--kl-ease); }\n.kl-on .kl-check__list p { margin: 0; font-size: 15px; line-height: 1.55; }\n.kl-on .kl-check__list p b { display: block; color: var(--kl-ink); font-size: 16px; margin-bottom: 2px; }\n.kl-on .kl-check__ans { display: inline-flex; align-items: center; justify-content: center; gap: 10px; white-space: nowrap; font-weight: 600; font-size: 14.5px; color: var(--kl-brown); }\n.kl-on .kl-check__tick { flex: none; width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; background: var(--kl-brown); color: #fff; }\n.kl-on .kl-check__tick svg { width: 16px; height: 16px; stroke-width: 2; }\n@media (hover: hover) {\n.kl-on .kl-check__list li:hover { border-color: var(--kl-sand); transform: translateY(-2px); }\n}\n.kl-on .kl-reviews-app { background: #fff; padding: 48px 20px 0; }\n.kl-on .kl-reviews-app > * { max-width: 1080px; margin: 0 auto; }\n.kl-on .kl-reviews-app--capped { max-height: 820px; overflow: hidden; -webkit-mask-image: linear-gradient(#000 84%, transparent); mask-image: linear-gradient(#000 84%, transparent); }\n.kl-on .kl-reviews-more { background: #fff; text-align: center; padding: 8px 20px 56px; }\n.kl-on .kl-link-btn { border: 1px solid var(--kl-brown); background: transparent; color: var(--kl-brown); font-weight: 600; font-size: 14px; letter-spacing: .04em; padding: 13px 26px; border-radius: 999px; cursor: pointer; transition: background-color .25s var(--kl-ease), color .25s var(--kl-ease); }\n.kl-on .kl-link-btn:hover { background: var(--kl-brown); color: #fff; }\n.kl-on .kl-faq { background: var(--kl-alt); }\n.kl-on .kl-faq details { border-bottom: 1px solid var(--kl-line); }\n.kl-on .kl-faq details:first-of-type { border-top: 1px solid var(--kl-line); }\n.kl-on .kl-faq summary { list-style: none; cursor: pointer; display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 18px 0; font-size: 16px; font-weight: 600; color: var(--kl-ink); transition: color .2s ease-out; }\n.kl-on .kl-faq summary::-webkit-details-marker { display: none; }\n.kl-on .kl-faq summary::after { content: \"\"; flex: none; width: 10px; height: 10px; margin-right: 4px; border-right: 1.5px solid var(--kl-brown); border-bottom: 1.5px solid var(--kl-brown); transform: translateY(-3px) rotate(45deg); transition: transform .3s var(--kl-ease); }\n.kl-on .kl-faq details[open] summary::after { transform: translateY(2px) rotate(-135deg); }\n.kl-on .kl-faq summary:hover { color: var(--kl-brown); }\n.kl-on .kl-faq details p { margin: 0 0 18px; font-size: 15px; line-height: 1.6; max-width: 68ch; }\n.kl-on .kl-faq details[open] p { animation: kl-open .4s var(--kl-ease); }\n@keyframes kl-open { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }\n.kl-on .kl-sec a:not(.kl-cta) { color: var(--kl-brown); text-decoration: underline; text-underline-offset: 3px; }\n.kl-on .kl-about__grid { display: grid; gap: 28px; align-items: center; }\n.kl-on .kl-about__fig { margin: 0; border-radius: 14px; overflow: hidden; }\n.kl-on .kl-about__fig img { aspect-ratio: 4 / 5; object-fit: cover; object-position: 50% 22%; }\n.kl-on .kl-about__text p { font-size: 16px; line-height: 1.7; margin: 0 0 14px; max-width: 58ch; }\n.kl-on .kl-final { background: var(--kl-alt); padding: 64px 0; }\n.kl-on .kl-final p { font-size: 16px; line-height: 1.6; margin: 0 auto 26px; max-width: 48ch; }\n.kl-on .kl-cta { display: inline-block; background: var(--kl-brown); color: #fff; font-weight: 600; font-size: 15px; letter-spacing: .08em; text-transform: uppercase; text-decoration: none; padding: 16px 32px; border-radius: 999px; transition: background-color .25s var(--kl-ease), transform .25s var(--kl-ease), box-shadow .25s var(--kl-ease); }\n.kl-on .kl-cta:hover { background: var(--kl-deep); color: #fff; transform: translateY(-1px); box-shadow: 0 10px 22px -12px rgba(74, 34, 25, .6); }\n.kl-on .kl-pre { opacity: 0; transform: translateY(16px); }\n.kl-on .kl-pre.kl-in { opacity: 1; transform: none; transition: opacity .8s var(--kl-out), transform .8s var(--kl-out); transition-delay: calc(var(--kl-i, 0) * 70ms); }\n.kl-on .header-fixed { transition: top .25s ease-out, opacity .25s ease-out; }\n.kl-on.kl-scrolled .header-fixed { top: 0 !important; opacity: 1 !important; }\n.kl-on:not(.kl-scrolled) .header-fixed { top: -8rem !important; opacity: 0 !important; }\n@media (max-width: 767px) {\n.kl-on #single-product .row > .col-12[data-store^=\"product-image\"] { padding-left: 0 !important; padding-right: 0 !important; }\n.kl-on #single-product .row[data-store^=\"product-image\"] { margin-left: 0; margin-right: 0; }\n.kl-on #single-product .row[data-store^=\"product-image\"] > .col-md { padding-left: 0 !important; padding-right: 0 !important; margin-top: 0 !important; }\n.kl-on #single-product .js-swiper-product { border-radius: 0; }\n.kl-on #single-product .row[data-store^=\"product-image\"] > .order-last { padding-left: 16px; padding-right: 16px; margin-top: 10px !important; }\n.kl-on #single-product .js-product-name { font-size: 28px; }\n}\n@media (min-width: 768px) {\n.kl-on .kl-sec { padding: 96px 0; }\n.kl-on .kl-h2 { font-size: 36px; margin-bottom: 26px; }\n.kl-on #single-product .js-product-name { font-size: 40px; }\n.kl-on #single-product .row > .col-12[data-store^=\"product-image\"] > .row { position: sticky; top: 130px; }\n.kl-on #single-product .product-thumb { width: 72px; height: 72px; }\n.kl-on .kl-anat__grid { grid-template-columns: 1fr 1fr; gap: 72px; }\n.kl-on .kl-stories__track { grid-auto-flow: row; grid-template-columns: repeat(3, 1fr); grid-auto-columns: auto; gap: 28px; overflow: visible; margin: 0; padding: 0; }\n.kl-on .kl-dots { display: none; }\n.kl-on .kl-check__list li { grid-template-columns: 1fr 248px; justify-items: stretch; align-items: center; text-align: left; gap: 32px; padding: 20px 28px; }\n.kl-on .kl-check__ans { justify-content: flex-start; }\n.kl-on .kl-about__grid { grid-template-columns: 5fr 6fr; gap: 80px; }\n.kl-on .kl-reviews-app { padding-top: 80px; }\n.kl-on .kl-reviews-app--capped { max-height: 720px; }\n}\n@media (prefers-reduced-motion: reduce) {\n.kl-pk.kl-need-pick #single-product .js-product-variants,\n.kl-pk .js-kl-letter.kl-swap,\n.kl-on .kl-faq details[open] p { animation: none; }\n.kl-on .kl-story img, .kl-on .kl-ico, .kl-on .kl-check__list li, .kl-on .kl-cta, .kl-pk .kl-letter, .kl-on #single-product .js-addtocart.btn-primary { transition: none; }\n.kl-on .kl-story:hover img, .kl-on .kl-check__list li:hover, .kl-on .kl-cta:hover,\n.kl-on .kl-anat__list li:hover .kl-ico { transform: none; }\n}\n.kl-has-gifts #single-product .product-info > [data-slot=\"product_after_price_pdp\"]:not(:has([data-component=\"discount-product-page-card\"])),\n.kl-has-gifts #single-product #product_form > [data-slot=\"after_add_to_cart_pdp\"]:not(:has([data-component=\"discount-product-page-card\"])) { display: none !important; }\n.kl-on #single-product .kl-gifts { order: 35; }\n.kl-pk .kl-gifts { margin: 4px 0 22px; padding: 18px 18px 16px; border: 1px solid var(--kl-line); border-radius: 14px; background: var(--kl-paper); color: var(--kl-text); }\n.kl-pk .kl-gifts__title { margin: 0; font-family: var(--kl-serif); font-size: 19px; font-weight: 600; line-height: 1.2; letter-spacing: 0; text-transform: none; color: var(--kl-ink); }\n.kl-pk .kl-gifts__msg { margin: 6px 0 16px; font-size: 14px; line-height: 1.45; color: var(--kl-mute); text-wrap: pretty; }\n.kl-pk .kl-gifts__msg b { font-weight: 600; color: var(--kl-brown); }\n.kl-pk .kl-gifts__steps { position: relative; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; margin: 0; padding: 0; list-style: none; }\n.kl-pk .kl-gifts__steps::before { content: \"\"; position: absolute; left: 12.5%; right: 12.5%; top: 28px; height: 2px; background: var(--kl-line); }\n.kl-pk .kl-gifts__step { position: relative; display: flex; flex-direction: column; align-items: center; text-align: center; min-width: 0; }\n.kl-pk .kl-gifts__ph { position: relative; z-index: 1; flex: none; box-sizing: border-box; display: grid; place-items: center; width: 56px; min-width: 56px; height: 56px; aspect-ratio: 1; margin-bottom: 8px; border: 1.5px solid var(--kl-line); border-radius: 50%; background: #fff; transition: border-color .35s var(--kl-ease); }\n.kl-pk .kl-gifts__ph img { position: absolute; inset: 0; width: 100% !important; height: 100% !important; max-width: none; border-radius: 50%; object-fit: cover; filter: saturate(.35); opacity: .7; transition: filter .35s var(--kl-ease), opacity .35s var(--kl-ease); }\n.kl-pk .kl-gifts__ph > svg { width: 26px; height: 26px; fill: none; stroke: var(--kl-mute); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }\n.kl-pk .kl-gifts__badge { position: absolute; right: -3px; bottom: -3px; display: grid; place-items: center; width: 20px; height: 20px; border: 1px solid var(--kl-line); border-radius: 50%; background: #fff; }\n.kl-pk .kl-gifts__badge svg { width: 12px; height: 12px; fill: none; stroke: var(--kl-mute); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }\n.kl-pk .kl-gifts__step b { font-size: 12.5px; font-weight: 600; line-height: 1.25; color: var(--kl-ink); }\n.kl-pk .kl-gifts__step small { margin-top: 2px; font-size: 12px; line-height: 1.3; color: var(--kl-mute); }\n.kl-pk .kl-gifts__step.is-done .kl-gifts__ph { border-color: var(--kl-brown); }\n.kl-pk .kl-gifts__step.is-done .kl-gifts__ph img { filter: none; opacity: 1; }\n.kl-pk .kl-gifts__step.is-done .kl-gifts__ph > svg { stroke: var(--kl-brown); }\n.kl-pk .kl-gifts__step.is-done .kl-gifts__badge { border-color: var(--kl-brown); background: var(--kl-brown); animation: kl-gift-pop .4s var(--kl-out); }\n.kl-pk .kl-gifts__step.is-done .kl-gifts__badge svg { stroke: #fff; }\n.kl-pk .kl-gifts__step.is-done small { color: var(--kl-brown); font-weight: 600; }\n.kl-pk .kl-gifts__note { margin: 14px 0 0; font-size: 12px; line-height: 1.4; color: var(--kl-mute); text-align: center; }\n.kl-pk .kl-gifts__more { margin-top: 16px; padding-top: 14px; border-top: 1px solid var(--kl-line); }\n.kl-pk .kl-gifts__sub { margin: 0 0 10px; font-size: 13px; font-weight: 600; color: var(--kl-ink); }\n.kl-pk .kl-gifts__picks { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }\n.kl-pk .kl-gifts__item { min-width: 0; max-width: none; flex: none; padding: 8px; margin: 0; border: 1px solid var(--kl-line); border-radius: 10px; background: #fff; }\n.kl-pk .kl-gifts__item .item, .kl-pk .kl-gifts__item .js-product-container { display: flex; flex-direction: column; height: 100%; margin: 0; }\n.kl-pk .kl-gifts__item .item-image { border-radius: 6px; overflow: hidden; }\n.kl-pk .kl-gifts__item .labels, .kl-pk .kl-gifts__item .price-compare, .kl-pk .kl-gifts__item .placeholder-fade, .kl-pk .kl-gifts__item .item-colors { display: none !important; }\n.kl-pk .kl-gifts__item .item-description { display: flex; flex-direction: column; flex: 1; padding: 6px 0 0; text-align: left !important; }\n.kl-pk .kl-gifts__item .item-name-wrapper, .kl-pk .kl-gifts__item .item-link { display: block; min-height: 0; margin: 0; padding: 0 !important; border: 0 !important; text-align: left; }\n.kl-pk .kl-gifts__item .item-name { display: block; margin: 0; padding: 0; height: auto; max-height: none; overflow: visible; white-space: normal; -webkit-line-clamp: unset; font-size: 12px; line-height: 1.25; letter-spacing: 0; text-align: left; overflow-wrap: anywhere; }\n.kl-pk .kl-gifts__item .item-price-container { margin: 4px 0 0; padding: 0 !important; border: 0 !important; align-items: flex-start; }\n.kl-pk .kl-gifts__item .item-price { font-size: 13px; font-weight: 600; color: var(--kl-brown); }\n.kl-pk .kl-gifts__item .item-actions { margin-top: auto !important; padding-top: 8px; }\n.kl-pk .kl-gifts__item .btn-add-to-cart { min-height: 34px; padding: 7px 6px; font-size: 12px; line-height: 1.2; letter-spacing: 0; }\n@keyframes kl-gift-pop { from { transform: scale(.4); } to { transform: scale(1); } }\n@media (prefers-reduced-motion: reduce) {\n.kl-pk .kl-gifts__step.is-done .kl-gifts__badge { animation: none; }\n.kl-pk .kl-gifts__ph, .kl-pk .kl-gifts__ph img { transition: none; }\n}";
    var HTML_BUY = "<p class=\"kl-promise\">Sua inicial em ouro 18k, soldada à mão na lateral da corrente.</p>\n<p class=\"kl-save js-kl-save\" hidden></p>\n<p class=\"kl-yourletter\" aria-live=\"polite\"><span class=\"kl-pick-yes\">Sua letra: <b class=\"js-kl-letter\"></b></span><span class=\"kl-pick-no\">Escolha a sua inicial acima para continuar</span></p>\n<ul class=\"kl-trust\">\n    <li><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M12 3.2l7 2.6v5.4c0 4.6-3 8-7 9.6-4-1.6-7-5-7-9.6V5.8l7-2.6z\"/><path d=\"M9.2 12.2l2 2 3.8-4\"/></svg><span><b>Garantia de 1 ano</b>para usar todo dia</span></li>\n    <li><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M12 3.5c3.3 3.6 5.5 6.6 5.5 9.5a5.5 5.5 0 0 1-11 0c0-2.9 2.2-5.9 5.5-9.5z\"/><path d=\"M9.6 14.2a2.6 2.6 0 0 0 2.4 1.6\"/></svg><span><b>Sem níquel</b>hipoalergênico</span></li>\n    <li><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"3.5\" y=\"8.5\" width=\"17\" height=\"4\" rx=\"1\"/><path d=\"M5 12.5v7.5h14v-7.5M12 8.5V20\"/><path d=\"M12 8.5c-1.4-2.6-4.6-3.4-5.2-1.6-.5 1.5 2 1.6 5.2 1.6zM12 8.5c1.4-2.6 4.6-3.4 5.2-1.6.5 1.5-2 1.6-5.2 1.6z\"/></svg><span><b>Estojo com ímã</b>incluso em todo Zara</span></li>\n    <li><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M9 14l-4-4 4-4\"/><path d=\"M5 10h9.5a4.5 4.5 0 0 1 0 9H11\"/></svg><span><b>Troca em 7 dias</b>após o recebimento</span></li>\n</ul>\n";
    var HTML_MAIN = "<div class=\"kl-main\">\n\n    <section class=\"kl-sec kl-anat\">\n        <div class=\"kl-wrap kl-anat__grid\">\n            <figure class=\"kl-anat__fig kl-reveal\"><img src=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/inserir-um-titulo-1-5d209ae2baa086421217774198469577-640-0.webp\" srcset=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/inserir-um-titulo-1-5d209ae2baa086421217774198469577-640-0.webp 640w, https://acdn-us.mitiendanube.com/stores/002/193/416/products/inserir-um-titulo-1-5d209ae2baa086421217774198469577-1024-1024.webp 1024w\" sizes=\"(min-width: 768px) 50vw, 100vw\" width=\"1024\" height=\"1024\" loading=\"lazy\" decoding=\"async\" alt=\"Colar Zara com anotações: banhado a 10 milésimos de ouro 18k, não escurece, solda quente com acabamento de alta joalheria, garantia de 1 ano e extensor exclusivo com 2 regulagens\"></figure>\n            <div>\n                <h2 class=\"kl-h2\">Acabamento de joia numa semijoia de todo dia</h2>\n                <ul class=\"kl-anat__list\">\n                    <li class=\"kl-reveal\"><span class=\"kl-ico\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M12 21c3.6 0 6-2.4 6-5.6 0-2.8-1.8-4.6-3.2-6.2-.4 1.6-1.2 2.6-2.4 3 .3-3-1-5.6-3.4-8.2.2 3.4-3 5.6-3 10.6C6 18.6 8.4 21 12 21z\"/></svg></span><div><h3>Solda quente</h3><p>A letra é unida à corrente por um <b>ourives</b>, o joalheiro que trabalha o metal com as mãos. Com solda de prata aquecida, ela fica presa na lateral da corrente.</p></div></li>\n                    <li class=\"kl-reveal\"><span class=\"kl-ico\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M12 4l8.5 4.3L12 12.6 3.5 8.3 12 4z\"/><path d=\"M3.5 12.2L12 16.5l8.5-4.3\"/><path d=\"M3.5 16.1L12 20.4l8.5-4.3\"/></svg></span><div><h3>10 milésimos de ouro 18k</h3><p>É a camada de ouro aplicada sobre a peça, que dá a cor e o brilho de joia. Os milésimos indicam a espessura dessa camada.</p></div></li>\n                    <li class=\"kl-reveal\"><span class=\"kl-ico\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M12 3.5l5 6.2a6.4 6.4 0 1 1-10 0l5-6.2z\"/><path d=\"M9.3 14.6c.3 1.3 1.3 2.2 2.7 2.4\"/></svg></span><div><h3>Verniz que protege</h3><p>Por cima do banho vai um verniz cataforético, uma película que previne o escurecimento e preserva o brilho.</p></div></li>\n                    <li class=\"kl-reveal\"><span class=\"kl-ico\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M4 12h16\"/><path d=\"M7 9l-3 3 3 3M17 9l3 3-3 3\"/></svg></span><div><h3>Extensor embutido</h3><p>40 cm de corrente e 5 cm de extensor que continua a própria corrente, com 2 regulagens para ajustar a altura.</p></div></li>\n                </ul>\n            </div>\n        </div>\n    </section>\n\n    <section class=\"kl-sec kl-stories\">\n        <div class=\"kl-wrap\">\n            <h2 class=\"kl-h2 kl-center\">A peça que você coloca e não tira mais</h2>\n            <ul class=\"kl-stories__track js-kl-stories\">\n                <li class=\"kl-story\"><figure><img src=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/1-e8acc98a11535e63d817829510293795-640-0.webp\" srcset=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/1-e8acc98a11535e63d817829510293795-640-0.webp 640w, https://acdn-us.mitiendanube.com/stores/002/193/416/products/1-e8acc98a11535e63d817829510293795-1024-1024.webp 1024w\" sizes=\"(min-width: 768px) 33vw, 88vw\" width=\"640\" height=\"800\" loading=\"lazy\" decoding=\"async\" alt=\"Mulher usando o Colar Zara\"></figure><h3>A sua inicial</h3><p>Um detalhe pequeno que diz quem você é. Combina com camiseta, vestido de festa e a roupa de trabalho.</p></li>\n                <li class=\"kl-story\"><figure><img src=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/3-846921b15263bdc0eb17829510294572-640-0.webp\" srcset=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/3-846921b15263bdc0eb17829510294572-640-0.webp 640w, https://acdn-us.mitiendanube.com/stores/002/193/416/products/3-846921b15263bdc0eb17829510294572-1024-1024.webp 1024w\" sizes=\"(min-width: 768px) 33vw, 88vw\" width=\"640\" height=\"800\" loading=\"lazy\" decoding=\"async\" alt=\"Colar Zara usado com anéis dourados\"></figure><h3>A de quem você ama</h3><p>A letra de um filho, de uma mãe, de alguém que está longe. Vai no estojo com ímã, pronta para presentear.</p></li>\n                <li class=\"kl-story\"><figure><img src=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/6-4e66916c66732297ee17829510294164-640-0.webp\" srcset=\"https://acdn-us.mitiendanube.com/stores/002/193/416/products/6-4e66916c66732297ee17829510294164-640-0.webp 640w, https://acdn-us.mitiendanube.com/stores/002/193/416/products/6-4e66916c66732297ee17829510294164-1024-1024.webp 1024w\" sizes=\"(min-width: 768px) 33vw, 88vw\" width=\"640\" height=\"800\" loading=\"lazy\" decoding=\"async\" alt=\"Colar Zara em mix com outra corrente dourada\"></figure><h3>No seu mix</h3><p>Como a letra fica na lateral, o Zara não disputa espaço com outras correntes. Fica lindo sozinho e melhor ainda em camada.</p></li>\n            </ul>\n            <div class=\"kl-dots js-kl-dots\"><button type=\"button\" class=\"kl-dot\" aria-label=\"Ver A sua inicial\"></button><button type=\"button\" class=\"kl-dot\" aria-label=\"Ver A de quem você ama\"></button><button type=\"button\" class=\"kl-dot\" aria-label=\"Ver No seu mix\"></button></div>\n        </div>\n    </section>\n\n    <section class=\"kl-sec kl-check\">\n        <div class=\"kl-wrap kl-narrow\">\n            <h2 class=\"kl-h2 kl-center\">Antes de comprar um colar de letra, confira cinco pontos</h2>\n            <p class=\"kl-lead kl-center\">É o que separa a peça que dura da que escurece em poucas semanas.</p>\n            <ul class=\"kl-check__list\">\n                <li class=\"kl-reveal\"><p><b>Tem proteção sobre o banho?</b> Sem verniz, o banho fica exposto ao suor e ao perfume.</p><span class=\"kl-check__ans\"><span class=\"kl-check__tick\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M5 12.5l4.5 4.5L19 7.5\"/></svg></span>Verniz cataforético</span></li>\n                <li class=\"kl-reveal\"><p><b>Qual a espessura do banho?</b> A espessura da camada de ouro costuma vir informada em milésimos.</p><span class=\"kl-check__ans\"><span class=\"kl-check__tick\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M5 12.5l4.5 4.5L19 7.5\"/></svg></span>10 milésimos de ouro 18k</span></li>\n                <li class=\"kl-reveal\"><p><b>Tem níquel?</b> É o metal que mais causa alergia em semijoias.</p><span class=\"kl-check__ans\"><span class=\"kl-check__tick\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M5 12.5l4.5 4.5L19 7.5\"/></svg></span>Sem níquel</span></li>\n                <li class=\"kl-reveal\"><p><b>Como a letra é presa?</b> Um pingente solto pode virar e enroscar na corrente.</p><span class=\"kl-check__ans\"><span class=\"kl-check__tick\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M5 12.5l4.5 4.5L19 7.5\"/></svg></span>Soldada à mão na lateral</span></li>\n                <li class=\"kl-reveal\"><p><b>Tem garantia?</b> Quem confia na peça assume um prazo.</p><span class=\"kl-check__ans\"><span class=\"kl-check__tick\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M5 12.5l4.5 4.5L19 7.5\"/></svg></span>1 ano de garantia</span></li>\n            </ul>\n        </div>\n    </section>\n\n</div>\n";
    var HTML_END = "<div class=\"kl-end\">\n\n    <section class=\"kl-sec kl-faq\">\n        <div class=\"kl-wrap kl-narrow\">\n            <h2 class=\"kl-h2 kl-center\">Perguntas frequentes</h2>\n            <details open><summary>O colar escurece com o tempo?</summary><p>O banho de 10 milésimos de ouro 18k recebe uma camada de verniz cataforético, que previne o escurecimento e mantém o brilho. Seguindo os <a href=\"https://kailah.com.br/cuidados-e-conservacao/\">cuidados de uso</a>, o brilho dura muito mais. Se o banho perder a cor, a garantia de 1 ano cobre o reparo ou a troca.</p></details>\n            <details><summary>Tenho alergia a semijoia. Posso usar?</summary><p>Pode. O Zara é livre de níquel, o metal que mais causa reação.</p></details>\n            <details><summary>Posso tomar banho com ele?</summary><p>Não. Tire o colar para o banho e para fazer exercício, e evite cremes, perfume, protetor solar e álcool. Uma limpeza leve a cada 15 dias ajuda a manter o brilho.</p></details>\n            <details><summary>Qual o tamanho no corpo?</summary><p>São 40 cm, na altura do colo, com 5 cm de extensor embutido na própria corrente e 2 regulagens.</p></details>\n            <details><summary>O frete é grátis?</summary><p>Sim, em compras a partir de R$ 250. Você vê o valor e o prazo para o seu CEP antes de pagar.</p></details>\n            <details><summary>Vai embalado para presente?</summary><p>Todo Zara vai no estojo Kailah com fecho de ímã.</p></details>\n            <details><summary>Escolhi a letra errada. Dá para trocar?</summary><p>Dá. Você tem 7 dias corridos após o recebimento para pedir a troca ou a devolução, com a peça sem uso, na embalagem original, com o brinde, o cartão e a etiqueta. O frete não é restituído. Os detalhes estão em <a href=\"https://kailah.com.br/trocas-e-devolucoes/\">Trocas e devoluções</a>.</p></details>\n            <details><summary>O que a garantia de 1 ano cobre?</summary><p>Se o banho perder a cor ou houver defeito de fabricação, a Kailah repara ou troca a peça e paga o reenvio. Mau uso e contato com produtos químicos, mar ou piscina não são cobertos. Veja <a href=\"https://kailah.com.br/nossa-garantia/\">Nossa garantia</a>.</p></details>\n        </div>\n    </section>\n\n    <section class=\"kl-sec kl-about\">\n        <div class=\"kl-wrap kl-about__grid\">\n            <figure class=\"kl-about__fig kl-reveal\"><img src=\"__ASSETS__/jessica-640.jpg\" srcset=\"__ASSETS__/jessica-640.jpg 640w, __ASSETS__/jessica-1080.jpg 1080w\" sizes=\"(min-width: 768px) 42vw, 100vw\" width=\"1080\" height=\"1620\" loading=\"lazy\" decoding=\"async\" alt=\"Jessica Magno, designer da Kailah, sentada numa poltrona de couro usando colares e anéis dourados\"></figure>\n            <div class=\"kl-about__text\">\n                <h2 class=\"kl-h2\">Desenhado por Jessica Magno, do papel ao acabamento de joia</h2>\n                <p>A Kailah nasceu do desejo de criar peças com identidade, que fossem além do simplesmente bonito. Cada semijoia começa num desenho autoral e ganha forma na nossa produção própria, unindo ourivesaria, técnica e acabamento de joia em cada detalhe.</p>\n                <p>O Zara nasceu da vontade de ter um colar de letra diferente de todos os outros. Por isso a letra fica de lado.</p>\n            </div>\n        </div>\n    </section>\n\n    <section class=\"kl-sec kl-final\">\n        <div class=\"kl-wrap kl-narrow kl-center\">\n            <h2 class=\"kl-h2\">Escolha a sua letra</h2>\n            <p>Ouro 18k, verniz que protege o brilho, sem níquel e soldado à mão. Com 1 ano de garantia e estojo com ímã.</p>\n            <a class=\"kl-cta js-kl-goto\" href=\"#product-name\">Escolher minha inicial</a>\n        </div>\n    </section>\n\n</div>\n";
    var STORY_INTERVAL = 1000;

    var root = document.documentElement;

    function reveal() { root.classList.remove('kl-loading'); }

    function productId() {
        try {
            if (window.LS && LS.product && LS.product.id) { return Number(LS.product.id); }
        } catch (e) {}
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

    function money(text) {
        var n = parseFloat(String(text || '').replace(/[^\d,]/g, '').replace(',', '.'));
        return isNaN(n) ? null : n;
    }
    function brl(n) {
        var parts = n.toFixed(2).split('.');
        return 'R$ ' + parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ',' + parts[1];
    }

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

    // Mirrors the gift tiers configured in the Cashing app (checked 2026-12-10); the app
    // still adds the gifts. If a tier or gift changes there, update this list.
    var FREE_SHIPPING = 250;
    var GIFT_IMG = 'https://acdn-us.mitiendanube.com/stores/002/193/416/products/';
    var GIFTS = [
        { qty: 2, name: 'Chaveiro porta‑joias', match: 'CHAVEIRO PORTA JOIAS', img: GIFT_IMG + 'whatsapp-image-2026-11-19-at-10-37-02-484d71cb32de1c0dd517950954596851-640-0-1-119f9651f31729bac117955567959417-1024-1024.webp' },
        { qty: 3, name: 'Bandeja porta‑joias', match: 'BANDEJA PORTA JOIAS', img: GIFT_IMG + 'img_5614-91843b8244225edc6f17954687006797-640-0-46ce9356b7993a404017955571273260-1024-1024.webp' },
        { qty: 5, name: 'Estojo porta‑joias', match: 'ESTOJO PORTA JOIAS', img: GIFT_IMG + 'estojo-marrom-bba496cc814014977e17951096540026-640-0-f15f8a7883993a9b6417955571830338-1024-1024.webp' }
    ];
    var ICON_TRUCK = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2.5 6.5h11v9h-11z"/><path d="M13.5 9.5h4l3 3.2v2.8h-7"/><circle cx="6.5" cy="17" r="1.8"/><circle cx="17" cy="17" r="1.8"/></svg>';
    var ICON_LOCK = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="5.5" y="10.5" width="13" height="9" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>';
    var ICON_CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 12.5l4 4 8-9"/></svg>';

    function pieces(n) { return n + (n === 1 ? ' peça' : ' peças'); }

    function cartState() {
        var sub = document.querySelector('.js-cart-subtotal');
        var total = sub ? Number(sub.getAttribute('data-priceraw')) / 100 : NaN;
        var count = 0;
        each('.js-ajax-cart-list .js-cart-item', function (row) {
            if (row.getAttribute('data-gift') === 'true') { return; }
            var text = (row.textContent || '').toUpperCase();
            for (var i = 0; i < GIFTS.length; i++) { if (text.indexOf(GIFTS[i].match) !== -1) { return; } }
            var input = row.querySelector('.js-cart-quantity-input');
            count += input ? (parseInt(input.value, 10) || 0) : 1;
        });
        return { total: isNaN(total) ? 0 : total, count: count, known: !!sub };
    }

    // Clones of the theme's own product cards: the theme binds its buy/quick-shop buttons on
    // document, so the cloned buttons behave exactly like in the theme's carousel.
    function giftSuggestions() {
        var seen = {}, out = [];
        each('#complementary-products .js-item-product:not(.swiper-slide-duplicate), #related-products .js-item-product:not(.swiper-slide-duplicate)', function (it) {
            var id = it.getAttribute('data-product-id');
            if (!id || seen[id] || out.length >= 3) { return; }
            seen[id] = true;
            var stock = it.querySelector('.js-stock-label');
            if (stock && /esgotado/i.test(stock.textContent)) { return; }
            var card = it.cloneNode(true);
            card.className = 'js-item-product item-product kl-gifts__item';
            card.removeAttribute('style');
            card.removeAttribute('data-swiper-slide-index');
            Array.prototype.forEach.call(card.querySelectorAll('script, [data-nubesdk-slot]'), function (el) { el.remove(); });
            Array.prototype.forEach.call(card.querySelectorAll('img'), function (img) {
                var set = img.getAttribute('data-srcset') || img.getAttribute('srcset') || '';
                var src = (set.match(/(\S+)\s+480w/) || set.match(/(\S+)\s+320w/) || [])[1];
                if (src) { img.src = src; img.removeAttribute('srcset'); img.removeAttribute('data-srcset'); img.removeAttribute('data-sizes'); }
                img.classList.remove('lazyload', 'lazyautosizes', 'fade-in');
                img.classList.add('lazyloaded');
            });
            out.push(card);
        });
        return out;
    }

    function giftLadder() {
        var anchor = document.querySelector('#single-product .product-info > [data-slot="product_after_price_pdp"]');
        var info = document.querySelector('#single-product .product-info');
        if (!info || document.querySelector('.kl-gifts')) { return; }
        var box = document.createElement('section');
        box.className = 'kl-gifts';
        box.setAttribute('aria-label', 'Presentes da sua sacola');
        var steps = '<li class="kl-gifts__step js-kl-step" data-kind="ship"><span class="kl-gifts__ph kl-gifts__ph--ico">' + ICON_TRUCK + '<i class="kl-gifts__badge"></i></span><b>Frete grátis</b><small class="js-kl-step-tx"></small></li>';
        GIFTS.forEach(function (g, i) {
            steps += '<li class="kl-gifts__step js-kl-step" data-kind="gift" data-i="' + i + '"><span class="kl-gifts__ph"><img src="' + g.img + '" alt="" width="64" height="64" loading="lazy" decoding="async"><i class="kl-gifts__badge"></i></span><b>' + g.name + '</b><small class="js-kl-step-tx"></small></li>';
        });
        box.innerHTML = '<h2 class="kl-gifts__title">Presentes da sua sacola</h2>' +
            '<p class="kl-gifts__msg js-kl-gifts-msg" aria-live="polite"></p>' +
            '<ol class="kl-gifts__steps">' + steps + '</ol>' +
            '<p class="kl-gifts__note">Os brindes entram sozinhos no carrinho quando você chega à meta.</p>';
        // Zara reorders the column by CSS, so the ladder can sit by the app's slot; on the
        // picker-only pages it goes right after the buy form, where the shipping bar used to be seen.
        var form = info.querySelector('#product_form');
        if (root.classList.contains('kl-on') && anchor) { anchor.insertAdjacentElement('afterend', box); }
        else if (form) { form.insertAdjacentElement('afterend', box); }
        else { info.appendChild(box); }

        var picks = giftSuggestions();
        if (picks.length) {
            box.insertAdjacentHTML('beforeend', '<div class="kl-gifts__more"><p class="kl-gifts__sub">Para completar</p><div class="kl-gifts__picks"></div></div>');
            var grid = box.querySelector('.kl-gifts__picks');
            picks.forEach(function (card) { grid.appendChild(card); });
        }

        function render() {
            var s = cartState();
            var shipLeft = Math.max(0, FREE_SHIPPING - s.total);
            each('.js-kl-step', function (li) {
                var done, tx;
                if (li.getAttribute('data-kind') === 'ship') {
                    done = shipLeft <= 0;
                    tx = done ? 'liberado' : 'faltam ' + brl(shipLeft);
                } else {
                    var g = GIFTS[Number(li.getAttribute('data-i'))];
                    done = s.count >= g.qty;
                    tx = done ? 'liberado' : 'com ' + pieces(g.qty);
                }
                li.classList.toggle('is-done', done);
                li.querySelector('.kl-gifts__badge').innerHTML = done ? ICON_CHECK : ICON_LOCK;
                setText(li.querySelector('.js-kl-step-tx'), tx);
            });
            var next = null;
            for (var i = 0; i < GIFTS.length; i++) { if (s.count < GIFTS[i].qty) { next = GIFTS[i]; break; } }
            var msg;
            if (shipLeft > 0) {
                msg = 'Faltam <b>' + brl(shipLeft) + '</b> para o frete grátis';
            } else if (next) {
                msg = 'Frete grátis liberado · mais <b>' + pieces(next.qty - s.count) + '</b> e o ' + next.name.toLowerCase() + ' é seu';
            } else {
                msg = 'Você liberou o frete grátis e todos os presentes';
            }
            var out = box.querySelector('.js-kl-gifts-msg');
            out.innerHTML = msg.charAt(0).toUpperCase() + msg.slice(1);
        }
        render();
        root.classList.add('kl-has-gifts');

        if (window.MutationObserver) {
            var queued = false;
            var mo = new MutationObserver(function () {
                if (queued) { return; }
                queued = true;
                setTimeout(function () { queued = false; render(); }, 120);
            });
            var sub = document.querySelector('.js-cart-subtotal');
            if (sub) { mo.observe(sub, { attributes: true, attributeFilter: ['data-priceraw'] }); }
            each('.js-ajax-cart-list', function (l) { mo.observe(l, { childList: true, subtree: true, attributes: true, attributeFilter: ['value'] }); });
        }
    }

    function addStyles() {
        var style = document.createElement('style');
        style.id = 'kl-zara-css';
        style.textContent = CSS;
        document.head.appendChild(style);
        var font = document.createElement('link');
        font.rel = 'stylesheet';
        font.href = 'https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,500..700;1,500..600&display=swap';
        document.head.appendChild(font);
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

    function buildPickerOnly() {
        if (!document.querySelector('#single-product .js-variation-option')) { reveal(); return; }
        addStyles();
        root.classList.add('kl-pk', 'kl-nopick');
        wirePick();
        letterPicker();
        updateLetter();
        giftLadder();
        reveal();
    }

    function build() {
        var sp = document.getElementById('single-product');
        var info = sp && sp.querySelector('.product-info');
        var footer = document.querySelector('footer.js-footer') || document.querySelector('footer');
        if (!sp || !info) { reveal(); return; }

        addStyles();
        root.classList.add('kl-on', 'kl-pk', 'kl-zara', 'kl-nopick');

        info.insertAdjacentHTML('beforeend', html(HTML_BUY));
        sp.insertAdjacentHTML('afterend', html(HTML_MAIN));

        var endWrap = document.createElement('div');
        endWrap.innerHTML = html(HTML_END);
        var end = endWrap.firstElementChild;
        if (footer && footer.parentNode) {
            footer.parentNode.insertBefore(end, footer);
        } else {
            document.querySelector('.kl-main').appendChild(end);
        }
        frameReviews(0);

        wirePick();
        document.addEventListener('click', function (e) {
            var t = e.target;
            if (!t.closest) { return; }
            if (t.closest('#single-product .js-insta-variant')) {
                root.classList.remove('kl-nopick', 'kl-need-pick');
                setTimeout(updateLetter, 50);
            }
            if (t.closest('.js-kl-goto')) {
                e.preventDefault();
                scrollToPicker();
            }
        });

        if (window.MutationObserver) {
            var queued = false;
            new MutationObserver(function () {
                if (queued) { return; }
                queued = true;
                requestAnimationFrame(function () { queued = false; updateSavings(); });
            }).observe(info, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-pressed'] });
        }

        letterPicker();
        updateLetter();
        updateSavings();
        giftLadder();
        galleryChips(0);
        storiesCarousel();
        softReveal();
        stableHeader();
        reveal();
    }

    // The Liv has its own page in dist/kailah-liv.js, loaded from the same place as this file so the
    // loader pasted in the store does not change. If it fails, the Liv keeps the letter picker.
    function buildLiv() {
        var src = ASSETS.replace(/\/assets$/, '/dist/kailah-liv.js') + '?h=' + Math.floor(Date.now() / 3600000);
        var s = document.createElement('script');
        s.src = src;
        s.async = true;
        s.onload = function () {
            if (!(window.KailahLiv && window.KailahLiv.start())) { buildPickerOnly(); }
        };
        s.onerror = function () {
            if (window.console) { console.error('[kailah-zara] could not load ' + src); }
            buildPickerOnly();
        };
        (document.head || root).appendChild(s);
    }

    var PAGES = {
        226136895: build,
        226142573: buildPickerOnly,
        346640751: buildLiv,
        278956245: buildPickerOnly
    };

    function start() {
        if (root.classList.contains('kl-pk')) { reveal(); return; }
        var page = PAGES[productId()];
        if (!page) { reveal(); return; }
        try {
            page();
        } catch (err) {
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
