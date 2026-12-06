(function () {
    'use strict';

    var ASSETS = "https://cdn.jsdelivr.net/gh/fioeditor/kailah@1/assets";
    var CSS = ".kl-bx {\n--bx-brown: #632f22;\n--bx-deep: #4a2219;\n--bx-ink: #2a1a14;\n--bx-cream: #f6efe8;\n--bx-paper: #fbf8f4;\n--bx-sand: #efe6d8;\n--bx-line: #e6ddd4;\n--bx-gold: #b8925a;\n--bx-gold-2: #e3c9a8;\n--bx-mute: #6f6058;\n--bx-wa: #1f7a4d;\n--bx-serif: \"Lora\", Georgia, \"Times New Roman\", serif;\n--bx-r: 18px;\n--bx-sh: 0 18px 48px rgba(42, 26, 20, .12);\n}\n.kl-bx #single-product, .kl-bx #related-products { display: none !important; }\n.kl-bx .kl-box { color: var(--bx-ink); background: var(--bx-paper); font-size: 16px; line-height: 1.55; }\n.kl-bx .kl-box *, .kl-bx .kl-box *::before, .kl-bx .kl-box *::after { box-sizing: border-box; }\n.kl-bx .kl-box img, .kl-bx .kl-box video { display: block; max-width: 100%; }\n.kl-bx .kl-box h1, .kl-bx .kl-box h2, .kl-bx .kl-box h3 { margin: 0; font-family: var(--bx-serif); font-weight: 500; line-height: 1.15; letter-spacing: 0; text-transform: none; color: inherit; }\n.kl-bx .kl-box h2 { font-size: clamp(28px, 4vw, 40px); }\n.kl-bx .kl-box p { margin: 0; }\n.kl-bx .kl-box a { color: inherit; }\n.kl-bx .kl-box button { font-family: inherit; }\n.kl-bx .kl-box [hidden] { display: none !important; }\n.kl-bx .kl-box :focus-visible { outline: 2px solid var(--bx-brown); outline-offset: 3px; }\n.kl-bx .kl-bx-wrap { max-width: 1180px; margin: 0 auto; padding: 0 20px; }\n.kl-bx .kl-bx-eyebrow { font-size: 12px; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; color: var(--bx-brown); }\n.kl-bx .kl-bx-pad { padding: 80px 0; }\n.kl-bx .kl-bx-head { max-width: 680px; margin-bottom: 36px; }\n.kl-bx .kl-bx-head h2 { margin-top: 8px; }\n.kl-bx .kl-bx-head > p:last-child:not(.kl-bx-eyebrow) { margin-top: 12px; font-size: 17px; color: var(--bx-mute); }\n.kl-bx .kl-bx-hero { padding: 24px 0 64px; }\n.kl-bx .kl-bx-grid { display: grid; grid-template-columns: 1.05fr .95fr; gap: 44px; align-items: start; }\n.kl-bx .kl-bx-gal { position: sticky; top: 96px; }\n.kl-bx .kl-bx-stage { position: relative; aspect-ratio: 4 / 5; border-radius: var(--bx-r); overflow: hidden; background: #1d120d; box-shadow: var(--bx-sh); }\n.kl-bx .kl-bx-stage video, .kl-bx .kl-bx-stage img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }\n.kl-bx .kl-bx-stage [hidden] { display: none; }\n.kl-bx .kl-bx-sound { position: absolute; right: 14px; bottom: 14px; display: flex; gap: 7px; align-items: center; padding: 9px 14px; border: 0; border-radius: 999px; background: rgba(246, 239, 232, .92); color: var(--bx-ink); font-size: 12px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; cursor: pointer; }\n.kl-bx .kl-bx-sound[hidden] { display: none; }\n.kl-bx .kl-bx-thumbs { display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px; margin-top: 10px; }\n.kl-bx .kl-bx-thumb { position: relative; aspect-ratio: 1; padding: 0; border: 2px solid transparent; border-radius: 12px; overflow: hidden; background: var(--bx-sand); cursor: pointer; }\n.kl-bx .kl-bx-thumb img { width: 100%; height: 100%; object-fit: cover; }\n.kl-bx .kl-bx-thumb[aria-current=\"true\"] { border-color: var(--bx-brown); }\n.kl-bx .kl-bx-play { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; background: rgba(42, 26, 20, .35); }\n.kl-bx .kl-bx-play svg { width: 24px; height: 24px; }\n.kl-bx .kl-bx-title { margin: 8px 0 12px !important; font-size: clamp(34px, 4.2vw, 46px) !important; }\n.kl-bx .kl-bx-lead { margin-bottom: 22px; font-size: 18px; }\n.kl-bx .kl-bx-step { padding: 18px 0; border-top: 1px solid var(--bx-line); }\n.kl-bx .kl-bx-step__t { display: flex; align-items: baseline; gap: 10px; margin-bottom: 12px; font-size: 16px; }\n.kl-bx .kl-bx-step__t b { font-weight: 600; }\n.kl-bx .kl-bx-step__t small { margin-left: auto; font-size: 14px; color: var(--bx-mute); }\n.kl-bx .kl-bx-n { font-family: var(--bx-serif); font-style: italic; font-size: 20px; color: var(--bx-brown); }\n.kl-bx .kl-bx-opts { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }\n.kl-bx .kl-bx-opt { position: relative; display: flex; gap: 12px; align-items: center; padding: 10px; border: 1.5px solid var(--bx-line); border-radius: 16px; background: #fff; color: inherit; font-size: inherit; text-align: left; cursor: pointer; transition: border-color .2s, box-shadow .2s; }\n.kl-bx .kl-bx-opt img { flex: none; width: 64px; height: 64px; border-radius: 10px; object-fit: cover; }\n.kl-bx .kl-bx-opt__nm { display: block; font-size: 16px; font-weight: 700; }\n.kl-bx .kl-bx-opt__ds { display: block; font-size: 13.5px; line-height: 1.3; color: var(--bx-mute); }\n.kl-bx .kl-bx-opt__pr { display: block; margin-top: 3px; font-family: var(--bx-serif); font-size: 18px; }\n.kl-bx .kl-bx-opt:hover { border-color: var(--bx-brown); }\n.kl-bx .kl-bx-opt[aria-pressed=\"true\"] { border-color: var(--bx-brown); box-shadow: 0 0 0 2px var(--bx-brown) inset; }\n.kl-bx .kl-bx-opt[aria-pressed=\"true\"]::after { content: \"\"; position: absolute; top: 10px; right: 10px; width: 20px; height: 20px; border-radius: 50%; background: var(--bx-brown) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M5 10.5l3.2 3L15 6.8' fill='none' stroke='%23F6EFE8' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\") center / 16px no-repeat; }\n.kl-bx .kl-bx-opt:disabled { opacity: .5; cursor: not-allowed; }\n.kl-bx .kl-bx-letters { max-height: 0; padding: 0; border-top: 0; overflow: hidden; opacity: 0; transition: max-height .5s ease, opacity .4s ease; }\n.kl-bx .kl-bx-letters.is-open { max-height: 480px; padding: 18px 0; border-top: 1px solid var(--bx-line); opacity: 1; }\n.kl-bx .kl-bx-hint { margin: -6px 0 12px !important; font-family: var(--bx-serif); font-style: italic; font-size: 15px; color: var(--bx-mute); }\n.kl-bx .kl-bx-grid-l { display: grid; grid-template-columns: repeat(9, minmax(0, 44px)); gap: 6px; }\n.kl-bx .kl-bx-letter { aspect-ratio: 1; min-width: 0; padding: 0; border: 1px solid transparent; border-radius: 10px; background: #f6f1ec; color: var(--bx-ink); font-family: var(--bx-serif); font-size: 18px; line-height: 1; cursor: pointer; transition: background-color .2s, border-color .2s, color .2s; }\n.kl-bx .kl-bx-letter:hover:not(:disabled):not([aria-pressed=\"true\"]) { background: #fff; border-color: var(--bx-brown); color: var(--bx-brown); }\n.kl-bx .kl-bx-letter[aria-pressed=\"true\"] { background: var(--bx-brown); color: #fff; }\n.kl-bx .kl-bx-letter:disabled { background: transparent; border-color: #efe8e2; color: #c2b5ab; text-decoration: line-through; cursor: not-allowed; }\n.kl-bx .kl-bx-extras { display: grid; gap: 8px; }\n.kl-bx .kl-bx-x { display: flex; align-items: center; gap: 12px; margin: 0; padding: 8px 12px 8px 8px; border: 1.5px solid var(--bx-line); border-radius: 14px; background: #fff; font-weight: 400; cursor: pointer; }\n.kl-bx .kl-bx-x img { width: 48px; height: 48px; border-radius: 9px; object-fit: cover; }\n.kl-bx .kl-bx-x__nm { display: block; font-size: 15px; font-weight: 600; }\n.kl-bx .kl-bx-x__ds { display: block; font-size: 13px; color: var(--bx-mute); }\n.kl-bx .kl-bx-x__pr { margin-left: auto; font-size: 15px; font-weight: 600; white-space: nowrap; }\n.kl-bx .kl-bx-x input { flex: none; width: 20px; height: 20px; margin: 0; accent-color: var(--bx-brown); }\n.kl-bx .kl-bx-x:has(input:checked) { border-color: var(--bx-brown); }\n.kl-bx .kl-bx-x.is-out { opacity: .5; cursor: not-allowed; }\n.kl-bx .kl-bx-total { padding-top: 18px; border-top: 1px solid var(--bx-line); }\n.kl-bx .kl-bx-price { font-family: var(--bx-serif); font-size: 38px; line-height: 1; }\n.kl-bx .kl-bx-parc { margin-top: 4px !important; font-size: 15px; color: var(--bx-mute); }\n.kl-bx .kl-bx-items { margin-top: 10px !important; font-size: 15px; }\n.kl-bx .kl-bx-items b { color: var(--bx-brown); }\n.kl-bx .kl-bx-ship { margin-top: 14px; font-size: 14.5px; }\n.kl-bx .kl-bx-bar { height: 7px; margin-top: 7px; border-radius: 99px; background: var(--bx-sand); overflow: hidden; }\n.kl-bx .kl-bx-bar i { display: block; width: 0; height: 100%; background: linear-gradient(90deg, var(--bx-gold), var(--bx-brown)); transition: width .5s ease; }\n.kl-bx .kl-bx-wa { display: flex; gap: 12px; align-items: flex-start; margin-top: 18px; padding: 14px 16px; border: 1.5px solid var(--bx-wa); border-radius: 14px; background: #eef6f0; font-size: 15px; line-height: 1.45; }\n.kl-bx .kl-bx-wa svg { flex: none; color: var(--bx-wa); }\n.kl-bx .kl-bx-wa b { display: block; margin-bottom: 2px; font-size: 16px; color: var(--bx-wa); }\n.kl-bx .kl-bx-wa a { font-weight: 600; color: var(--bx-wa); white-space: nowrap; }\n.kl-bx .kl-bx-cta {\ndisplay: flex; align-items: center; justify-content: center; gap: 10px; width: 100%; min-height: 56px; margin-top: 16px; padding: 16px 24px;\nborder: 0; border-radius: 10px; color: var(--bx-cream); font-size: 15px; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; cursor: pointer;\nbackground-color: var(--bx-brown);\nbackground-image:\nurl(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)' opacity='.22'/%3E%3C/svg%3E\"),\nradial-gradient(90% 140% at 14% 0%, rgba(214, 170, 120, .24) 0%, rgba(184, 146, 90, .08) 40%, transparent 65%),\nlinear-gradient(165deg, #6e3324 0%, #5a2a1e 50%, #3a1912 100%);\nbackground-size: 180px 180px, 220% 220%, 100% 100%;\nbackground-repeat: repeat, no-repeat, no-repeat;\nbackground-blend-mode: overlay, normal, normal;\nbox-shadow: inset 0 1px 0 rgba(227, 201, 168, .4), inset 0 -1px 0 rgba(30, 12, 8, .35), 0 12px 24px -14px rgba(74, 34, 25, .8);\ntext-shadow: 0 1px 0 rgba(30, 12, 8, .35);\ntransition: background-position .6s ease-out, box-shadow .3s ease-out;\n}\n.kl-bx .kl-bx-cta:hover { background-position: 0 0, 38% 0, 0 0; }\n.kl-bx .kl-bx-cta[aria-disabled=\"true\"] { background: #b9aaa1; box-shadow: none; text-shadow: none; }\n.kl-bx .kl-bx-cta[aria-busy=\"true\"] { cursor: progress; opacity: .85; }\n.kl-bx .kl-bx-cta--light { max-width: 420px; margin: 0 auto; background: var(--bx-cream); color: var(--bx-brown); text-shadow: none; }\n.kl-bx .kl-bx-msg { min-height: 21px; margin-top: 8px !important; font-size: 14px; text-align: center; color: var(--bx-brown); }\n.kl-bx .kl-bx-msg a { font-weight: 600; }\n.kl-bx .kl-bx-date { margin-top: 4px !important; padding: 12px 14px; border: 1px solid var(--bx-line); border-radius: 12px; background: var(--bx-cream); font-size: 15px; }\n.kl-bx .kl-bx-trust { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 14px; }\n.kl-bx .kl-bx-trust div { padding: 10px; border: 1px solid var(--bx-line); border-radius: 12px; font-size: 13px; line-height: 1.3; text-align: center; }\n.kl-bx .kl-bx-trust b { display: block; font-size: 14px; }\n.kl-bx .kl-bx-desire { position: relative; display: flex; align-items: flex-end; min-height: 560px; overflow: hidden; color: var(--bx-cream); }\n.kl-bx .kl-bx-desire img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 60%; }\n.kl-bx .kl-bx-desire::before { content: \"\"; position: absolute; inset: 0; z-index: 1; background: linear-gradient(0deg, rgba(28, 16, 10, .88) 0%, rgba(28, 16, 10, .55) 45%, rgba(28, 16, 10, .1) 100%); }\n.kl-bx .kl-bx-desire .kl-bx-wrap { position: relative; z-index: 2; width: 100%; padding-bottom: 70px; }\n.kl-bx .kl-bx-desire h2 { max-width: 760px; margin-top: 10px; color: var(--bx-cream); }\n.kl-bx .kl-bx-desire p:last-child { max-width: 600px; margin-top: 18px; font-size: 18px; }\n.kl-bx .kl-bx-desire .kl-bx-eyebrow, .kl-bx .kl-bx-qual .kl-bx-eyebrow, .kl-bx .kl-bx-end .kl-bx-eyebrow { color: var(--bx-gold-2); }\n.kl-bx .kl-bx-items-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }\n.kl-bx .kl-bx-item { overflow: hidden; border: 1px solid var(--bx-line); border-radius: var(--bx-r); background: #fff; box-shadow: 0 8px 24px rgba(42, 26, 20, .06); }\n.kl-bx .kl-bx-item img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; }\n.kl-bx .kl-bx-item > div { padding: 16px 18px 20px; }\n.kl-bx .kl-bx-item span { font-size: 13px; font-weight: 600; letter-spacing: .2em; color: var(--bx-gold); }\n.kl-bx .kl-bx-item h3 { margin: 6px 0 !important; font-size: 21px; }\n.kl-bx .kl-bx-item p { font-size: 15px; color: var(--bx-mute); }\n.kl-bx .kl-bx-duo { background: var(--bx-cream); }\n.kl-bx .kl-bx-duo-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }\n.kl-bx .kl-bx-card { display: flex; flex-direction: column; overflow: hidden; border-radius: var(--bx-r); background: #fff; box-shadow: var(--bx-sh); }\n.kl-bx .kl-bx-card img { width: 100%; aspect-ratio: 1; object-fit: cover; }\n.kl-bx .kl-bx-card > div { display: flex; flex: 1; flex-direction: column; gap: 10px; padding: 22px 24px 26px; }\n.kl-bx .kl-bx-card h3 { font-size: 28px; }\n.kl-bx .kl-bx-card__pr { font-family: var(--bx-serif); font-size: 21px; color: var(--bx-brown); }\n.kl-bx .kl-bx-card ul { display: grid; gap: 8px; margin: 0 0 6px; padding: 0; list-style: none; font-size: 16px; }\n.kl-bx .kl-bx-card li { display: flex; gap: 10px; }\n.kl-bx .kl-bx-card li::before { content: \"\"; flex: none; width: 7px; height: 7px; margin-top: 9px; border-radius: 50%; background: var(--bx-gold); }\n.kl-bx .kl-bx-btn2 { align-self: flex-start; margin-top: auto; padding: 13px 22px; border: 1.5px solid var(--bx-brown); border-radius: 999px; background: transparent; color: var(--bx-brown); font-size: 13px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; cursor: pointer; }\n.kl-bx .kl-bx-btn2:hover { background: var(--bx-brown); color: var(--bx-cream); }\n.kl-bx .kl-bx-steps3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }\n.kl-bx .kl-bx-steps3 > div { padding: 26px; border: 1px solid var(--bx-line); border-radius: var(--bx-r); background: #fff; }\n.kl-bx .kl-bx-steps3 span { font-family: var(--bx-serif); font-style: italic; font-size: 40px; line-height: 1; color: var(--bx-gold); }\n.kl-bx .kl-bx-steps3 h3 { margin: 10px 0 6px !important; font-size: 22px; }\n.kl-bx .kl-bx-steps3 p { font-size: 16px; color: var(--bx-mute); }\n.kl-bx .kl-bx-steps3 .kl-bx-steps3__wa { border-color: var(--bx-wa); background: #eef6f0; }\n.kl-bx .kl-bx-qual { background: var(--bx-ink); color: var(--bx-cream); }\n.kl-bx .kl-bx-qual-grid { display: grid; grid-template-columns: 1fr 1.1fr; gap: 48px; align-items: center; }\n.kl-bx .kl-bx-qual img { width: 100%; aspect-ratio: 4 / 5; border-radius: var(--bx-r); object-fit: cover; }\n.kl-bx .kl-bx-qual h2 { margin-top: 8px; color: var(--bx-cream); }\n.kl-bx .kl-bx-spec { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 28px; }\n.kl-bx .kl-bx-spec div { padding: 18px; border: 1px solid rgba(246, 239, 232, .18); border-radius: 16px; }\n.kl-bx .kl-bx-spec b { display: block; margin-bottom: 4px; font-family: var(--bx-serif); font-size: 20px; font-weight: 500; color: var(--bx-gold-2); }\n.kl-bx .kl-bx-spec span { font-size: 15px; color: #d9ccbc; }\n.kl-bx .kl-bx-faq-sec { background: var(--bx-cream); }\n.kl-bx .kl-bx-faq { max-width: 820px; }\n.kl-bx .kl-bx-faq details { border-bottom: 1px solid var(--bx-line); }\n.kl-bx .kl-bx-faq summary { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 20px 0; font-size: 17px; font-weight: 600; cursor: pointer; list-style: none; }\n.kl-bx .kl-bx-faq summary::-webkit-details-marker { display: none; }\n.kl-bx .kl-bx-faq summary::after { content: \"+\"; flex: none; width: 28px; height: 28px; border: 1.5px solid var(--bx-line); border-radius: 50%; font-family: var(--bx-serif); font-size: 18px; line-height: 25px; text-align: center; color: var(--bx-brown); }\n.kl-bx .kl-bx-faq details[open] summary::after { content: \"−\"; }\n.kl-bx .kl-bx-faq details p { padding-bottom: 20px; font-size: 16px; color: var(--bx-mute); }\n.kl-bx .kl-bx-end { position: relative; overflow: hidden; color: var(--bx-cream); text-align: center; }\n.kl-bx .kl-bx-end img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; filter: blur(6px) brightness(.55); transform: scale(1.06); }\n.kl-bx .kl-bx-end .kl-bx-wrap { position: relative; z-index: 1; padding: 100px 20px; }\n.kl-bx .kl-bx-logo { padding-left: .22em; font-family: var(--bx-serif); font-size: clamp(46px, 8vw, 84px); line-height: 1.1; letter-spacing: .22em; }\n.kl-bx .kl-bx-semi { margin-top: 10px !important; line-height: 1.4; padding-left: .5em; font-size: 14px; letter-spacing: .5em; text-transform: uppercase; }\n.kl-bx .kl-bx-end h2 { max-width: 640px; margin: 34px auto 10px; font-size: clamp(26px, 3.4vw, 34px); color: var(--bx-cream); }\n.kl-bx .kl-bx-end__prices { display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; margin: 22px 0 28px; }\n.kl-bx .kl-bx-end__prices span { padding: 9px 18px; border: 1px solid rgba(246, 239, 232, .35); border-radius: 999px; font-size: 16px; }\n.kl-bx .kl-bx-end__prices b { font-weight: 600; }\n.kl-bx .kl-bx-note { margin-top: 22px !important; font-size: 13px; opacity: .75; }\n.kl-bx .kl-bx-sticky { position: fixed; left: 0; right: 0; bottom: 0; z-index: 1000; display: none; align-items: center; gap: 14px; padding: 10px 16px; border-top: 1px solid var(--bx-line); background: rgba(251, 248, 244, .97); transform: translateY(110%); transition: transform .35s ease; }\n.kl-bx .kl-bx-sticky.is-on { transform: none; }\n.kl-bx .kl-bx-sticky__pr { display: block; font-family: var(--bx-serif); font-size: 21px; line-height: 1.1; }\n.kl-bx .kl-bx-sticky small { display: block; font-size: 12.5px; color: var(--bx-mute); }\n.kl-bx .kl-bx-sticky .kl-bx-cta { flex: 1; width: auto; min-height: 48px; margin: 0; padding: 12px 16px; font-size: 13px; }\n@media (max-width: 960px) {\n.kl-bx .kl-bx-grid, .kl-bx .kl-bx-qual-grid { grid-template-columns: 1fr; }\n.kl-bx .kl-bx-gal { position: static; }\n.kl-bx .kl-bx-items-grid { grid-template-columns: 1fr 1fr; }\n.kl-bx .kl-bx-steps3 { grid-template-columns: 1fr; }\n.kl-bx .kl-bx-sticky { display: flex; }\n}\n@media (max-width: 620px) {\n.kl-bx .kl-bx-hero { padding-top: 0; }\n.kl-bx .kl-bx-hero .kl-bx-wrap { padding: 0; }\n.kl-bx .kl-bx-stage { border-radius: 0; box-shadow: none; }\n.kl-bx .kl-bx-thumbs { gap: 6px; padding: 0 12px; }\n.kl-bx .kl-bx-buy { padding: 0 20px; }\n.kl-bx .kl-bx-grid { gap: 22px; }\n.kl-bx .kl-bx-pad { padding: 60px 0; }\n.kl-bx .kl-bx-opts, .kl-bx .kl-bx-duo-grid, .kl-bx .kl-bx-spec { grid-template-columns: 1fr; }\n.kl-bx .kl-bx-grid-l { grid-template-columns: repeat(7, minmax(0, 1fr)); }\n.kl-bx .kl-bx-items-grid { gap: 12px; }\n.kl-bx .kl-bx-item > div { padding: 12px 12px 16px; }\n.kl-bx .kl-bx-item h3 { font-size: 18px; }\n.kl-bx .kl-bx-item p { font-size: 14px; }\n.kl-bx .kl-bx-desire { min-height: 520px; }\n}\n@media (prefers-reduced-motion: reduce) {\n.kl-bx .kl-bx-letters, .kl-bx .kl-bx-bar i, .kl-bx .kl-bx-sticky, .kl-bx .kl-bx-cta, .kl-bx .kl-bx-letter, .kl-bx .kl-bx-opt { transition: none; }\n}";
    var HTML = "<div class=\"kl-box\">\n<section class=\"kl-bx-hero\">\n  <div class=\"kl-bx-wrap kl-bx-grid\">\n    <div class=\"kl-bx-gal\">\n      <div class=\"kl-bx-stage\">\n        <video class=\"js-bx-video\" src=\"__ASSETS__/box/teaser.mp4\" poster=\"__ASSETS__/box/box-fechado.jpg\" autoplay muted loop playsinline preload=\"metadata\" aria-label=\"Vídeo do Box de Natal Kailah\"></video>\n        <img class=\"js-bx-photo\" src=\"__ASSETS__/box/box-aberto.jpg\" alt=\"\" hidden>\n        <button type=\"button\" class=\"kl-bx-sound js-bx-sound\" aria-pressed=\"false\">\n          <svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><path d=\"M11 5 6 9H3v6h3l5 4V5z\"/><path class=\"js-bx-wave\" d=\"M16 9a4 4 0 0 1 0 6\" opacity=\".25\"/></svg>\n          <span class=\"js-bx-sound-tx\">Ativar som</span>\n        </button>\n      </div>\n      <div class=\"kl-bx-thumbs\">\n        <button type=\"button\" class=\"kl-bx-thumb\" data-video=\"1\" aria-current=\"true\" aria-label=\"Vídeo\"><img src=\"__ASSETS__/box/box-fechado.jpg\" alt=\"\"><span class=\"kl-bx-play\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" fill=\"#f6efe8\"><path d=\"M8 5v14l11-7z\"/></svg></span></button>\n        <button type=\"button\" class=\"kl-bx-thumb\" data-img=\"__ASSETS__/box/box-aberto.jpg\" data-alt=\"Box aberto com o porta-joias, a Polaroid e o colar\" aria-label=\"Box aberto\"><img src=\"__ASSETS__/box/box-aberto.jpg\" alt=\"\" loading=\"lazy\"></button>\n        <button type=\"button\" class=\"kl-bx-thumb\" data-img=\"__ASSETS__/box/box-laco.jpg\" data-alt=\"Caixa do box com laço de veludo\" aria-label=\"Laço do box\"><img src=\"__ASSETS__/box/box-laco.jpg\" alt=\"\" loading=\"lazy\"></button>\n        <button type=\"button\" class=\"kl-bx-thumb\" data-img=\"__ASSETS__/box/porta-joias.jpg\" data-alt=\"Porta-joias redondo\" aria-label=\"Porta-joias\"><img src=\"__ASSETS__/box/porta-joias.jpg\" alt=\"\" loading=\"lazy\"></button>\n        <button type=\"button\" class=\"kl-bx-thumb js-bx-thumb-colar\" data-img=\"__ASSETS__/box/zara.jpg\" data-alt=\"Colar Zara no colo\" aria-label=\"Colar no corpo\"><img src=\"__ASSETS__/box/zara.jpg\" alt=\"\" loading=\"lazy\"></button>\n        <button type=\"button\" class=\"kl-bx-thumb\" data-img=\"__ASSETS__/box/arvore.jpg\" data-alt=\"Box de Natal fechado na frente da árvore\" aria-label=\"Box na árvore\"><img src=\"__ASSETS__/box/arvore.jpg\" alt=\"\" loading=\"lazy\"></button>\n      </div>\n    </div>\n\n    <div class=\"kl-bx-buy\" id=\"kl-bx-compra\">\n      <p class=\"kl-bx-eyebrow\">Natal 2026 · edição limitada</p>\n      <h1 class=\"kl-bx-title\">Box de Natal Kailah</h1>\n      <p class=\"kl-bx-lead\">A inicial de quem você ama em ouro 18k, uma foto de vocês revelada em Polaroid e um porta-joias com as iniciais dela. Um presente que vira lembrança.</p>\n\n      <div class=\"kl-bx-step\">\n        <p class=\"kl-bx-step__t\"><span class=\"kl-bx-n\">1.</span><b>Escolha o colar</b></p>\n        <div class=\"kl-bx-opts\">\n          <button type=\"button\" class=\"kl-bx-opt\" data-colar=\"zara\" aria-pressed=\"false\">\n            <img src=\"__ASSETS__/box/zara.jpg\" alt=\"\">\n            <span><span class=\"kl-bx-opt__nm\">Colar Zara</span><span class=\"kl-bx-opt__ds\">letra alongada, soldada na lateral</span><span class=\"kl-bx-opt__pr js-bx-price\" data-colar=\"zara\"></span></span>\n          </button>\n          <button type=\"button\" class=\"kl-bx-opt\" data-colar=\"liv\" aria-pressed=\"false\">\n            <img src=\"__ASSETS__/box/liv.jpg\" alt=\"\">\n            <span><span class=\"kl-bx-opt__nm\">Colar Liv</span><span class=\"kl-bx-opt__ds\">letra pequena e delicada</span><span class=\"kl-bx-opt__pr js-bx-price\" data-colar=\"liv\"></span></span>\n          </button>\n        </div>\n      </div>\n\n      <div class=\"kl-bx-step kl-bx-letters\" aria-hidden=\"true\">\n        <p class=\"kl-bx-step__t\" id=\"kl-bx-letters-t\"><span class=\"kl-bx-n\">2.</span><b>Escolha a letra</b><small class=\"js-bx-letter-tx\">nenhuma ainda</small></p>\n        <p class=\"kl-bx-hint\">a inicial de quem vai receber</p>\n        <div class=\"kl-bx-grid-l js-bx-letters\" role=\"group\" aria-labelledby=\"kl-bx-letters-t\"></div>\n      </div>\n\n      <div class=\"kl-bx-step\">\n        <p class=\"kl-bx-step__t\"><span class=\"kl-bx-n\">3.</span><b>Complete o presente</b><small>opcional</small></p>\n        <div class=\"kl-bx-extras\">\n          <label class=\"kl-bx-x\" data-url=\"/produtos/brinco-elara-banhado-a-ouro-18k-cravejado/\"><input type=\"checkbox\" disabled><img src=\"__ASSETS__/box/elara.webp\" alt=\"\"><span><span class=\"kl-bx-x__nm\">Brinco Elara</span><span class=\"kl-bx-x__ds\">brilho de pepita, faz conjunto</span></span><span class=\"kl-bx-x__pr\"></span></label>\n          <label class=\"kl-bx-x\" data-url=\"/produtos/duo-de-argolas-flora/\"><input type=\"checkbox\" disabled><img src=\"__ASSETS__/box/flora.webp\" alt=\"\"><span><span class=\"kl-bx-x__nm\">Duo de argolas Flora</span><span class=\"kl-bx-x__ds\">as argolinhas que vão com tudo</span></span><span class=\"kl-bx-x__pr\"></span></label>\n          <label class=\"kl-bx-x\" data-url=\"/produtos/pulseira-ivy1/\"><input type=\"checkbox\" disabled><img src=\"__ASSETS__/box/ivy.webp\" alt=\"\"><span><span class=\"kl-bx-x__nm\">Pulseira Ivy</span><span class=\"kl-bx-x__ds\">delicada, sozinha ou no mix</span></span><span class=\"kl-bx-x__pr\"></span></label>\n        </div>\n      </div>\n\n      <div class=\"kl-bx-total js-bx-total\">\n        <p class=\"kl-bx-price js-bx-total-pr\"></p>\n        <p class=\"kl-bx-parc js-bx-parc\"></p>\n        <p class=\"kl-bx-items js-bx-items\"></p>\n        <div class=\"kl-bx-ship\"><span class=\"js-bx-ship-tx\"></span><div class=\"kl-bx-bar\"><i class=\"js-bx-bar\"></i></div></div>\n        <div class=\"kl-bx-wa\">\n          <svg width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z\"/></svg>\n          <p><b>A foto da Polaroid vai pelo WhatsApp.</b> Depois de finalizar o pedido, envie para o nosso WhatsApp <a href=\"https://wa.me/5515936182043\" target=\"_blank\" rel=\"noopener\">(15) 93618-2043</a> a foto que você quer revelar e as iniciais do porta-joias, com o número do pedido.</p>\n        </div>\n        <button type=\"button\" class=\"kl-bx-cta js-bx-cta\" aria-disabled=\"true\">Quero o meu Box</button>\n        <p class=\"kl-bx-msg js-bx-msg\" role=\"status\" aria-live=\"polite\"></p>\n        <p class=\"kl-bx-date\"><b>Pedidos até 17/12 chegam antes do Natal.</b> Você vê o prazo do seu CEP antes de pagar.</p>\n        <div class=\"kl-bx-trust\">\n          <div><b>Ouro 18k</b>10 milésimos</div>\n          <div><b>Livre de níquel</b>hipoalergênico</div>\n          <div><b>1 ano</b>de garantia</div>\n        </div>\n      </div>\n    </div>\n  </div>\n</section>\n\n<section class=\"kl-bx-desire\">\n  <img src=\"__ASSETS__/box/arvore.jpg\" alt=\"Box de Natal Kailah fechado com laço, na frente da árvore iluminada\" loading=\"lazy\">\n  <div class=\"kl-bx-wrap\">\n    <p class=\"kl-bx-eyebrow\">Para quem você ama</p>\n    <h2>Tem presente que se esquece em janeiro. E tem presente que vira lembrança.</h2>\n    <p>A inicial de alguém especial, banhada a ouro 18k. Uma foto de um momento de vocês, revelada em Polaroid. Tudo dentro de um box feito para ser aberto devagar, por quem você ama ou por você mesma.</p>\n  </div>\n</section>\n\n<section class=\"kl-bx-pad\">\n  <div class=\"kl-bx-wrap\">\n    <div class=\"kl-bx-head\"><p class=\"kl-bx-eyebrow\">O que vem no seu box</p><h2>Quatro detalhes, um presente só</h2></div>\n    <div class=\"kl-bx-items-grid\">\n      <article class=\"kl-bx-item\"><img src=\"__ASSETS__/box/box-aberto.jpg\" alt=\"Polaroid dentro do box aberto\" loading=\"lazy\"><div><span>01</span><h3>Foto Polaroid</h3><p>A foto que você escolher. Você envia pelo WhatsApp e a gente revela.</p></div></article>\n      <article class=\"kl-bx-item\"><img src=\"__ASSETS__/box/letra-a.jpg\" alt=\"Colar com a letra A\" loading=\"lazy\"><div><span>02</span><h3>Colar Zara ou Liv</h3><p>Com a letra que você escolher, de A a Z.</p></div></article>\n      <article class=\"kl-bx-item\"><img src=\"__ASSETS__/box/porta-joias.jpg\" alt=\"Porta-joias redondo\" loading=\"lazy\"><div><span>03</span><h3>Porta-joias</h3><p>Com as iniciais de quem vai receber.</p></div></article>\n      <article class=\"kl-bx-item\"><img src=\"__ASSETS__/box/box-laco.jpg\" alt=\"Caixa com laço de veludo\" loading=\"lazy\"><div><span>04</span><h3>O box</h3><p>Caixa de presente Kailah com laço de veludo, 16,4 x 15,8 x 5 cm.</p></div></article>\n    </div>\n  </div>\n</section>\n\n<section class=\"kl-bx-pad kl-bx-duo\">\n  <div class=\"kl-bx-wrap\">\n    <div class=\"kl-bx-head\"><p class=\"kl-bx-eyebrow\">Zara ou Liv</p><h2>Qual é a cara dela?</h2><p>Os dois têm a inicial banhada a ouro 18k e desenho autoral de Jéssica Magno. A diferença está no estilo.</p></div>\n    <div class=\"kl-bx-duo-grid\">\n      <article class=\"kl-bx-card\">\n        <img src=\"__ASSETS__/box/zara.jpg\" alt=\"Colar Zara com a letra A no colo\" loading=\"lazy\">\n        <div>\n          <p class=\"kl-bx-eyebrow\">Mais marcante</p>\n          <h3>Colar Zara</h3>\n          <p class=\"kl-bx-card__pr\"><span class=\"js-bx-price\" data-colar=\"zara\"></span> no box</p>\n          <ul><li>Letra alongada, soldada na lateral da corrente</li><li>40 cm com 5 cm de extensor embutido</li><li>O colar mais vendido da Kailah: mais de 7 mil vendidos</li></ul>\n          <button type=\"button\" class=\"kl-bx-btn2\" data-pick=\"zara\">Escolher Zara</button>\n        </div>\n      </article>\n      <article class=\"kl-bx-card\">\n        <img src=\"__ASSETS__/box/liv.jpg\" alt=\"Colar Liv com a letra A no pescoço\" loading=\"lazy\">\n        <div>\n          <p class=\"kl-bx-eyebrow\">Mais delicada</p>\n          <h3>Colar Liv</h3>\n          <p class=\"kl-bx-card__pr\"><span class=\"js-bx-price\" data-colar=\"liv\"></span> no box</p>\n          <ul><li>Letra pequena e delicada, em corrente de elos</li><li>Desenho autoral, finalizado por ourives</li><li>Bonita sozinha e no mix</li></ul>\n          <button type=\"button\" class=\"kl-bx-btn2\" data-pick=\"liv\">Escolher Liv</button>\n        </div>\n      </article>\n    </div>\n  </div>\n</section>\n\n<section class=\"kl-bx-pad\">\n  <div class=\"kl-bx-wrap\">\n    <div class=\"kl-bx-head\"><p class=\"kl-bx-eyebrow\">Como funciona</p><h2>Três passos e o presente está pronto</h2></div>\n    <div class=\"kl-bx-steps3\">\n      <div><span>1</span><h3>Escolha</h3><p>O colar, Zara ou Liv, e a letra de A a Z.</p></div>\n      <div><span>2</span><h3>Finalize</h3><p>No Pix ou no cartão, vendo o prazo do seu CEP antes de pagar.</p></div>\n      <div class=\"kl-bx-steps3__wa\"><span>3</span><h3>Envie pelo WhatsApp</h3><p>A foto da Polaroid e as iniciais do porta-joias. A gente revela a foto e monta o seu box.</p></div>\n    </div>\n  </div>\n</section>\n\n<section class=\"kl-bx-pad kl-bx-qual\">\n  <div class=\"kl-bx-wrap kl-bx-qual-grid\">\n    <img src=\"__ASSETS__/box/letra-a.jpg\" alt=\"Detalhe da letra A banhada a ouro 18k\" loading=\"lazy\">\n    <div>\n      <p class=\"kl-bx-eyebrow\">Feito para durar</p>\n      <h2>Uma joia para usar todo dia, por muito tempo</h2>\n      <div class=\"kl-bx-spec\">\n        <div><b>Ouro 18k, 10 milésimos</b><span>é a espessura da camada de ouro aplicada sobre a peça</span></div>\n        <div><b>Solda quente</b><span>a letra é unida à corrente por um ourives, à mão</span></div>\n        <div><b>Verniz cataforético</b><span>uma película que previne o escurecimento e preserva o brilho</span></div>\n        <div><b>Livre de níquel</b><span>o metal que mais causa reação fica de fora, e a peça tem 1 ano de garantia</span></div>\n      </div>\n    </div>\n  </div>\n</section>\n\n<section class=\"kl-bx-pad kl-bx-faq-sec\">\n  <div class=\"kl-bx-wrap\">\n    <div class=\"kl-bx-head\"><p class=\"kl-bx-eyebrow\">Dúvidas</p><h2>Antes de presentear</h2></div>\n    <div class=\"kl-bx-faq\">\n      <details><summary>Chega antes do Natal?</summary><p>Pedidos feitos até 17/12 chegam antes do Natal. Antes de pagar, você vê o prazo de entrega para o seu CEP.</p></details>\n      <details><summary>Como eu envio a foto e as iniciais?</summary><p>Depois de finalizar o pedido, mande pelo nosso WhatsApp <a href=\"https://wa.me/5515936182043\" target=\"_blank\" rel=\"noopener\">(15) 93618-2043</a> a foto que você quer na Polaroid e as iniciais do porta-joias, com o número do pedido. A gente revela a foto e monta o seu box.</p></details>\n      <details><summary>Posso escolher qualquer letra?</summary><p>Pode escolher qualquer letra de A a Z que estiver disponível. Você escolhe a letra logo depois de escolher o colar.</p></details>\n      <details><summary>Vai embalado para presente?</summary><p>O box já é o presente: a caixa com laço de veludo, o porta-joias, a Polaroid e o colar com a letra escolhida.</p></details>\n      <details><summary>O colar escurece com o tempo?</summary><p>O banho de 10 milésimos de ouro 18k recebe uma camada de verniz cataforético, que previne o escurecimento e mantém o brilho. Seguindo os cuidados de uso, o brilho dura muito mais. Se o banho perder a cor, a garantia de 1 ano cobre o reparo ou a troca.</p></details>\n      <details><summary>Tenho alergia a semijoia. Posso usar?</summary><p>Pode. Os colares são livres de níquel, o metal que mais causa reação.</p></details>\n      <details><summary>Dá para trocar?</summary><p>O colar pode ser trocado, conforme a política de trocas da Kailah. O box, a Polaroid e o porta-joias são personalizados e por isso não têm troca.</p></details>\n      <details><summary>O frete é grátis?</summary><p>Sim, em compras a partir de R$ 250. Você vê o valor e o prazo para o seu CEP antes de pagar.</p></details>\n    </div>\n  </div>\n</section>\n\n<section class=\"kl-bx-end\">\n  <img src=\"__ASSETS__/box/arvore.jpg\" alt=\"\" loading=\"lazy\">\n  <div class=\"kl-bx-wrap\">\n    <p class=\"kl-bx-logo\">KAILAH</p>\n    <p class=\"kl-bx-semi\">Semijoias</p>\n    <h2>Um presente que ela vai abrir devagar e usar todos os dias</h2>\n    <div class=\"kl-bx-end__prices\"><span>Box com Colar Zara · <b class=\"js-bx-price\" data-colar=\"zara\"></b></span><span>Box com Colar Liv · <b class=\"js-bx-price\" data-colar=\"liv\"></b></span></div>\n    <button type=\"button\" class=\"kl-bx-cta kl-bx-cta--light js-bx-goto\">Montar o meu Box</button>\n    <p class=\"kl-bx-note\">Imagens do box meramente ilustrativas. O colar enviado é o modelo e a letra escolhidos no pedido.</p>\n  </div>\n</section>\n\n<div class=\"kl-bx-sticky js-bx-sticky\" aria-hidden=\"true\">\n  <div><span class=\"kl-bx-sticky__pr js-bx-sticky-pr\"></span><small class=\"js-bx-sticky-tx\">Box de Natal · escolha o colar</small></div>\n  <button type=\"button\" class=\"kl-bx-cta js-bx-goto\" tabindex=\"-1\">Quero o meu Box</button>\n</div>\n</div>\n";

    var BOX_PRODUCT = 385569694;
    // Native Nuvemshop kits (Box + colar). Price, installments and letter stock come from the kit pages.
    var KITS = {
        zara: { url: '/produtos/box-zara-1cc21/', colar: 226136895, name: 'Colar Zara', photo: 'zara.jpg' },
        liv: { url: '/produtos/box-liv-n5116/', colar: 346640751, name: 'Colar Liv', photo: 'liv.jpg' }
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
        $('.js-bx-total-pr').textContent = kit ? brl(t) : (low ? 'a partir de ' + brl(low) : '');
        $('.js-bx-parc').textContent = kit && parcels > 1 ? 'ou ' + parcels + 'x de ' + brl(t / parcels) + ' sem juros' : '';
        $('.js-bx-sticky-pr').textContent = kit ? brl(t) : (low ? 'a partir de ' + brl(low) : '');

        var extras = state.extras.filter(function (x) { return x.input.checked; }).map(function (x) { return x.name; });
        var colarTx = state.colar ? KITS[state.colar].name + (state.letter ? ' com a letra ' + state.letter : ' com a inicial') : 'colar com a inicial';
        $('.js-bx-items').innerHTML = 'No seu box: <b>' + colarTx + ', foto Polaroid, porta-joias e a caixa</b>' + (extras.length ? ' + ' + extras.join(', ') : '');
        $('.js-bx-letter-tx').textContent = state.letter ? 'letra ' + state.letter : 'nenhuma ainda';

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
        var thumb = $('.js-bx-thumb-colar');
        thumb.setAttribute('data-img', ASSETS + '/box/' + KITS[key].photo);
        thumb.setAttribute('data-alt', KITS[key].name + ' no colo');
        $('img', thumb).src = ASSETS + '/box/' + KITS[key].photo;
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
        $$('.kl-bx-thumb').forEach(function (t) {
            t.addEventListener('click', function () {
                $$('.kl-bx-thumb').forEach(function (x) { x.setAttribute('aria-current', 'false'); });
                t.setAttribute('aria-current', 'true');
                if (t.getAttribute('data-video')) {
                    photo.hidden = true;
                    video.hidden = false;
                    sound.hidden = false;
                    var p = video.play();
                    if (p && p.catch) { p.catch(function () {}); }
                } else {
                    video.pause();
                    video.hidden = true;
                    sound.hidden = true;
                    photo.src = t.getAttribute('data-img');
                    photo.alt = t.getAttribute('data-alt') || '';
                    photo.hidden = false;
                }
            });
        });
        sound.addEventListener('click', function () {
            video.muted = !video.muted;
            sound.setAttribute('aria-pressed', video.muted ? 'false' : 'true');
            $('.js-bx-sound-tx').textContent = video.muted ? 'Ativar som' : 'Tirar som';
            $('.js-bx-wave').setAttribute('opacity', video.muted ? '.25' : '1');
            if (!video.muted) {
                var p = video.play();
                if (p && p.catch) { p.catch(function () {}); }
            }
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

    function addStyles() {
        var style = document.createElement('style');
        style.id = 'kl-box-css';
        style.textContent = CSS;
        document.head.appendChild(style);
        var font = document.createElement('link');
        font.rel = 'stylesheet';
        font.href = 'https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,500..600;1,500&display=swap';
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
