(function () {
    'use strict';

    var ASSETS = "https://cdn.jsdelivr.net/gh/fioeditor/kailah@1/assets";
    var CSS = ".kl-bx {\n--bx-page: #3a1c14;\n--bx-brown: #632f22;\n--bx-wine: #781d17;\n--bx-foil-rule: #d8c4a6;\n--bx-paper: #fffbf5;\n--bx-ink: #2a1a14;\n--bx-cream: #f1e8dc;\n--bx-print: #f6efe5;\n--bx-soft: #cdb9a6;\n--bx-gold: #c9a46a;\n--bx-gold-hi: #e3c48d;\n--bx-mute: #6b574b;\n--bx-hand: \"Caveat\", \"Segoe Print\", cursive;\n--bx-sans: Barlow, \"Helvetica Neue\", Arial, sans-serif;\n--bx-out: cubic-bezier(.16, 1, .3, 1);\n--bx-noise: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='p'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23p)' opacity='.07'/%3E%3C/svg%3E\");\n--bx-fg: var(--bx-cream);\n--bx-fg2: var(--bx-soft);\n--bx-acc: var(--bx-gold-hi);\n--bx-price: var(--bx-gold-hi);\n--bx-rule: rgba(241, 232, 220, .16);\n--bx-tint: rgba(241, 232, 220, .06);\n--bx-dim: rgba(241, 232, 220, .3);\n--bx-chip-bg: var(--bx-print);\n--bx-chip-fg: var(--bx-brown);\n--bx-cta-bg: var(--bx-print);\n--bx-cta-fg: var(--bx-brown);\n--bx-cta-hover: #fff;\n--bx-shadow: 0 1px 0 rgba(0, 0, 0, .25), 0 14px 30px -14px rgba(10, 4, 2, .8);\n--bx-shadow-up: 0 1px 0 rgba(0, 0, 0, .25), 0 22px 40px -16px rgba(10, 4, 2, .9);\n--bx-gutter: rgba(12, 5, 3, .38);\n--bx-line-acc: var(--bx-gold);\n}\n.kl-bx .kl-bx-light {\n--bx-fg: var(--bx-ink);\n--bx-fg2: var(--bx-mute);\n--bx-acc: #96672b;\n--bx-price: var(--bx-brown);\n--bx-rule: rgba(42, 26, 20, .14);\n--bx-tint: #fff;\n--bx-dim: rgba(42, 26, 20, .28);\n--bx-print: #fff;\n--bx-chip-bg: var(--bx-brown);\n--bx-chip-fg: #fffcf8;\n--bx-cta-bg: var(--bx-wine);\n--bx-cta-fg: #fffcf8;\n--bx-cta-hover: #5c1611;\n--bx-shadow: 0 1px 0 rgba(42, 26, 20, .06), 0 18px 34px -20px rgba(42, 26, 20, .5);\n--bx-shadow-up: 0 1px 0 rgba(42, 26, 20, .06), 0 26px 44px -22px rgba(42, 26, 20, .6);\n--bx-gutter: rgba(42, 26, 20, .07);\n--bx-line-acc: var(--bx-brown);\ncolor: var(--bx-fg);\nbackground-color: var(--bx-paper);\nbackground-image: var(--bx-noise);\n}\n.kl-bx .kl-bx-light.kl-bx-cream { background-color: #f2e9de; }\n.kl-bx .kl-box .kl-bx-light ::selection { background: var(--bx-brown); color: #fffcf8; }\n.kl-bx .kl-box .kl-bx-light :focus-visible { outline-color: var(--bx-brown); }\n.kl-bx #single-product, .kl-bx #related-products, .kl-bx #reviewsapp,\n.kl-bx #nube-sdk-slot-before_footer, .kl-bx [data-slot=\"before_footer\"] { display: none !important; }\n.kl-bx [data-slot=\"after_header\"] > * { display: none !important; }\n.kl-bx [data-slot=\"after_header\"]::before {\ncontent: \"Lançamento de Natal · unidades limitadas\";\ndisplay: block; flex: 1 1 100%; box-sizing: border-box; width: 100%; padding: 15px 16px; background: #632f22; color: #fffcf8;\nfont: 600 13px/1.3 Barlow, \"Helvetica Neue\", Arial, sans-serif; letter-spacing: .18em; text-transform: uppercase; text-align: center;\n}\n.kl-bx .kl-box {\nposition: relative;\noverflow: clip;\ncolor: var(--bx-fg);\nfont-family: var(--bx-sans);\nfont-size: 16px;\nline-height: 1.55;\nbackground-color: var(--bx-page);\nbackground-image: var(--bx-noise);\n}\n.kl-bx .kl-box *, .kl-bx .kl-box *::before, .kl-bx .kl-box *::after { box-sizing: border-box; }\n.kl-bx .kl-box [hidden] { display: none !important; }\n.kl-bx .kl-box img, .kl-bx .kl-box video { display: block; max-width: 100%; }\n.kl-bx :where(.kl-box h1, .kl-box h2, .kl-box h3) { margin: 0; font-family: var(--bx-sans); font-weight: 600; letter-spacing: -.01em; text-transform: none; color: var(--bx-fg); text-wrap: balance; }\n.kl-bx :where(.kl-box p, .kl-box figure, .kl-box ul, .kl-box ol, .kl-box dl, .kl-box dd) { margin: 0; }\n.kl-bx .kl-box a { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 3px; }\n.kl-bx .kl-box button { font-family: inherit; }\n.kl-bx .kl-box ::selection { background: var(--bx-gold); color: var(--bx-ink); }\n.kl-bx .kl-box :focus-visible { outline: 2px solid var(--bx-gold-hi); outline-offset: 3px; }\n.kl-bx .kl-bx-hand { font-family: var(--bx-hand); font-weight: 500; line-height: 1.15; color: var(--bx-acc); }\n.kl-bx .kl-bx-h2 { font-size: clamp(30px, 4vw, 46px); line-height: 1.08; }\n.kl-bx .kl-bx-print { position: relative; display: block; padding: 7px; background: var(--bx-print); box-shadow: var(--bx-shadow); }\n.kl-bx .kl-bx-print img, .kl-bx .kl-bx-print video { width: 100%; }\n.kl-bx .kl-bx-corner { position: absolute; z-index: 2; width: 26px; height: 26px; background: linear-gradient(135deg, var(--bx-gold-hi), #a37b3c); clip-path: polygon(0 0, 100% 0, 0 100%); filter: drop-shadow(0 1px 1px rgba(0, 0, 0, .35)); pointer-events: none; transition: transform .45s var(--bx-out), opacity .3s ease-out; }\n.kl-bx .kl-bx-corner--tl { top: -4px; left: -4px; }\n.kl-bx .kl-bx-corner--tr { top: -4px; right: -4px; transform: rotate(90deg); }\n.kl-bx .kl-bx-corner--br { bottom: -4px; right: -4px; transform: rotate(180deg); }\n.kl-bx .kl-bx-corner--bl { bottom: -4px; left: -4px; transform: rotate(270deg); }\n.kl-bx .kl-bx-spread { position: relative; display: grid; grid-template-columns: 1.1fr .9fr; max-width: 1280px; margin: 0 auto; padding: 48px 0 72px; }\n.kl-bx .kl-bx-spread::before { content: \"\"; position: absolute; top: 0; bottom: 0; left: calc(55% - 40px); width: 80px; background: linear-gradient(90deg, transparent, var(--bx-gutter) 48%, rgba(255, 230, 200, .05) 52%, transparent); pointer-events: none; }\n.kl-bx .kl-bx-page { min-width: 0; padding: 0 64px; }\n.kl-bx .kl-bx-page--left { position: sticky; top: 108px; align-self: start; padding: 0 40px 0 48px; }\n.kl-bx .kl-bx-page--left > * { max-width: calc((100svh - 250px) * .8 + 14px); margin-inline: auto; }\n.kl-bx .kl-bx-page--right { padding: 0 56px 0 44px; }\n.kl-bx .kl-bx-stage { position: relative; aspect-ratio: 4 / 5; touch-action: pan-y pinch-zoom; overflow: hidden; background: #1d0f0a; }\n.kl-bx .kl-bx-stage video, .kl-bx .kl-bx-stage img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }\n.kl-bx .kl-bx-stage img[src*=\"/box/IMG_\"] { object-fit: contain; background: #fffcf8; }\n.kl-bx .kl-bx-pager { position: absolute; left: 12px; bottom: 12px; display: flex; align-items: center; border-radius: 24px; background: #fff9f0; color: #56241b; box-shadow: 0 3px 14px rgba(42, 26, 20, .2); }\n.kl-bx .kl-bx-nav { display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 50%; background: transparent; color: inherit; cursor: pointer; transition: background-color .16s ease-out; }\n.kl-bx .kl-bx-nav:hover, .kl-bx .kl-bx-nav:focus-visible { background: #efe4d9; }\n.kl-bx .kl-bx-nav:active { background: #e4cdbd; }\n.kl-bx .kl-bx-count { min-width: 38px; text-align: center; font-size: 12px; font-weight: 600; line-height: 1; font-variant-numeric: tabular-nums; white-space: nowrap; }\n.kl-bx .kl-bx-video-tools { position: absolute; right: 12px; bottom: 12px; display: flex; align-items: center; border-radius: 24px; background: #fff9f0; color: #56241b; }\n.kl-bx .kl-bx-video-tools :is(.kl-bx-video-toggle, .kl-bx-sound) { display: flex; align-items: center; justify-content: center; min-height: 44px; min-width: 44px; padding: 0 10px; border: 0; background: none; color: inherit; font-size: 12px; font-weight: 600; cursor: pointer; }\n.kl-bx .kl-bx-video-tools :is(.kl-bx-video-toggle, .kl-bx-sound):hover { background: #efe4d9; }\n.kl-bx .kl-bx-video-toggle { border-radius: 24px 0 0 24px; }\n.kl-bx .kl-bx-video-tools .kl-bx-sound { gap: 5px; border-radius: 0 24px 24px 0; }\n.kl-bx .kl-bx-thumbs { display: grid; grid-auto-flow: column; grid-auto-columns: clamp(46px, 13%, 64px); overflow-x: auto; overscroll-behavior-x: contain; gap: 7px; margin-top: 8px; padding: 5px; scrollbar-width: none; }\n.kl-bx .kl-bx-thumbs::-webkit-scrollbar { display: none; }\n.kl-bx .kl-bx-thumb { position: relative; aspect-ratio: 1; padding: 2px; overflow: hidden; border: 1px solid #e6d6c6; border-radius: 5px; background: var(--bx-paper); cursor: pointer; transition: border-color .16s ease-out; }\n.kl-bx .kl-bx-thumb img { width: 100%; height: 100%; object-fit: cover; border-radius: 4px; }\n.kl-bx .kl-bx-thumb:hover { border-color: #bc9f92; }\n.kl-bx .kl-bx-thumb[aria-current=\"true\"] { border-color: var(--bx-wine); }\n.kl-bx .kl-bx-scroll { padding-inline: 5px; }\n.kl-bx .kl-bx-scroll input { display: block; appearance: none; width: 100%; height: 18px; margin: 0; padding: 0; border: 0; background: transparent; cursor: ew-resize; }\n.kl-bx .kl-bx-scroll input::-webkit-slider-runnable-track { height: 3px; border-radius: 8px; background: #e4d7cb; }\n.kl-bx .kl-bx-scroll input::-moz-range-track { height: 3px; border-radius: 8px; background: #e4d7cb; }\n.kl-bx .kl-bx-scroll input::-webkit-slider-thumb { appearance: none; width: var(--bx-scroll-size); height: 5px; margin-top: -1px; border-radius: 8px; background: #854336; }\n.kl-bx .kl-bx-scroll input::-moz-range-thumb { width: var(--bx-scroll-size); height: 5px; border: 0; border-radius: 8px; background: #854336; }\n.kl-bx .kl-bx-play { position: absolute; inset: 3px; display: flex; align-items: center; justify-content: center; background: rgba(42, 26, 20, .4); color: var(--bx-cream); }\n.kl-bx .kl-bx-play svg { width: 22px; height: 22px; }\n.kl-bx .kl-bx-kicker { margin-bottom: 12px !important; font-size: 13px; font-weight: 600; letter-spacing: .22em; text-transform: uppercase; color: var(--bx-brown); }\n.kl-bx .kl-bx-rating { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; margin-top: 14px !important; font-size: 15px; color: var(--bx-fg2); }\n.kl-bx .kl-bx-rating__stars { letter-spacing: 2px; color: var(--bx-acc); }\n.kl-bx .kl-bx-title { max-width: 12ch; font-size: clamp(42px, 5.4vw, 76px); font-weight: 600; line-height: .99; letter-spacing: -.035em; text-wrap: balance; }\n.kl-bx .kl-bx-lead { max-width: 32em; margin-top: 16px; padding-bottom: 22px; border-bottom: 1px solid var(--bx-foil-rule); font-size: 18px; color: var(--bx-fg2); }\n.kl-bx .kl-bx-step { margin-top: 36px; }\n.kl-bx .kl-bx-step__t { display: flex; align-items: baseline; gap: 12px; margin-bottom: 16px; font-size: 20px; font-weight: 600; letter-spacing: 0; }\n.kl-bx .kl-bx-step__t small { margin-left: auto; font-size: 14px; font-weight: 400; color: var(--bx-fg2); }\n.kl-bx .kl-bx-step__n { font-family: var(--bx-hand); font-size: 34px; font-weight: 600; line-height: .6; color: var(--bx-acc); }\n.kl-bx .kl-bx-opts { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; }\n.kl-bx .kl-bx-opt { display: flex; flex-direction: column; align-items: flex-start; gap: 3px; padding: 8px 8px 12px; border: 1px solid #e4d6c8; border-radius: 8px; background: #fffcf7; color: inherit; font-size: inherit; text-align: left; cursor: pointer; }\n.kl-bx .kl-bx-print--opt { width: 100%; margin-bottom: 7px; padding: 3px; transform: rotate(-.9deg); opacity: .94; transition: transform .38s var(--bx-out), opacity .2s ease-out, box-shadow .28s ease-out; }\n.kl-bx .kl-bx-opt[data-colar=\"liv\"] .kl-bx-print--opt { transform: rotate(.9deg); }\n.kl-bx .kl-bx-print--opt img { aspect-ratio: 1; object-fit: cover; }\n.kl-bx .kl-bx-print--opt .kl-bx-corner { opacity: 0; }\n.kl-bx .kl-bx-print--opt .kl-bx-corner--tl { transform: translate(-10px, -10px); }\n.kl-bx .kl-bx-print--opt .kl-bx-corner--tr { transform: translate(10px, -10px) rotate(90deg); }\n.kl-bx .kl-bx-print--opt .kl-bx-corner--br { transform: translate(10px, 10px) rotate(180deg); }\n.kl-bx .kl-bx-print--opt .kl-bx-corner--bl { transform: translate(-10px, 10px) rotate(270deg); }\n.kl-bx .kl-bx-opt:hover .kl-bx-print--opt { opacity: 1; }\n.kl-bx .kl-bx-opt[aria-pressed=\"true\"] { border-color: var(--bx-wine); background: #f6eae1; }\n.kl-bx .kl-bx-opt[aria-pressed=\"true\"] .kl-bx-print--opt { transform: none; opacity: 1; box-shadow: var(--bx-shadow-up); }\n.kl-bx .kl-bx-opt[aria-pressed=\"true\"] .kl-bx-corner { opacity: 1; transition-delay: .05s; }\n.kl-bx .kl-bx-opt[aria-pressed=\"true\"] .kl-bx-corner--tl { transform: none; }\n.kl-bx .kl-bx-opt[aria-pressed=\"true\"] .kl-bx-corner--tr { transform: rotate(90deg); }\n.kl-bx .kl-bx-opt[aria-pressed=\"true\"] .kl-bx-corner--br { transform: rotate(180deg); }\n.kl-bx .kl-bx-opt[aria-pressed=\"true\"] .kl-bx-corner--bl { transform: rotate(270deg); }\n.kl-bx .kl-bx-opt__nm { font-size: 22px; font-weight: 600; line-height: 1.1; }\n.kl-bx .kl-bx-opt__ds { font-size: 14px; line-height: 1.35; color: var(--bx-fg2); }\n.kl-bx .kl-bx-opt__pr { margin-top: auto; padding-top: 5px; font-size: 17px; font-weight: 600; color: var(--bx-price); font-variant-numeric: tabular-nums; }\n.kl-bx .kl-bx-opt:disabled { cursor: not-allowed; opacity: .45; }\n.kl-bx .kl-bx-letters { display: grid; grid-template-rows: 0fr; margin-top: 0; opacity: 0; transition: grid-template-rows .5s var(--bx-out), opacity .35s ease-out, margin-top .5s var(--bx-out); }\n.kl-bx .kl-bx-letters__in { min-height: 0; margin: -6px; padding: 6px; overflow: hidden; }\n.kl-bx .kl-bx-letters.is-open { grid-template-rows: 1fr; margin-top: 36px; opacity: 1; }\n.kl-bx .kl-bx-grid-l { display: grid; grid-template-columns: repeat(9, minmax(0, 1fr)); gap: 7px; padding: 2px; }\n.kl-bx .kl-bx-letter { aspect-ratio: 1; min-width: 0; padding: 0; border: 1px solid var(--bx-rule); border-radius: 4px; background: var(--bx-tint); color: var(--bx-fg); font-family: var(--bx-sans); font-size: 18px; font-weight: 500; line-height: 1; cursor: pointer; transition: background-color .18s ease-out, border-color .18s ease-out, color .18s ease-out, transform .12s ease-out; }\n.kl-bx .kl-bx-letter:hover:not(:disabled):not([aria-pressed=\"true\"]) { border-color: var(--bx-line-acc); color: var(--bx-acc); }\n.kl-bx .kl-bx-letter:active:not(:disabled) { transform: scale(.94); }\n.kl-bx .kl-bx-letter[aria-pressed=\"true\"] { border-color: var(--bx-chip-bg); background: var(--bx-chip-bg); color: var(--bx-chip-fg); font-weight: 700; }\n.kl-bx .kl-bx-letter:disabled { border-color: transparent; background: transparent; color: var(--bx-dim); text-decoration: line-through; cursor: not-allowed; }\n.kl-bx .kl-bx-caption { margin-top: 14px !important; padding: 10px 12px; border-block: 1px solid var(--bx-foil-rule); background: #f7eee2; color: var(--bx-wine); font-size: 32px; }\n.kl-bx .kl-bx-caption:empty { display: none; }\n.kl-bx .kl-bx-caption.is-writing { animation: kl-bx-write .46s var(--bx-out) both; }\n@keyframes kl-bx-write { from { clip-path: inset(-10% 100% -10% 0); } to { clip-path: inset(-10% 0 -10% 0); } }\n.kl-bx .kl-bx-extras { display: grid; border: 1px solid var(--bx-rule); border-radius: 8px; overflow: clip; background: #fffcf7; }\n.kl-bx .kl-bx-x { display: grid; grid-template-columns: auto 44px minmax(0, 1fr) auto; align-items: center; gap: clamp(6px, 2vw, 12px); margin: 0; padding: 10px; border-bottom: 1px solid var(--bx-rule); font-weight: 400; cursor: pointer; transition: background-color .16s ease-out; }\n.kl-bx .kl-bx-x:last-child { border-bottom: 0; }\n.kl-bx .kl-bx-x:hover:has(input:enabled:not(:checked)) { background: #f7f0e7; }\n.kl-bx .kl-bx-x:has(input:checked) { background: #f2e5db; }\n.kl-bx .kl-bx-x img { width: 44px; height: 44px; padding: 2px; background: #fff; border: 1px solid var(--bx-rule); border-radius: 6px; object-fit: cover; }\n.kl-bx .kl-bx-x__nm { display: block; font-size: 16px; font-weight: 600; }\n.kl-bx .kl-bx-x__ds { display: block; font-size: 14px; color: var(--bx-fg2); }\n.kl-bx .kl-bx-x__pr { margin-left: auto; font-size: 15px; font-weight: 500; white-space: nowrap; color: var(--bx-price); font-variant-numeric: tabular-nums; }\n.kl-bx .kl-bx-x input { width: 18px; height: 18px; margin: 0; accent-color: var(--bx-cta-bg); }\n.kl-bx .kl-bx-x.is-out { opacity: .5; cursor: not-allowed; }\n.kl-bx .kl-bx-total { margin-top: 30px; padding: 20px clamp(12px, 3vw, 22px); border: 1px solid var(--bx-foil-rule); border-radius: 10px; background: #f8efe4; }\n.kl-bx .kl-bx-sum { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 14px; }\n.kl-bx .kl-bx-price { font-size: 44px; font-weight: 600; line-height: 1; letter-spacing: -.02em; font-variant-numeric: tabular-nums; }\n.kl-bx .kl-bx-price small { display: block; margin-bottom: 6px; font-size: 15px; font-weight: 500; letter-spacing: 0; color: var(--bx-fg2); }\n.kl-bx .kl-bx-parc { font-size: 15px; color: var(--bx-fg2); }\n.kl-bx .kl-bx-items { margin-top: 12px !important; font-size: 15px; color: var(--bx-fg2); }\n.kl-bx .kl-bx-items b { font-weight: 600; color: var(--bx-fg); }\n.kl-bx .kl-bx-ship { margin-top: 16px; padding: 11px 14px 13px; border: 1px solid #e6d3bd; border-radius: 8px; background: var(--bx-paper); font-size: 14.5px; color: var(--bx-fg2); }\n.kl-bx .kl-bx-ship b { color: var(--bx-fg); }\n.kl-bx .kl-bx-make { margin: 10px 0 0; padding-top: 9px; border-top: 1px dashed #e6d3bd; font-size: 13.5px; line-height: 1.45; }\n.kl-bx .kl-bx-bar { height: 4px; margin-top: 8px; border-radius: 999px; background: #e8d9cc; overflow: hidden; }\n.kl-bx .kl-bx-bar i { display: block; width: 0; height: 100%; border-radius: inherit; background: var(--bx-cta-bg); transition: width .45s var(--bx-out); }\n.kl-bx .kl-bx-note { margin-top: 10px !important; padding: 11px 14px; border: 1px solid #e6d3bd; border-radius: 8px; background: var(--bx-paper); color: var(--bx-fg2); font-size: 14px; line-height: 1.4; }\n.kl-bx .kl-bx-note b { color: var(--bx-brown); font-weight: 600; }\n.kl-bx .kl-bx-cta {\ndisplay: flex; align-items: center; justify-content: center; width: 100%; min-height: 58px; margin-top: 18px; padding: 16px 24px;\nborder: 0; border-radius: 999px; color: var(--bx-cta-fg); background: var(--bx-cta-bg); font-size: 16px; font-weight: 600; letter-spacing: .02em; cursor: pointer;\ntransition: background-color .2s ease-out, transform .15s ease-out;\n}\n.kl-bx .kl-bx-cta:hover { background: var(--bx-cta-hover); }\n.kl-bx .kl-bx-cta:active { transform: translateY(1px); }\n.kl-bx .kl-bx-cta[aria-disabled=\"true\"] { color: #62372f; background: #edddd6; }\n.kl-bx .kl-bx-cta[aria-busy=\"true\"] { cursor: progress; animation: kl-bx-busy 1.2s ease-in-out infinite; }\n@keyframes kl-bx-busy { 50% { opacity: .7; } }\n.kl-bx .kl-bx-msg { min-height: 22px; margin-top: 10px !important; font-size: 14.5px; text-align: center; color: var(--bx-acc); }\n.kl-bx .kl-bx-msg a { font-weight: 600; }\n.kl-bx .kl-bx-facts { display: grid; gap: 8px; margin-top: 18px !important; padding: 0; list-style: none; font-size: 14.5px; color: var(--bx-fg2); }\n.kl-bx .kl-bx-facts li { position: relative; padding-left: 18px; }\n.kl-bx .kl-bx-facts li::before { content: \"\"; position: absolute; left: 0; top: 9px; width: 6px; height: 6px; background: var(--bx-acc); transform: rotate(45deg); }\n.kl-bx .kl-bx-facts b { font-weight: 600; color: var(--bx-fg); }\n.kl-bx .kl-bx-love { position: relative; display: flex; align-items: center; min-height: min(700px, 86svh); overflow: hidden; isolation: isolate; background: #1b110c; }\n.kl-bx .kl-bx-love__img { position: absolute; inset: 0; z-index: -2; width: 100%; height: 100%; max-width: none; object-fit: cover; object-position: right 47%; }\n.kl-bx .kl-bx-love::after { content: \"\"; position: absolute; inset: 0; z-index: -1; background: linear-gradient(90deg, rgba(27, 17, 12, .6) 0%, rgba(27, 17, 12, .25) 40%, transparent 58%); }\n.kl-bx .kl-bx-love__tx { width: 100%; max-width: 1280px; margin: 0 auto; padding: 64px; }\n.kl-bx .kl-bx-love__kick { margin-bottom: 16px !important; font-size: 13px; font-weight: 600; letter-spacing: .22em; text-transform: uppercase; color: var(--bx-gold-hi); }\n.kl-bx .kl-bx-love__tx h2 { max-width: 11em; font-size: clamp(36px, 4.7vw, 64px); line-height: 1.03; letter-spacing: -.032em; text-wrap: balance; color: #fffcf8; }\n.kl-bx .kl-bx-love__tx p:not(.kl-bx-love__kick) { max-width: 30em; margin-top: 20px; font-size: 18.5px; color: rgba(255, 252, 248, .82); }\n.kl-bx .kl-bx-love__tx::before { content: \"\"; display: block; width: 96px; height: 1px; margin-bottom: 24px; background: linear-gradient(90deg, #92653b, #e3c48d 28%, transparent); transform-origin: left; }\n@media screen and (prefers-reduced-motion: no-preference) {\n.kl-bx .kl-box { --bx-reveal-ease: cubic-bezier(.28, .52, .28, 1); }\n.kl-bx .kl-bx-reveal-pending:not(:focus-within) { opacity: 0; pointer-events: none; }\n.kl-bx .kl-bx-entered:not(.kl-bx-love, .kl-bx-pieces, .kl-bx-duo__grid) { animation: kl-bx-section-in .94s var(--bx-reveal-ease); }\n.kl-bx .kl-bx-love.kl-bx-entered .kl-bx-love__img {\nanimation: kl-bx-story-photo 1.45s var(--bx-reveal-ease);\n}\n.kl-bx .kl-bx-love.kl-bx-entered .kl-bx-love__tx { animation: kl-bx-section-in 1.08s var(--bx-reveal-ease) .18s backwards; }\n.kl-bx .kl-bx-love.kl-bx-entered .kl-bx-love__tx::before { animation: kl-bx-gold-rule 1s var(--bx-reveal-ease) .38s backwards; }\n.kl-bx :is(.kl-bx-pieces, .kl-bx-duo__grid).kl-bx-entered > * {\nanimation: kl-bx-section-in .9s var(--bx-reveal-ease) var(--bx-order-delay, 0s) backwards;\n}\n.kl-bx :is(.kl-bx-pieces, .kl-bx-duo__grid).kl-bx-entered > :nth-child(2) { --bx-order-delay: .12s; }\n.kl-bx .kl-bx-pieces.kl-bx-entered > :nth-child(3) { --bx-order-delay: .24s; }\n.kl-bx .kl-bx-pieces.kl-bx-entered > :nth-child(4) { --bx-order-delay: .36s; }\n.kl-bx .kl-bx-entered:focus-within, .kl-bx .kl-bx-duo__grid.kl-bx-entered > :focus-within { opacity: 1 !important; transform: none !important; }\n}\n@keyframes kl-bx-section-in {\nfrom { transform: translateY(22px); opacity: 0; }\nto { transform: translateY(0); opacity: 1; }\n}\n@keyframes kl-bx-story-photo {\nfrom {\nopacity: 0;\nmask: linear-gradient(90deg, transparent 35%, #000 60%) left / 250% 100% no-repeat;\n}\n30% { opacity: 1; }\nto {\nopacity: 1;\nmask: linear-gradient(90deg, transparent 35%, #000 60%) right / 250% 100% no-repeat;\n}\n}\n@keyframes kl-bx-gold-rule { from { transform: scaleX(0); opacity: .3; } to { transform: scaleX(1); opacity: 1; } }\n.kl-bx .kl-bx-inside { max-width: 1280px; margin: 0 auto; padding: 96px 64px 104px; }\n.kl-bx .kl-bx-eyebrow { margin-bottom: 12px !important; font-size: 13px; font-weight: 600; letter-spacing: .22em; text-transform: uppercase; color: var(--bx-acc); }\n.kl-bx .kl-bx-pieces { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 36px; align-items: start; margin-top: 48px; }\n.kl-bx .kl-bx-piece:nth-child(even) { margin-top: 38px; }\n.kl-bx .kl-bx-piece .kl-bx-print { transition: opacity .5s ease-out, transform .6s var(--bx-out), box-shadow .4s ease-out; }\n.kl-bx .kl-bx-piece:nth-child(1) .kl-bx-print { transform: rotate(-1.6deg); }\n.kl-bx .kl-bx-piece:nth-child(2) .kl-bx-print { transform: rotate(1.2deg); }\n.kl-bx .kl-bx-piece:nth-child(3) .kl-bx-print { transform: rotate(-.8deg); }\n.kl-bx .kl-bx-piece:nth-child(4) .kl-bx-print { transform: rotate(1.6deg); }\n.kl-bx .kl-bx-piece:hover .kl-bx-print { transform: rotate(0) translateY(-4px); box-shadow: var(--bx-shadow-up); }\n.kl-bx .kl-bx-piece img { aspect-ratio: 1; object-fit: cover; }\n.kl-bx .kl-bx-piece figcaption { border-top: 1px solid var(--bx-foil-rule); padding-top: 9px; }\n.kl-bx .kl-bx-piece figcaption { margin-top: 19px; padding-left: 2px; }\n.kl-bx .kl-bx-piece__n { display: block; font-size: 13px; font-weight: 600; letter-spacing: .2em; color: var(--bx-acc); }\n.kl-bx .kl-bx-piece h3 { margin: 6px 0 6px !important; font-size: 22px; line-height: 1.2; }\n.kl-bx .kl-bx-piece p { font-size: 15.5px; line-height: 1.45; color: var(--bx-fg2); }\n.kl-bx .kl-bx-duo { max-width: 1280px; margin: 0 auto; padding: 96px 64px 112px; }\n.kl-bx .kl-bx-sub { max-width: 36em; margin-top: 14px !important; font-size: 18px; color: var(--bx-fg2); }\n.kl-bx .kl-bx-duo__grid { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; margin-top: 44px; }\n.kl-bx .kl-bx-dcard { display: flex; flex-direction: column; overflow: clip; border: 1px solid #dcccba; border-radius: 10px; background: var(--bx-paper); }\n.kl-bx .kl-bx-dcard__img { margin: 8px 8px 0; overflow: hidden; border-radius: 4px; }\n.kl-bx .kl-bx-dcard__img img { width: 100%; aspect-ratio: 5 / 4; object-fit: cover; object-position: center 56%; transition: transform .9s var(--bx-out); }\n.kl-bx .kl-bx-dcard:hover .kl-bx-dcard__img img { transform: scale(1.035); }\n.kl-bx .kl-bx-dcard__tx { display: flex; flex: 1; flex-direction: column; padding: 22px 26px 26px; }\n.kl-bx .kl-bx-dcard__style { margin-top: 6px !important; font-size: 16px; font-weight: 600; color: var(--bx-wine); }\n.kl-bx .kl-bx-dcard h3 { font-size: 30px; line-height: 1.1; }\n.kl-bx .kl-bx-dcard__pr { margin-top: 12px !important; font-size: 22px; font-weight: 600; color: var(--bx-price); font-variant-numeric: tabular-nums; }\n.kl-bx .kl-bx-dcard ul { display: grid; gap: 8px; margin: 16px 0 19px; padding: 0; list-style: none; font-size: 16px; color: var(--bx-fg); }\n.kl-bx .kl-bx-dcard li { display: flex; gap: 10px; }\n.kl-bx .kl-bx-dcard li::before { content: \"\"; flex: none; width: 7px; height: 7px; margin-top: 9px; border-radius: 50%; background: #b8893e; }\n.kl-bx .kl-bx-dcard__rev { margin: auto 0 0; padding: 14px 0 0; border-top: 1px solid var(--bx-foil-rule); font-size: 15px; font-style: italic; line-height: 1.5; color: var(--bx-fg2); }\n.kl-bx .kl-bx-dcard__stars { display: block; margin-bottom: 4px; font-style: normal; letter-spacing: 2px; color: var(--bx-acc); }\n.kl-bx .kl-bx-dcard__rev cite { display: block; margin-top: 6px; font-size: 13px; font-style: normal; font-weight: 600; letter-spacing: .04em; color: var(--bx-fg2); }\n.kl-bx .kl-bx-dcard .kl-bx-btn2 { align-self: stretch; margin-top: 20px; }\n.kl-bx .kl-bx-btn2:disabled { opacity: .5; cursor: not-allowed; }\n.kl-bx .kl-bx-btn2 { margin-top: 22px; padding: 14px 24px; min-height: 46px; border: 1px solid var(--bx-wine); border-radius: 999px; background: transparent; color: var(--bx-wine); font-size: 15px; font-weight: 600; letter-spacing: .02em; cursor: pointer; transition: background-color .2s ease-out, color .2s ease-out; }\n.kl-bx .kl-bx-btn2:hover { background: var(--bx-chip-bg); border-color: var(--bx-chip-bg); color: var(--bx-chip-fg); }\n.kl-bx .kl-bx-read { max-width: 860px; margin: 0 auto; padding: 96px 32px 104px; }\n.kl-bx .kl-bx-how { display: grid; margin-top: 26px !important; padding: 0; list-style: none; counter-reset: how; border-top: 1px solid var(--bx-foil-rule); }\n.kl-bx .kl-bx-how li { position: relative; padding: 19px 0 19px 54px; border-bottom: 1px solid var(--bx-foil-rule); font-size: 18px; color: var(--bx-fg2); counter-increment: how; }\n.kl-bx .kl-bx-how li::before { content: counter(how); position: absolute; left: 4px; top: 15px; font-family: var(--bx-hand); font-size: 38px; font-weight: 600; line-height: .7; color: var(--bx-brown); }\n.kl-bx .kl-bx-how b { color: var(--bx-fg); }\n.kl-bx .kl-bx-care { display: grid; grid-template-columns: 1fr 1.1fr; gap: 64px; align-items: center; max-width: 1280px; margin: 0 auto; padding: 96px 64px 104px; }\n.kl-bx .kl-bx-care__pic { padding: 6px; border: 1px solid #b99768; border-radius: 5px; background: #f4e5cf; }\n.kl-bx .kl-bx-care__pic img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; object-position: center 60%; }\n.kl-bx .kl-bx-care dl { display: grid; grid-template-columns: 1fr 1fr; gap: 1px; margin-top: 26px !important; padding: 1px; background: #846447; }\n.kl-bx .kl-bx-care dl div { padding: 19px; background: #3f2118; }\n.kl-bx .kl-bx-care dt { margin-bottom: 4px; font-size: 20px; font-weight: 600; line-height: 1.2; color: var(--bx-gold-hi); }\n.kl-bx .kl-bx-care dd { font-size: 15px; color: #d9ccbc; }\n.kl-bx .kl-bx-faq { margin-top: 26px; border-top: 1px solid var(--bx-foil-rule); }\n.kl-bx .kl-bx-faq details { border-bottom: 1px solid var(--bx-foil-rule); }\n.kl-bx .kl-bx-faq details[open] { background: #faf4e9; }\n.kl-bx .kl-bx-faq summary { position: relative; min-height: 58px; padding: 18px 48px 18px 12px; font-size: 17px; font-weight: 600; cursor: pointer; list-style: none; transition: color .16s ease-out; }\n.kl-bx .kl-bx-faq summary:hover, .kl-bx .kl-bx-faq details[open] summary { color: var(--bx-cta-bg); }\n.kl-bx .kl-bx-faq summary::-webkit-details-marker { display: none; }\n.kl-bx .kl-bx-faq summary::before, .kl-bx .kl-bx-faq summary::after { content: \"\"; position: absolute; top: 50%; right: 10px; width: 16px; height: 2px; border-radius: 2px; background: currentColor; transform: translateY(-50%); }\n.kl-bx .kl-bx-faq summary::after { transform: translateY(-50%) rotate(90deg); transition: transform .2s var(--bx-out); }\n.kl-bx .kl-bx-faq details[open] summary::after { transform: translateY(-50%); }\n.kl-bx .kl-bx-faq details p { max-width: 62ch; padding: 0 14px 20px 12px; font-size: 16px; color: var(--bx-fg2); }\n.kl-bx .kl-bx-faq a { font-weight: 600; color: var(--bx-brown); }\n.kl-bx .kl-bx-proof { max-width: 1152px; margin: 0 auto; padding: 96px 64px 104px; }\n.kl-bx .kl-bx-proof__top { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 24px 40px; }\n.kl-bx .kl-bx-proof__hand { margin-bottom: 2px !important; font-size: 28px; }\n.kl-bx .kl-bx-score { display: flex; gap: 16px; }\n.kl-bx .kl-bx-score > div { min-width: 150px; padding: 10px 16px; border-block: 1px solid var(--bx-foil-rule); }\n.kl-bx .kl-bx-score b { display: block; font-size: 30px; font-weight: 600; line-height: 1.1; letter-spacing: -.01em; }\n.kl-bx .kl-bx-score span { display: block; margin-top: 2px; font-size: 14px; line-height: 1.35; color: var(--bx-fg2); }\n.kl-bx .kl-bx-revs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; margin-top: 36px; }\n.kl-bx .kl-bx-rv { display: flex; flex-direction: column; margin: 0; padding: 22px; border: 1px solid #dfcdbb; border-radius: 6px; background: #f7ebdf; }\n.kl-bx .kl-bx-rv__stars { font-size: 15px; letter-spacing: 3px; color: var(--bx-acc); }\n.kl-bx .kl-bx-rv blockquote { flex: 1; margin: 10px 0 16px; padding: 0; border: 0; font-size: 19px; font-weight: 500; line-height: 1.4; color: var(--bx-fg); }\n.kl-bx .kl-bx-rv figcaption { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 8px; padding-top: 12px; border-top: 1px solid #e9ded1; font-size: 14px; color: var(--bx-fg2); }\n.kl-bx .kl-bx-rv__ok { font-size: 13px; font-weight: 500; color: var(--bx-fg2); }\n.kl-bx .kl-bx-band--closing { border-block: 1px solid #a68258; background: radial-gradient(ellipse at 50% 0%, #682f25, #391719 72%); }\n.kl-bx .kl-bx-end { max-width: 760px; margin: 0 auto; padding: 104px 32px 112px; text-align: center; }\n.kl-bx .kl-bx-end::before { content: \"\"; display: block; width: 108px; height: 1px; margin: 0 auto 24px; background: linear-gradient(90deg, transparent, var(--bx-gold-hi), transparent); }\n.kl-bx .kl-bx-end__hand { font-size: 32px; }\n.kl-bx .kl-bx-end h2 { max-width: 20ch; margin: 10px auto 0 !important; font-size: clamp(32px, 4.2vw, 52px); line-height: 1.06; text-wrap: balance; }\n.kl-bx .kl-bx-end__prices { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); max-width: 400px; margin: 26px auto 22px; border-block: 1px solid #987557; font-size: 15px; color: var(--bx-fg2); }\n.kl-bx .kl-bx-end__prices span { padding: 10px 6px; }\n.kl-bx .kl-bx-end__prices span + span { border-left: 1px solid #987557; }\n.kl-bx .kl-bx-end__prices b { display: block; font-size: 20px; font-weight: 600; color: var(--bx-fg); font-variant-numeric: tabular-nums; }\n.kl-bx .kl-bx-cta--end { max-width: 400px; margin: 0 auto; }\n.kl-bx .kl-bx-fine { margin-top: 26px !important; font-size: 13px; color: var(--bx-fg2); }\n.kl-bx .kl-bx-sticky { position: fixed; left: 0; right: 0; bottom: 0; z-index: 1000; display: none; align-items: center; gap: 14px; padding: 10px 14px; background: rgba(255, 252, 248, .97); border-top: 1px solid #e4d8c7; transform: translateY(110%); transition: transform .4s var(--bx-out); }\n.kl-bx .kl-bx-sticky.is-on { transform: none; }\n.kl-bx .kl-bx-sticky__pr { display: block; font-size: 20px; font-weight: 600; line-height: 1.1; font-variant-numeric: tabular-nums; }\n.kl-bx .kl-bx-sticky small { display: block; font-size: 12.5px; color: var(--bx-fg2); }\n.kl-bx .kl-bx-sticky .kl-bx-cta { flex: 1; width: auto; min-height: 48px; margin: 0; padding: 12px 14px; font-size: 13px; }\n@media (max-width: 1024px) {\n.kl-bx .kl-bx-page { padding: 0 36px; }\n.kl-bx .kl-bx-inside, .kl-bx .kl-bx-duo, .kl-bx .kl-bx-proof { padding-left: 36px; padding-right: 36px; }\n.kl-bx .kl-bx-love__tx { padding: 56px 36px; }\n.kl-bx .kl-bx-love__tx h2 { max-width: 10.5em; }\n.kl-bx .kl-bx-love__tx p:not(.kl-bx-love__kick) { max-width: 24em; }\n.kl-bx .kl-bx-pieces { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 40px 32px; }\n.kl-bx .kl-bx-piece:nth-child(even) { margin-top: 40px; }\n.kl-bx .kl-bx-care { gap: 40px; padding: 80px 36px 88px; }\n.kl-bx .kl-bx-revs { grid-template-columns: 1fr; max-width: 620px; }\n}\n@media (max-width: 860px) {\n.kl-bx .kl-bx-spread { grid-template-columns: 1fr; padding: 0 0 56px; }\n.kl-bx .kl-bx-spread::before { display: none; }\n.kl-bx .kl-bx-page--left { position: static; padding: 0; }\n.kl-bx .kl-bx-print--stage { padding: 0; box-shadow: none; }\n.kl-bx .kl-bx-print--stage .kl-bx-corner { display: none; }\n.kl-bx .kl-bx-page--left > * { max-width: none; }\n.kl-bx .kl-bx-stage { aspect-ratio: auto; height: min(120vw, 52svh); }\n.kl-bx .kl-bx-stage video { object-position: center 54%; }\n.kl-bx .kl-bx-page--right { padding: 16px 20px 0; }\n.kl-bx .kl-bx-title { max-width: calc(100% - 44px); font-size: clamp(36px, 10.5vw, 44px); }\n.kl-bx .kl-bx-thumbs { gap: 6px; margin-top: 5px; padding: 3px 14px; }\n.kl-bx .kl-bx-scroll { padding-inline: 16px; }\n.kl-bx .kl-bx-love { align-items: flex-end; min-height: 0; }\n.kl-bx .kl-bx-love__img { inset: 0 0 auto; height: auto; aspect-ratio: 1; object-position: center top; }\n.kl-bx .kl-bx-love::after { background: linear-gradient(0deg, #1b110c 0%, #1b110c 34%, rgba(27, 17, 12, .78) 52%, rgba(27, 17, 12, .1) 72%, transparent 80%); }\n.kl-bx .kl-bx-love__tx { padding: 56vw 20px 52px; }\n.kl-bx .kl-bx-love__tx h2 { max-width: none; }\n.kl-bx .kl-bx-love__tx p:not(.kl-bx-love__kick) { font-size: 17px; }\n.kl-bx .kl-bx-inside, .kl-bx .kl-bx-duo, .kl-bx .kl-bx-proof { padding: 64px 20px 80px; }\n.kl-bx .kl-bx-score { width: 100%; }\n.kl-bx .kl-bx-score > div { flex: 1; min-width: 0; }\n.kl-bx .kl-bx-revs { margin-top: 28px; }\n.kl-bx .kl-bx-pieces { gap: 28px 16px; margin-top: 32px; }\n.kl-bx .kl-bx-piece:nth-child(even) { margin-top: 28px; }\n.kl-bx .kl-bx-piece figcaption { margin-top: 14px; }\n.kl-bx .kl-bx-piece h3 { font-size: 17px; }\n.kl-bx .kl-bx-piece p { font-size: 14px; }\n.kl-bx .kl-bx-dcard__tx { padding: 22px 20px 26px; }\n.kl-bx .kl-bx-dcard h3 { font-size: 26px; }\n.kl-bx .kl-bx-care { grid-template-columns: 1fr; gap: 32px; padding: 64px 20px 76px; }\n.kl-bx .kl-bx-care__pic img { aspect-ratio: 4 / 3; }\n.kl-bx .kl-bx-duo__grid { grid-template-columns: 1fr; gap: 24px; }\n.kl-bx .kl-bx-read { padding: 64px 20px 72px; }\n.kl-bx .kl-bx-care dl { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n.kl-bx .kl-bx-care dl div { padding: 12px; }\n.kl-bx .kl-bx-care dt { font-size: 17px; }\n.kl-bx .kl-bx-end { padding: 80px 20px 96px; }\n.kl-bx .kl-bx-sticky { display: flex; }\n}\n@media (max-width: 480px) {\n.kl-bx [data-slot=\"after_header\"]::before { padding: 13px 10px; font-size: 12px; letter-spacing: .1em; }\n.kl-bx .kl-bx-opts { gap: 12px; }\n.kl-bx .kl-bx-video-tools .kl-bx-sound { min-width: 44px; }\n.kl-bx .kl-bx-sound span { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }\n.kl-bx .kl-bx-opt__nm { font-size: 20px; }\n.kl-bx .kl-bx-grid-l { grid-template-columns: repeat(7, minmax(0, 1fr)); }\n.kl-bx .kl-bx-price { font-size: 38px; }\n.kl-bx .kl-bx-how li { padding-left: 40px; font-size: 17px; }\n}\n@media (prefers-reduced-motion: reduce) {\n.kl-bx .kl-bx-piece .kl-bx-print { transform: none !important; }\n.kl-bx .kl-bx-dcard:hover .kl-bx-dcard__img img, .kl-bx .kl-bx-cta:active, .kl-bx .kl-bx-letter:active:not(:disabled) { transform: none; }\n.kl-bx .kl-bx-print--opt, .kl-bx .kl-bx-opt[data-colar=\"liv\"] .kl-bx-print--opt, .kl-bx .kl-bx-print--opt .kl-bx-corner { transform: none !important; transition: opacity .2s ease-out; }\n.kl-bx .kl-bx-caption.is-writing { animation: kl-bx-fade .3s ease-out both; }\n.kl-bx .kl-bx-letters, .kl-bx .kl-bx-bar i, .kl-bx .kl-bx-sticky, .kl-bx .kl-bx-cta, .kl-bx .kl-bx-thumb { transition: none; }\n.kl-bx .kl-bx-cta[aria-busy=\"true\"] { animation: none; }\n.kl-bx .kl-bx-faq summary::after { transition: none; }\n}\n@keyframes kl-bx-fade { from { opacity: 0; } }";
    var HTML = "<div class=\"kl-box\">\n<div class=\"kl-bx-band kl-bx-light\">\n<section class=\"kl-bx-spread\">\n  <div class=\"kl-bx-page kl-bx-page--left\">\n    <figure class=\"kl-bx-stage-wrap\">\n      <div class=\"kl-bx-print kl-bx-print--stage\">\n        <div class=\"kl-bx-stage\">\n          <video class=\"js-bx-video\" src=\"__ASSETS__/box/teaser.mp4\" poster=\"__ASSETS__/box/arvore.jpg\" muted loop playsinline preload=\"metadata\" aria-label=\"Vídeo do Box de Natal Kailah\"></video>\n          <img class=\"js-bx-photo\" src=\"__ASSETS__/box/box-aberto.jpg\" alt=\"\" hidden>\n          <div class=\"kl-bx-pager\" role=\"group\" aria-label=\"Navegação da galeria\">\n            <button type=\"button\" class=\"kl-bx-nav kl-bx-nav--prev\" aria-label=\"Mídia anterior\"><svg width=\"21\" height=\"18\" viewBox=\"0 0 24 20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M20 10H4m6-6-6 6 6 6\"/></svg></button>\n            <span class=\"kl-bx-count\" aria-live=\"polite\" aria-atomic=\"true\"></span>\n            <button type=\"button\" class=\"kl-bx-nav kl-bx-nav--next\" aria-label=\"Próxima mídia\"><svg width=\"21\" height=\"18\" viewBox=\"0 0 24 20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 10h16m-6-6 6 6-6 6\"/></svg></button>\n          </div>\n          <div class=\"kl-bx-video-tools\">\n            <button type=\"button\" class=\"kl-bx-video-toggle js-bx-video-toggle\" aria-label=\"Reproduzir vídeo\">\n              <svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"currentColor\"><path class=\"js-bx-play-icon\" d=\"m8 5 12 7-12 7z\"/><path class=\"js-bx-pause-icon\" d=\"M7 5h3v14H7zm7 0h3v14h-3z\" hidden/></svg>\n            </button>\n            <button type=\"button\" class=\"kl-bx-sound js-bx-sound\" aria-pressed=\"false\">\n              <svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M11 5 6 9H3v6h3l5 4V5z\"/><path class=\"js-bx-wave\" d=\"M16 9a4 4 0 0 1 0 6\" opacity=\".25\"/></svg>\n              <span class=\"js-bx-sound-tx\">Ativar som</span>\n            </button>\n          </div>\n        </div>\n      </div>\n    </figure>\n    <div class=\"kl-bx-thumbs\" role=\"group\" aria-label=\"Fotos do box\">\n      <button type=\"button\" class=\"kl-bx-thumb\" data-video=\"1\" aria-current=\"true\" aria-label=\"Vídeo\"><img src=\"__ASSETS__/box/box-fechado.jpg\" alt=\"\"><span class=\"kl-bx-play\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M8 5v14l11-7z\" fill=\"currentColor\"/></svg></span></button>\n      <button type=\"button\" class=\"kl-bx-thumb\" data-img=\"__ASSETS__/box/IMG_3113.webp\" data-alt=\"Box aberto com a tampa e o laço bordô ao lado\" aria-label=\"Box aberto com a tampa e o laço bordô ao lado\"><img src=\"__ASSETS__/box/IMG_3113.webp\" alt=\"\" loading=\"lazy\"></button>\n      <button type=\"button\" class=\"kl-bx-thumb\" data-img=\"__ASSETS__/box/IMG_3114.webp\" data-alt=\"Box verde fechado com o laço de veludo bordô\" aria-label=\"Box verde fechado com o laço de veludo bordô\"><img src=\"__ASSETS__/box/IMG_3114.webp\" alt=\"\" loading=\"lazy\"></button>\n      <button type=\"button\" class=\"kl-bx-thumb\" data-img=\"__ASSETS__/box/IMG_3115.webp\" data-alt=\"Tampa e conteúdo do box vistos de cima\" aria-label=\"Tampa e conteúdo do box vistos de cima\"><img src=\"__ASSETS__/box/IMG_3115.webp\" alt=\"\" loading=\"lazy\"></button>\n      <button type=\"button\" class=\"kl-bx-thumb\" data-img=\"__ASSETS__/box/IMG_3116.webp\" data-alt=\"Detalhe do colar, da Polaroid e do porta-joias dentro do box\" aria-label=\"Detalhe do colar, da Polaroid e do porta-joias dentro do box\"><img src=\"__ASSETS__/box/IMG_3116.webp\" alt=\"\" loading=\"lazy\"></button>\n      <button type=\"button\" class=\"kl-bx-thumb\" data-img=\"__ASSETS__/box/box-aberto.jpg\" data-alt=\"Box aberto com o porta-joias, a Polaroid e o colar\" aria-label=\"Box aberto\"><img src=\"__ASSETS__/box/box-aberto.jpg\" alt=\"\" loading=\"lazy\"></button>\n      <button type=\"button\" class=\"kl-bx-thumb\" data-img=\"__ASSETS__/box/box-laco.jpg\" data-alt=\"Caixa do box com laço de veludo\" aria-label=\"Laço do box\"><img src=\"__ASSETS__/box/box-laco.jpg\" alt=\"\" loading=\"lazy\"></button>\n      <button type=\"button\" class=\"kl-bx-thumb\" data-img=\"__ASSETS__/box/porta-joias.jpg\" data-alt=\"Porta-joias redondo\" aria-label=\"Porta-joias\"><img src=\"__ASSETS__/box/porta-joias.jpg\" alt=\"\" loading=\"lazy\"></button>\n      <button type=\"button\" class=\"kl-bx-thumb\" data-img=\"__ASSETS__/box/arvore.jpg\" data-alt=\"Box de Natal fechado na frente da árvore\" aria-label=\"Box na árvore\"><img src=\"__ASSETS__/box/arvore.jpg\" alt=\"\" loading=\"lazy\"></button>\n      <button type=\"button\" class=\"kl-bx-thumb js-bx-thumb-colar\" data-img=\"__ASSETS__/box/zara.jpg\" data-alt=\"Colar Zara no colo\" aria-label=\"Colar no corpo\"><img src=\"__ASSETS__/box/zara.jpg\" alt=\"\" loading=\"lazy\"></button>\n    </div>\n    <div class=\"kl-bx-scroll\"><input type=\"range\" min=\"0\" max=\"100\" value=\"0\" aria-label=\"Rolar miniaturas da galeria\"></div>\n  </div>\n\n  <div class=\"kl-bx-page kl-bx-page--right\" id=\"kl-bx-compra\">\n    <p class=\"kl-bx-kicker\">Natal 2026 · edição limitada</p>\n    <h1 class=\"kl-bx-title\">Box de Natal Kailah</h1>\n    <p class=\"kl-bx-rating\"><span class=\"kl-bx-rating__stars\" aria-hidden=\"true\">★★★★★</span><span>5,0 no Colar Zara (48 avaliações) e no Colar Liv (7)</span></p>\n    <p class=\"kl-bx-lead\">A inicial de quem você ama em ouro 18k, uma foto de vocês revelada em Polaroid e um porta-joias com as iniciais dela.</p>\n\n    <div class=\"kl-bx-step\">\n      <h2 class=\"kl-bx-step__t\"><span class=\"kl-bx-step__n\" aria-hidden=\"true\">1</span>O colar</h2>\n      <div class=\"kl-bx-opts\">\n        <button type=\"button\" class=\"kl-bx-opt\" data-colar=\"zara\" aria-pressed=\"false\">\n          <span class=\"kl-bx-print kl-bx-print--opt\"><img src=\"__ASSETS__/box/zara.jpg\" alt=\"\"></span>\n          <span class=\"kl-bx-opt__nm\">Zara</span>\n          <span class=\"kl-bx-opt__ds\">letra alongada, soldada na lateral</span>\n          <span class=\"kl-bx-opt__pr js-bx-price\" data-colar=\"zara\"></span>\n        </button>\n        <button type=\"button\" class=\"kl-bx-opt\" data-colar=\"liv\" aria-pressed=\"false\">\n          <span class=\"kl-bx-print kl-bx-print--opt\"><img src=\"__ASSETS__/box/liv.jpg\" alt=\"\"></span>\n          <span class=\"kl-bx-opt__nm\">Liv</span>\n          <span class=\"kl-bx-opt__ds\">letra pequena e delicada</span>\n          <span class=\"kl-bx-opt__pr js-bx-price\" data-colar=\"liv\"></span>\n        </button>\n      </div>\n    </div>\n\n    <div class=\"kl-bx-step kl-bx-letters\" aria-hidden=\"true\"><div class=\"kl-bx-letters__in\">\n      <h2 class=\"kl-bx-step__t\" id=\"kl-bx-letters-t\"><span class=\"kl-bx-step__n\" aria-hidden=\"true\">2</span>A letra dela</h2>\n      <div class=\"kl-bx-grid-l js-bx-letters\" role=\"group\" aria-labelledby=\"kl-bx-letters-t\"></div>\n      <p class=\"kl-bx-hand kl-bx-caption js-bx-caption\" aria-live=\"polite\"></p>\n    </div></div>\n\n    <div class=\"kl-bx-step js-bx-extras-step\" hidden>\n      <h2 class=\"kl-bx-step__t\"><span class=\"kl-bx-step__n\" aria-hidden=\"true\">3</span>Para completar <small>opcional</small></h2>\n      <div class=\"kl-bx-extras\">\n        <label class=\"kl-bx-x\" data-url=\"/produtos/brinco-elara-banhado-a-ouro-18k-cravejado/\"><input type=\"checkbox\" disabled><img src=\"__ASSETS__/box/elara.webp\" alt=\"\"><span><span class=\"kl-bx-x__nm\">Brinco Elara</span><span class=\"kl-bx-x__ds\">brilho de pepita, faz conjunto</span></span><span class=\"kl-bx-x__pr\"></span></label>\n        <label class=\"kl-bx-x\" data-url=\"/produtos/duo-de-argolas-flora/\"><input type=\"checkbox\" disabled><img src=\"__ASSETS__/box/flora.webp\" alt=\"\"><span><span class=\"kl-bx-x__nm\">Duo de argolas Flora</span><span class=\"kl-bx-x__ds\">as argolinhas que vão com tudo</span></span><span class=\"kl-bx-x__pr\"></span></label>\n        <label class=\"kl-bx-x\" data-url=\"/produtos/pulseira-ivy1/\"><input type=\"checkbox\" disabled><img src=\"__ASSETS__/box/ivy.webp\" alt=\"\"><span><span class=\"kl-bx-x__nm\">Pulseira Ivy</span><span class=\"kl-bx-x__ds\">delicada, sozinha ou no mix</span></span><span class=\"kl-bx-x__pr\"></span></label>\n      </div>\n    </div>\n\n    <div class=\"kl-bx-total js-bx-total\">\n      <div class=\"kl-bx-sum\">\n        <p class=\"kl-bx-price js-bx-total-pr\"></p>\n        <p class=\"kl-bx-parc js-bx-parc\"></p>\n      </div>\n      <p class=\"kl-bx-items js-bx-items\"></p>\n      <div class=\"kl-bx-ship\"><span class=\"js-bx-ship-tx\"></span><div class=\"kl-bx-bar\"><i class=\"js-bx-bar\"></i></div><p class=\"kl-bx-make\">O Box leva <b>2 dias úteis</b> para ser produzido. Depois, segue o prazo de entrega do seu CEP.</p></div>\n      <p class=\"kl-bx-note\">Após a compra, envie pelo <b>WhatsApp</b> a foto da Polaroid, as iniciais do porta-joias e o número do pedido.</p>\n      <button type=\"button\" class=\"kl-bx-cta js-bx-cta\" aria-disabled=\"true\">Quero o meu Box</button>\n      <p class=\"kl-bx-msg js-bx-msg\" role=\"status\" aria-live=\"polite\"></p>\n      <ul class=\"kl-bx-facts\">\n        <li><b>2 dias úteis</b> de produção; você vê o prazo do seu CEP antes de pagar</li>\n        <li><b>Ouro 18k</b> com 10 milésimos, livre de níquel</li>\n        <li><b>1 ano</b> de garantia no colar</li>\n      </ul>\n    </div>\n  </div>\n</section>\n</div>\n\n<div class=\"kl-bx-band\">\n<section class=\"kl-bx-love\">\n  <picture><source media=\"(max-width: 860px)\" srcset=\"__ASSETS__/box/bg-love-m.webp\"><img class=\"kl-bx-love__img\" src=\"__ASSETS__/box/bg-love.webp\" alt=\"Box de Natal Kailah fechado com laço de veludo, ao lado da árvore iluminada\" loading=\"lazy\"></picture>\n  <div class=\"kl-bx-love__tx\">\n    <p class=\"kl-bx-love__kick\">Para quem você ama</p>\n    <h2>Tem presente que se esquece em janeiro. E tem presente que vira lembrança.</h2>\n    <p>A inicial de alguém especial, banhada a ouro 18k. Uma foto de um momento de vocês, revelada em Polaroid. Tudo dentro de um box feito para ser aberto devagar.</p>\n  </div>\n</section>\n</div>\n\n<div class=\"kl-bx-band kl-bx-light\">\n<section class=\"kl-bx-inside\">\n  <p class=\"kl-bx-eyebrow\">O que vem no seu box</p>\n  <h2 class=\"kl-bx-h2\">Quatro detalhes, um presente só</h2>\n  <div class=\"kl-bx-pieces\">\n    <figure class=\"kl-bx-piece\"><div class=\"kl-bx-print\"><img src=\"__ASSETS__/box/box-aberto.jpg\" alt=\"Box aberto com a Polaroid, o porta-joias e o colar\" loading=\"lazy\"></div><figcaption><span class=\"kl-bx-piece__n\">01</span><h3>Foto Polaroid</h3><p>Da sua escolha: você manda a foto pelo WhatsApp e a gente revela.</p></figcaption></figure>\n    <figure class=\"kl-bx-piece\"><div class=\"kl-bx-print\"><img src=\"__ASSETS__/box/letra-a.jpg\" alt=\"Colar com a letra A\" loading=\"lazy\"></div><figcaption><span class=\"kl-bx-piece__n\">02</span><h3>Colar Liv ou Zara</h3><p>Com a letra que você escolher, de A a Z.</p></figcaption></figure>\n    <figure class=\"kl-bx-piece\"><div class=\"kl-bx-print\"><img src=\"__ASSETS__/box/porta-joias.jpg\" alt=\"Porta-joias redondo\" loading=\"lazy\"></div><figcaption><span class=\"kl-bx-piece__n\">03</span><h3>Porta-joias</h3><p>Com as iniciais de quem vai receber, para guardar a peça com cuidado.</p></figcaption></figure>\n    <figure class=\"kl-bx-piece\"><div class=\"kl-bx-print\"><img src=\"__ASSETS__/box/IMG_3114.webp\" alt=\"Caixa verde com laço de veludo e o KA gravado\" loading=\"lazy\"></div><figcaption><span class=\"kl-bx-piece__n\">04</span><h3>O box</h3><p>Caixa verde com laço de veludo e o KA gravado.</p></figcaption></figure>\n  </div>\n</section>\n</div>\n\n<div class=\"kl-bx-band kl-bx-light kl-bx-cream\">\n<section class=\"kl-bx-duo\">\n  <p class=\"kl-bx-eyebrow\">Zara ou Liv</p>\n  <h2 class=\"kl-bx-h2\">Qual é a cara dela?</h2>\n  <p class=\"kl-bx-sub\">Os dois têm a inicial banhada a ouro 18k e design autoral de Jessica K Magno. A diferença está no estilo.</p>\n  <div class=\"kl-bx-duo__grid\">\n    <article class=\"kl-bx-dcard\">\n      <div class=\"kl-bx-dcard__img\"><img src=\"__ASSETS__/box/zara.jpg\" alt=\"Colar Zara com a letra A no colo\" loading=\"lazy\"></div>\n      <div class=\"kl-bx-dcard__tx\">\n        <h3>Colar Zara</h3>\n        <p class=\"kl-bx-dcard__style\">Mais marcante</p>\n        <p class=\"kl-bx-dcard__pr\"><span class=\"js-bx-price\" data-colar=\"zara\"></span> no box</p>\n        <ul><li>Letra alongada, soldada na lateral da corrente</li><li>40 cm com 5 cm de extensor embutido e 2 regulagens</li><li>O colar mais vendido da Kailah</li></ul>\n        <blockquote class=\"kl-bx-dcard__rev\"><span class=\"kl-bx-dcard__stars\" role=\"img\" aria-label=\"5 de 5 estrelas\">★★★★★</span>\"Eu amei o colar Zara! É lindo, delicado e o extensor é continuação do colar.\"<cite>Marilia A., compra verificada</cite></blockquote>\n        <button type=\"button\" class=\"kl-bx-btn2\" data-pick=\"zara\">Escolher Zara</button>\n      </div>\n    </article>\n    <article class=\"kl-bx-dcard\">\n      <div class=\"kl-bx-dcard__img\"><img src=\"__ASSETS__/box/liv.jpg\" alt=\"Colar Liv com a letra A no pescoço\" loading=\"lazy\"></div>\n      <div class=\"kl-bx-dcard__tx\">\n        <h3>Colar Liv</h3>\n        <p class=\"kl-bx-dcard__style\">Mais delicada</p>\n        <p class=\"kl-bx-dcard__pr\"><span class=\"js-bx-price\" data-colar=\"liv\"></span> no box</p>\n        <ul><li>Letra pequena e delicada, em corrente de elos</li><li>Desenho autoral, finalizado por ourives</li><li>Bonita sozinha e no mix</li></ul>\n        <blockquote class=\"kl-bx-dcard__rev\"><span class=\"kl-bx-dcard__stars\" role=\"img\" aria-label=\"5 de 5 estrelas\">★★★★★</span>\"O colar é lindo e super delicado.\"<cite>Ana Carolina M., compra verificada</cite></blockquote>\n        <button type=\"button\" class=\"kl-bx-btn2\" data-pick=\"liv\">Escolher Liv</button>\n      </div>\n    </article>\n  </div>\n</section>\n</div>\n\n<div class=\"kl-bx-band kl-bx-light\">\n  <section class=\"kl-bx-read\">\n    <h2 class=\"kl-bx-h2\">Como funciona</h2>\n    <ol class=\"kl-bx-how\">\n      <li><b>Escolha</b> o colar, Zara ou Liv, e a letra de quem vai receber.</li>\n      <li><b>Finalize</b> no Pix ou no cartão, vendo o prazo do seu CEP antes de pagar.</li>\n      <li><b>Mande pelo WhatsApp</b> a foto da Polaroid e as iniciais do porta-joias. A gente revela a foto e monta o seu box.</li>\n    </ol>\n  </section>\n</div>\n\n<div class=\"kl-bx-band\">\n  <section class=\"kl-bx-care\">\n    <div class=\"kl-bx-care__pic\"><img src=\"__ASSETS__/box/letra-a.jpg\" alt=\"Detalhe da letra A banhada a ouro 18k\" loading=\"lazy\"></div>\n    <div class=\"kl-bx-care__tx\">\n      <p class=\"kl-bx-eyebrow\">Feito para durar</p>\n      <h2 class=\"kl-bx-h2\">Uma joia para usar todo dia, por muito tempo</h2>\n      <dl>\n        <div><dt>Ouro 18k, 10 milésimos</dt><dd>é a espessura da camada de ouro aplicada sobre a peça</dd></div>\n        <div><dt>Solda quente</dt><dd>a letra é unida à corrente por um ourives, à mão</dd></div>\n        <div><dt>Verniz cataforético</dt><dd>uma película que previne o escurecimento e preserva o brilho</dd></div>\n        <div><dt>Livre de níquel</dt><dd>o metal que mais causa reação fica de fora, e a peça tem 1 ano de garantia</dd></div>\n      </dl>\n    </div>\n  </section>\n</div>\n\n<div class=\"kl-bx-band kl-bx-light\">\n  <section class=\"kl-bx-proof\">\n    <div class=\"kl-bx-proof__top\">\n      <div><p class=\"kl-bx-hand kl-bx-proof__hand\">quem já tem</p><h2 class=\"kl-bx-h2\">Não tira mais do pescoço</h2></div>\n      <div class=\"kl-bx-score\"><div><b>+7 mil</b><span>colares Zara vendidos</span></div><div><b>5,0 ★</b><span>nas avaliações do Zara e do Liv</span></div></div>\n    </div>\n    <div class=\"kl-bx-revs\">\n      <figure class=\"kl-bx-rv\"><span class=\"kl-bx-rv__stars\" role=\"img\" aria-label=\"5 de 5 estrelas\">★★★★★</span><blockquote>\"Uma joia belíssima. Minha esposa amou demais.\"</blockquote><figcaption><span>Jean Pierre F. · Colar Zara</span><span class=\"kl-bx-rv__ok\">compra verificada</span></figcaption></figure>\n      <figure class=\"kl-bx-rv\"><span class=\"kl-bx-rv__stars\" role=\"img\" aria-label=\"5 de 5 estrelas\">★★★★★</span><blockquote>\"Amei, ótima qualidade, não escurece, design perfeito.\"</blockquote><figcaption><span>Mônica S. · Colar Zara</span><span class=\"kl-bx-rv__ok\">compra verificada</span></figcaption></figure>\n      <figure class=\"kl-bx-rv\"><span class=\"kl-bx-rv__stars\" role=\"img\" aria-label=\"5 de 5 estrelas\">★★★★★</span><blockquote>\"Perfeito, vale cada centavo.\"</blockquote><figcaption><span>Anita B. · Colar Liv</span><span class=\"kl-bx-rv__ok\">compra verificada</span></figcaption></figure>\n    </div>\n  </section>\n</div>\n\n<div class=\"kl-bx-band kl-bx-light kl-bx-cream\">\n  <section class=\"kl-bx-read\">\n    <h2 class=\"kl-bx-h2\">Antes de presentear</h2>\n    <div class=\"kl-bx-faq\">\n      <details><summary>Quanto tempo leva para chegar?</summary><p>O Box leva 2 dias úteis para ser produzido. Depois, vale o prazo de entrega do seu CEP, que você vê antes de pagar.</p></details>\n      <details><summary>Como eu mando a foto e as iniciais?</summary><p>Depois de finalizar o pedido, mande pelo WhatsApp a foto que você quer na Polaroid e as iniciais do porta-joias, com o número do pedido. A gente revela a foto e monta o seu box.</p></details>\n      <details><summary>Posso escolher qualquer letra?</summary><p>Qualquer letra de A a Z que estiver disponível. Você escolhe a letra logo depois de escolher o colar.</p></details>\n      <details><summary>Vai embalado para presente?</summary><p>O box já é o presente: a caixa com laço de veludo, o porta-joias, a Polaroid e o colar com a letra escolhida.</p></details>\n      <details><summary>O colar escurece com o tempo?</summary><p>O banho de 10 milésimos de ouro 18k recebe uma camada de verniz cataforético, que previne o escurecimento e mantém o brilho. Seguindo os cuidados de uso, o brilho dura muito mais. Se o banho perder a cor, a garantia de 1 ano cobre o reparo ou a troca.</p></details>\n      <details><summary>Tenho alergia a semijoia. Posso usar?</summary><p>Pode. Os colares são livres de níquel, o metal que mais causa reação.</p></details>\n      <details><summary>Dá para trocar?</summary><p>O colar pode ser trocado, conforme a política de trocas da Kailah. O box, a Polaroid e o porta-joias são personalizados e por isso não têm troca.</p></details>\n      <details><summary>O frete é grátis?</summary><p>Sim, em compras a partir de R$ 250. Você vê o valor e o prazo para o seu CEP antes de pagar.</p></details>\n    </div>\n  </section>\n</div>\n\n<div class=\"kl-bx-band kl-bx-band--closing\">\n<section class=\"kl-bx-end\">\n  <p class=\"kl-bx-hand kl-bx-end__hand\">para guardar junto com a foto</p>\n  <h2>Um presente que ela vai abrir devagar e usar todos os dias</h2>\n  <div class=\"kl-bx-end__prices\"><span>Box com Zara <b class=\"js-bx-price\" data-colar=\"zara\"></b></span><span>Box com Liv <b class=\"js-bx-price\" data-colar=\"liv\"></b></span></div>\n  <button type=\"button\" class=\"kl-bx-cta kl-bx-cta--end js-bx-goto\">Montar o meu Box</button>\n  <p class=\"kl-bx-fine\">Imagens do box meramente ilustrativas. O colar enviado é o modelo e a letra escolhidos no pedido.</p>\n</section>\n</div>\n\n<div class=\"kl-bx-sticky kl-bx-light js-bx-sticky\" aria-hidden=\"true\">\n  <div><span class=\"kl-bx-sticky__pr js-bx-sticky-pr\"></span><small class=\"js-bx-sticky-tx\">Box de Natal · escolha o colar</small></div>\n  <button type=\"button\" class=\"kl-bx-cta js-bx-goto\" tabindex=\"-1\">Quero o meu Box</button>\n</div>\n</div>\n";

    var BOX_PRODUCT = 385569694;
    // Native Nuvemshop kits (Box + colar). Price, installments and letter stock come from the kit pages.
    var KITS = {
        zara: { url: '/produtos/box-zara-1cc21/', colar: 226136895, name: 'Colar Zara', short: 'Zara', photo: 'zara.jpg' },
        liv: { url: '/produtos/box-liv-n5116/', colar: 346640751, name: 'Colar Liv', short: 'Liv', photo: 'liv.jpg' }
    };
    var FREE_SHIPPING = 250;
    var WHATSAPP = 'https://wa.me/5515936182043';

    var root = document.documentElement;
    var state = { colar: null, letter: null, kits: {}, extras: [], busy: false };

    function reveal() { root.classList.remove('kl-loading'); }
    function $(sel, ctx) { return (ctx || document).querySelector(sel); }
    function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
    function brl(n) {
        var parts = n.toFixed(2).split('.');
        return 'R$ ' + parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ',' + parts[1];
    }
    function smooth() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'; }

    function productId() {
        try {
            if (window.LS && LS.product && LS.product.id) { return Number(LS.product.id); }
        } catch (e) {}
        var sp = document.querySelector('#single-product[data-variants]');
        var m = sp && sp.getAttribute('data-variants').match(/"product_id":(\d+)/);
        return m ? Number(m[1]) : null;
    }

    /* ---------- reading product and kit pages ---------- */

    function fetchPage(url) {
        return fetch(url, { credentials: 'same-origin' }).then(function (r) {
            if (!r.ok) { throw new Error(url + ' HTTP ' + r.status); }
            return r.text();
        });
    }
    function pageVariants(text, url) {
        var m = text.match(/id="single-product"[^>]*data-variants="([^"]*)"/);
        if (!m) { throw new Error(url + ': data-variants not found'); }
        var t = document.createElement('textarea');
        t.innerHTML = m[1];
        return JSON.parse(t.value);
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
    function parseKit(text, url) {
        var id = text.match(/LS\.kit_id = (\d+)/);
        if (!id) { throw new Error(url + ': LS.kit_id not found'); }
        var re = /product_id: (\d+),\s*kit_component_id: (\d+),[\s\S]*?quantity: (\d+),\s*default_variant_id: (\d+),[\s\S]*?default_available: (true|false),\s*variants: (\[[^\n]*\])/g;
        var comps = [], m;
        while ((m = re.exec(text))) {
            comps.push({
                productId: Number(m[1]),
                kcId: Number(m[2]),
                qty: Number(m[3]),
                defaultVariant: Number(m[4]),
                available: m[5] === 'true',
                variants: JSON.parse(m[6])
            });
        }
        if (!comps.length) { throw new Error(url + ': LS.kit_components not found'); }
        var v = pageVariants(text, url)[0];
        return { id: Number(id[1]), price: v.price_number, available: !!v.available, parcels: interestFree(v), comps: comps };
    }

    function colarComp(key) {
        var kit = state.kits[key];
        if (!kit) { return null; }
        return kit.comps.filter(function (c) { return c.productId === KITS[key].colar; })[0] || null;
    }
    function othersAvailable(key) {
        return state.kits[key].comps.every(function (c) {
            if (c.productId === KITS[key].colar) { return true; }
            return c.available || c.variants.some(function (v) { return v.available; });
        });
    }
    function letterVariant(key, letter) {
        var comp = colarComp(key);
        return comp && comp.variants.filter(function (v) { return v.option0 === letter; })[0];
    }
    function kitSelections(key, letter) {
        return state.kits[key].comps.map(function (c) {
            var variant = c.productId === KITS[key].colar
                ? letterVariant(key, letter).variant_id
                : (c.defaultVariant || (c.variants[0] && c.variants[0].variant_id));
            return { kit_component_id: c.kcId, variant_id: variant, quantity: c.qty };
        });
    }

    /* ---------- page state ---------- */

    function total() {
        var t = state.colar && state.kits[state.colar] ? state.kits[state.colar].price : 0;
        state.extras.forEach(function (x) { if (x.input.checked) { t += x.price; } });
        return Math.round(t * 100) / 100;
    }
    function lowestKit() {
        var prices = Object.keys(state.kits).map(function (k) { return state.kits[k].price; });
        return prices.length ? Math.min.apply(null, prices) : null;
    }

    function update() {
        var t = total();
        var kit = state.colar && state.kits[state.colar];
        var parcels = kit ? kit.parcels : 0;
        var low = lowestKit();
        // The "from" label sits on its own small line so the price stays on one line on phones.
        $('.js-bx-total-pr').innerHTML = kit ? brl(t) : (low ? '<small>a partir de</small>' + brl(low) : '');
        $('.js-bx-parc').textContent = kit && parcels > 1 ? 'ou ' + parcels + 'x de ' + brl(t / parcels) + ' sem juros' : '';
        $('.js-bx-sticky-pr').textContent = kit ? brl(t) : (low ? 'a partir de ' + brl(low) : '');

        var extras = state.extras.filter(function (x) { return x.input.checked; }).map(function (x) { return x.name; });
        var colarTx = state.colar ? KITS[state.colar].name + (state.letter ? ' com a letra ' + state.letter : ' com a inicial') : 'colar com a inicial';
        $('.js-bx-items').innerHTML = 'No seu box: <b>' + colarTx + ', foto Polaroid, porta-joias e a caixa</b>' + (extras.length ? ' + ' + extras.join(', ') : '');
        writeCaption(state.colar && state.letter ? KITS[state.colar].short + ', letra ' + state.letter + ', para ela' : '');

        var missing = FREE_SHIPPING - t;
        var shipTx = $('.js-bx-ship-tx'), bar = $('.js-bx-bar');
        if (!kit) { shipTx.textContent = 'Frete grátis a partir de ' + brl(FREE_SHIPPING); bar.style.width = '0%'; }
        else if (missing > 0) { shipTx.innerHTML = 'Faltam <b>' + brl(missing) + '</b> para o frete grátis'; bar.style.width = Math.min(100, t / FREE_SHIPPING * 100) + '%'; }
        else { shipTx.innerHTML = '<b>Frete grátis</b> neste pedido'; bar.style.width = '100%'; }

        $('.js-bx-sticky-tx').textContent = !state.colar ? 'Box de Natal · escolha o colar'
            : (!state.letter ? KITS[state.colar].name + ' · escolha a letra' : KITS[state.colar].name + ' · letra ' + state.letter);
        var ready = !!(kit && state.letter);
        $('.js-bx-cta').setAttribute('aria-disabled', ready ? 'false' : 'true');
        if (ready && !state.busy) { setMsg(''); }
    }

    // The caption under the letters is written by hand each time the choice changes.
    function writeCaption(text) {
        var el = $('.js-bx-caption');
        if (el.textContent === text) { return; }
        el.textContent = text;
        el.classList.remove('is-writing');
        if (text) {
            void el.offsetWidth;
            el.classList.add('is-writing');
        }
    }

    function setMsg(text, isHtml) {
        var el = $('.js-bx-msg');
        if (isHtml) { el.innerHTML = text; } else { el.textContent = text; }
    }

    function renderLetters() {
        var grid = $('.js-bx-letters');
        grid.innerHTML = '';
        var comp = colarComp(state.colar);
        if (!comp) { return; }
        var boxOk = othersAvailable(state.colar);
        comp.variants.forEach(function (v) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'kl-bx-letter';
            b.textContent = v.option0;
            b.setAttribute('data-letter', v.option0);
            b.setAttribute('aria-pressed', v.option0 === state.letter ? 'true' : 'false');
            if (!v.available || !boxOk) {
                b.disabled = true;
                b.setAttribute('aria-label', v.option0 + ', esgotada');
            }
            grid.appendChild(b);
        });
    }

    function pickColar(key, scroll) {
        if (!state.kits[key]) { return; }
        state.colar = key;
        $$('.kl-bx-opt').forEach(function (o) { o.setAttribute('aria-pressed', o.getAttribute('data-colar') === key ? 'true' : 'false'); });
        var v = state.letter && letterVariant(key, state.letter);
        if (!v || !v.available) { state.letter = null; }
        renderLetters();
        var box = $('.kl-bx-letters');
        box.classList.add('is-open');
        box.setAttribute('aria-hidden', 'false');
        $('.js-bx-extras-step').hidden = false;
        var thumb = $('.js-bx-thumb-colar');
        thumb.setAttribute('data-img', ASSETS + '/box/' + KITS[key].photo);
        thumb.setAttribute('data-alt', KITS[key].name + ' no colo');
        $('img', thumb).src = ASSETS + '/box/' + KITS[key].photo;
        if (thumb.getAttribute('aria-current') === 'true') { thumb.click(); }
        if (scroll) { $('#kl-bx-compra').scrollIntoView({ behavior: smooth(), block: 'start' }); }
        update();
    }

    function pickLetter(letter) {
        state.letter = letter;
        $$('.kl-bx-letter').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-letter') === letter ? 'true' : 'false'); });
        update();
    }

    /* ---------- cart ---------- */

    // Uses the platform's own AJAX add-to-cart with a hidden form, the same call the theme makes.
    function addToCart(fields) {
        return new Promise(function (resolve, reject) {
            var f = document.createElement('form');
            f.method = 'post';
            f.action = '/comprar/';
            f.className = 'js-product-form';
            f.style.display = 'none';
            Object.keys(fields).forEach(function (name) {
                var i = document.createElement('input');
                i.type = 'hidden';
                i.name = name;
                i.value = fields[name];
                if (name === 'kit_selections') { i.className = 'js-kit-selections'; }
                f.appendChild(i);
            });
            var s = document.createElement('input');
            s.type = 'submit';
            s.className = 'js-addtocart';
            f.appendChild(s);
            document.body.appendChild(f);
            var done = false;
            function finish(ok, err) {
                if (done) { return; }
                done = true;
                clearTimeout(timer);
                f.remove();
                if (ok) { resolve(); } else { reject(err); }
            }
            var timer = setTimeout(function () { finish(false, new Error('add to cart timed out')); }, 20000);
            LS.addToCartEnhanced(jQueryNuvem(f), 'ok', 'adding', 'nostock', false,
                function () { finish(true); },
                function () { finish(false, new Error('add to cart refused for ' + JSON.stringify(fields))); });
        });
    }

    function buy() {
        if (state.busy) { return; }
        if (!state.colar) {
            setMsg('Escolha o colar no passo 1.');
            $('.kl-bx-opts').scrollIntoView({ behavior: smooth(), block: 'center' });
            return;
        }
        if (!state.letter) {
            setMsg('Agora escolha a letra no passo 2.');
            $('.js-bx-letters').scrollIntoView({ behavior: smooth(), block: 'center' });
            return;
        }
        var cta = $('.js-bx-cta');
        var label = cta.textContent;
        state.busy = true;
        cta.setAttribute('aria-busy', 'true');
        cta.textContent = 'Montando o seu box…';
        setMsg('');
        var kit = state.kits[state.colar];
        var failed = [];
        addToCart({ add_to_cart: kit.id, kit_selections: JSON.stringify(kitSelections(state.colar, state.letter)), quantity: 1 })
            .then(function () {
                return state.extras.filter(function (x) { return x.input.checked; }).reduce(function (chain, x) {
                    return chain.then(function () {
                        return addToCart({ add_to_cart: x.productId, quantity: 1 }).catch(function (err) {
                            failed.push(x.name);
                            if (window.console) { console.error('[kailah-box]', err); }
                        });
                    });
                }, Promise.resolve());
            })
            .then(function () {
                if (!failed.length) { location.href = '/comprar/'; return; }
                state.busy = false;
                cta.removeAttribute('aria-busy');
                cta.textContent = label;
                setMsg('O box foi para o carrinho, mas não deu para incluir: ' + failed.join(', ') + '. <a href="/comprar/">Ver carrinho</a>', true);
            })
            .catch(function (err) {
                if (window.console) { console.error('[kailah-box]', err); }
                state.busy = false;
                cta.removeAttribute('aria-busy');
                cta.textContent = label;
                setMsg('Não deu para colocar o box no carrinho. Tente de novo ou <a href="' + WHATSAPP + '" target="_blank" rel="noopener">fale com a gente no WhatsApp</a>.', true);
            });
    }

    /* ---------- data loading ---------- */

    function loadKits() {
        var keys = Object.keys(KITS);
        return Promise.all(keys.map(function (key) {
            return fetchPage(KITS[key].url).then(function (text) {
                state.kits[key] = parseKit(text, KITS[key].url);
            }).catch(function (err) {
                if (window.console) { console.error('[kailah-box]', err); }
            });
        })).then(function () {
            keys.forEach(function (key) {
                var kit = state.kits[key];
                var comp = kit && colarComp(key);
                var ok = !!(kit && kit.available && comp && othersAvailable(key) && comp.variants.some(function (v) { return v.available; }));
                $$('.js-bx-price[data-colar="' + key + '"]').forEach(function (el) { el.textContent = kit ? brl(kit.price) : ''; });
                $$('.kl-bx-opt[data-colar="' + key + '"], [data-pick="' + key + '"]').forEach(function (el) { el.disabled = !ok; });
                if (kit && !ok) {
                    $$('.js-bx-price[data-colar="' + key + '"]').forEach(function (el) { el.textContent = 'esgotado'; });
                }
            });
            if (!keys.some(function (k) { return state.kits[k]; })) {
                setMsg('Não conseguimos carregar as opções do box agora. Recarregue a página ou <a href="' + WHATSAPP + '" target="_blank" rel="noopener">fale com a gente no WhatsApp</a>.', true);
            }
            update();
        });
    }

    function loadExtras() {
        $$('.kl-bx-x').forEach(function (row) {
            var url = row.getAttribute('data-url');
            var x = { input: $('input', row), name: $('.kl-bx-x__nm', row).textContent, productId: null, price: 0 };
            fetchPage(url).then(function (text) {
                var v = pageVariants(text, url)[0];
                x.productId = v.product_id;
                x.price = v.price_number;
                $('.kl-bx-x__pr', row).textContent = v.available ? '+ ' + brl(v.price_number) : 'esgotado';
                if (v.available) {
                    x.input.disabled = false;
                    state.extras.push(x);
                } else {
                    row.classList.add('is-out');
                }
            }).catch(function (err) {
                row.hidden = true;
                if (window.console) { console.error('[kailah-box]', err); }
            });
            x.input.addEventListener('change', update);
        });
    }

    /* ---------- gallery, sticky bar ---------- */

    function wireGallery() {
        var video = $('.js-bx-video'), photo = $('.js-bx-photo'), sound = $('.js-bx-sound');
        var stage = $('.kl-bx-stage');
        var videoTools = $('.kl-bx-video-tools', stage);
        var videoToggle = $('.js-bx-video-toggle', videoTools);
        var strip = $('.kl-bx-thumbs');
        var thumbs = $$('.kl-bx-thumb', strip);
        var current = 0;
        var count = $('.kl-bx-count');
        var rail = $('.kl-bx-scroll');
        var slider = $('input', rail);
        var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
        var wantsVideo = !motion.matches;
        var videoInView = !('IntersectionObserver' in window);
        var photoDirection = 1;
        var photoTransition;
        function syncVideo() {
            if (!wantsVideo || !videoInView || video.hidden || document.hidden) {
                video.pause();
                return;
            }
            if (video.paused) {
                var play = video.play();
                if (play && play.catch) { play.catch(function () {}); }
            }
        }
        function updateVideoToggle() {
            videoToggle.setAttribute('aria-label', video.paused ? 'Reproduzir vídeo' : 'Pausar vídeo');
            $('.js-bx-play-icon', videoToggle).toggleAttribute('hidden', !video.paused);
            $('.js-bx-pause-icon', videoToggle).toggleAttribute('hidden', video.paused);
        }
        video.addEventListener('play', updateVideoToggle);
        video.addEventListener('pause', updateVideoToggle);
        videoToggle.addEventListener('click', function () {
            wantsVideo = video.paused;
            syncVideo();
        });
        document.addEventListener('visibilitychange', syncVideo);
        if (!videoInView) {
            new IntersectionObserver(function (entries) {
                videoInView = entries[0].intersectionRatio >= .25;
                syncVideo();
            }, { threshold: .25 }).observe(stage);
        }
        syncVideo();
        photo.addEventListener('load', function () {
            if (photo.hidden || motion.matches || !photo.animate) { return; }
            photoTransition = photo.animate([
                { opacity: .74, transform: 'translateX(' + (photoDirection * 8) + 'px)' },
                { opacity: 1, transform: 'none' }
            ], { duration: 280, easing: 'cubic-bezier(.16, 1, .3, 1)' });
        });
        if (motion.addEventListener) {
            motion.addEventListener('change', function () {
                if (motion.matches) {
                    wantsVideo = false;
                    syncVideo();
                    if (photoTransition) { photoTransition.cancel(); }
                }
            });
        }
        function updateCount() {
            count.textContent = String(current + 1).padStart(2, '0') + ' / ' + thumbs.length;
        }
        function syncScroll() {
            var limit = strip.scrollWidth - strip.clientWidth;
            rail.hidden = limit <= 0;
            slider.value = limit > 0 ? Math.round(100 * strip.scrollLeft / limit) : 0;
            slider.style.setProperty('--bx-scroll-size', (100 * strip.clientWidth / strip.scrollWidth) + '%');
        }
        slider.addEventListener('input', function () {
            strip.scrollLeft = (strip.scrollWidth - strip.clientWidth) * slider.value / 100;
        });
        strip.addEventListener('scroll', syncScroll, { passive: true });
        window.addEventListener('resize', syncScroll);
        syncScroll();
        updateCount();
        function show(index) {
            var direction = index - current;
            current = (index + thumbs.length) % thumbs.length;
            updateCount();
            var thumb = thumbs[current];
            thumbs.forEach(function (t) { t.setAttribute('aria-current', String(t === thumb)); });
            var isVideo = thumb.hasAttribute('data-video');
            video.hidden = videoTools.hidden = !isVideo;
            photo.hidden = isVideo;
            syncVideo();
            if (isVideo) {
                if (photoTransition) { photoTransition.cancel(); }
            } else {
                var nextPhoto = thumb.getAttribute('data-img');
                if (photo.getAttribute('src') !== nextPhoto || direction) {
                    if (photoTransition) { photoTransition.cancel(); }
                    photoDirection = direction < 0 ? -1 : 1;
                    photo.src = nextPhoto;
                }
                photo.alt = thumb.getAttribute('data-alt');
            }
            var offset = thumb.getBoundingClientRect().left - strip.getBoundingClientRect().left;
            strip.scrollBy({ left: offset - (strip.clientWidth - thumb.offsetWidth) / 2, behavior: smooth() });
        }
        thumbs.forEach(function (thumb, index) {
            thumb.addEventListener('click', function () { show(index); });
        });
        $('.kl-bx-nav--prev').addEventListener('click', function () { show(current - 1); });
        $('.kl-bx-nav--next').addEventListener('click', function () { show(current + 1); });
        var start = null;
        stage.addEventListener('touchstart', function (event) {
            start = event.touches.length === 1 && !event.target.closest('button') ? event.touches[0] : null;
        }, { passive: true });
        stage.addEventListener('touchcancel', function () { start = null; });
        stage.addEventListener('touchend', function (event) {
            if (!start) { return; }
            var dx = event.changedTouches[0].clientX - start.clientX;
            var dy = event.changedTouches[0].clientY - start.clientY;
            start = null;
            if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.5) { show(current + (dx < 0 ? 1 : -1)); }
        }, { passive: true });
        sound.addEventListener('click', function () {
            video.muted = !video.muted;
            sound.setAttribute('aria-pressed', video.muted ? 'false' : 'true');
            $('.js-bx-sound-tx').textContent = video.muted ? 'Ativar som' : 'Tirar som';
            $('.js-bx-wave').setAttribute('opacity', video.muted ? '.25' : '1');
        });
    }

    function wireSticky() {
        var bar = $('.js-bx-sticky');
        if (!('IntersectionObserver' in window)) { return; }
        new IntersectionObserver(function (entries) {
            var e = entries[0];
            var on = !e.isIntersecting && e.boundingClientRect.top < 0;
            bar.classList.toggle('is-on', on);
            bar.setAttribute('aria-hidden', on ? 'false' : 'true');
            $('button', bar).tabIndex = on ? 0 : -1;
        }, { threshold: 0 }).observe($('.js-bx-total'));
    }

    function mountPrints() {
        $$('.kl-box .kl-bx-print').forEach(function (p) {
            p.insertAdjacentHTML('beforeend', '<i class="kl-bx-corner kl-bx-corner--tl"></i><i class="kl-bx-corner kl-bx-corner--tr"></i><i class="kl-bx-corner kl-bx-corner--br"></i><i class="kl-bx-corner kl-bx-corner--bl"></i>');
        });
    }

    function wireSectionEntrances() {
        if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { return; }
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) { return; }
                var target = entry.target;
                target.classList.replace('kl-bx-reveal-pending', 'kl-bx-entered');
                observer.unobserve(target);
            });
        }, { rootMargin: '0px 0px -56px 0px' });
        $$('.kl-box .kl-bx-title, .kl-box .kl-bx-band > section:not(.kl-bx-spread), .kl-box .kl-bx-pieces, .kl-box .kl-bx-duo__grid').forEach(function (target) {
            target.classList.add('kl-bx-reveal-pending');
            observer.observe(target);
        });
    }

    function addStyles() {
        var style = document.createElement('style');
        style.id = 'kl-box-css';
        style.textContent = CSS;
        document.head.appendChild(style);
        var font = document.createElement('link');
        font.rel = 'stylesheet';
        font.href = 'https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700&family=Caveat:wght@500;600&display=swap';
        document.head.appendChild(font);
    }

    function build() {
        var sp = document.getElementById('single-product');
        if (!sp || !window.LS || !window.jQueryNuvem) { reveal(); return; }
        addStyles();
        var wrap = document.createElement('div');
        wrap.innerHTML = HTML.replace(/__ASSETS__/g, ASSETS);
        sp.parentNode.insertBefore(wrap.firstElementChild, sp);
        root.classList.add('kl-bx');

        $$('.kl-bx-opt').forEach(function (o) { o.addEventListener('click', function () { pickColar(o.getAttribute('data-colar'), false); }); });
        $$('[data-pick]').forEach(function (b) { b.addEventListener('click', function () { pickColar(b.getAttribute('data-pick'), true); }); });
        $('.js-bx-letters').addEventListener('click', function (e) {
            var b = e.target.closest && e.target.closest('.kl-bx-letter');
            if (b && !b.disabled) { pickLetter(b.getAttribute('data-letter')); }
        });
        $('.js-bx-cta').addEventListener('click', buy);
        $$('.js-bx-goto').forEach(function (b) {
            b.addEventListener('click', function () { $('#kl-bx-compra').scrollIntoView({ behavior: smooth(), block: 'start' }); });
        });
        mountPrints();
        wireSectionEntrances();
        wireGallery();
        wireSticky();
        update();
        reveal();
        loadKits();
        loadExtras();
    }

    function start() {
        if (root.classList.contains('kl-bx') || productId() !== BOX_PRODUCT) { reveal(); return; }
        try {
            build();
        } catch (err) {
            root.classList.remove('kl-bx');
            var page = document.querySelector('.kl-box');
            if (page) { page.remove(); }
            reveal();
            if (window.console) { console.error('[kailah-box]', err); }
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }
})();
