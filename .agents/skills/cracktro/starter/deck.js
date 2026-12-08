// Talk content for the cracktro runtime (runtime.js): slides, band themes, skins, sound and typography.
// Written once by the cracktro skill's scaffold.mjs, then yours: rerunning the scaffold refreshes runtime.js and the
// fonts only. This starter is a cracktro about cracktro: it teaches the controls and the skill, then gets replaced.
// Keep the slide list (Id, Summary, Keywords, Captions) in step with every slide added, moved or reworded here.
(() => {
  const TITLE = "%TITLE%";
  const W = 1920,
    H = 1080;

  // ---------- styles ----------
  // Prefix: ct- (starter). Families come from TYPE as var(--sans), var(--display) and var(--mono); never hard-code one.
  const css = `
    .ct { --ac: #79c0ff; --ac2: #4493f8; color: #e6edf3; font: 400 32px/1.4 var(--sans); box-sizing: border-box;
      padding: 104px 140px 150px; display: grid; grid-template-rows: auto 1fr; gap: 44px; }
    .ct *, .ct *::before, .ct *::after { box-sizing: border-box; }
    .ct.nav { --ac: #79c0ff; --ac2: #4493f8; }
    .ct.show { --ac: #e3b341; --ac2: #d29922; }
    .ct.build { --ac: #d2a8ff; --ac2: #ab7df8; }
    .ct.features { --ac: #5fed83; --ac2: #0fbf3e; }
    .ct.home { --ac: #5fed83; --ac2: #0fbf3e; }
    .ct-h { display: grid; gap: 18px; align-content: start; }
    .ct-h .kicker { color: #9198a1; }
    .ct h2 { margin: 0; font: 700 84px/1.04 var(--display); font-variation-settings: "wght" 700, "wdth" var(--wdth); color: #f0f6fc; }
    .ct h2 em, .ct-acc { font-style: normal; color: var(--ac); }
    .ct-lede { margin: 0; max-width: 1380px; font-size: 34px; color: #c9d1d9; }
    .ct-body { display: grid; gap: 28px; align-content: start; min-height: 0; }
    .ct-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; align-items: start; }
    .ct-cols.wide { grid-template-columns: 1.25fr 1fr; }
    .ct-card { background: #151b23e0; border: 1px solid #30363d; border-radius: 22px; padding: 28px 34px; display: grid; gap: 14px; align-content: start; }
    .ct-card h3 { margin: 0; font: 700 34px/1.2 var(--display); font-variation-settings: "wght" 700, "wdth" var(--wdth); color: #f0f6fc; }
    .ct-card p { margin: 0; color: #c9d1d9; font-size: 28px; line-height: 1.4; }
    .ct-card .ct-lbl { font: 500 20px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; color: var(--ac); }
    .ct-row { display: grid; grid-template-columns: 330px 1fr; gap: 24px; align-items: center; padding: 12px 0; border-top: 1px solid #30363d; font-size: 28px; color: #c9d1d9; }
    .ct-row:first-of-type { border-top: 0; }
    .ct-keys { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
    .ct kbd { display: inline-block; min-width: 1.6em; padding: 3px 12px 2px; border: 1px solid #3d444d; border-bottom-width: 4px; border-radius: 10px;
      background: #0d1117; color: #f0f6fc; font: 500 24px/1.3 var(--mono); text-align: center; }
    .ct code, .ct-code { font-family: var(--mono); color: var(--ac); }
    .ct-code { margin: 0; padding: 24px 28px; border-radius: 18px; background: #0d1117e8; border: 1px solid #30363d; color: #c9d1d9;
      font-size: 24px; line-height: 1.5; white-space: pre; overflow: hidden; }
    .ct-code b { color: var(--ac); font-weight: 500; }
    .ct-code i { color: #8b949e; font-style: normal; }
    /* Every slide is also a page (#accessibility-reading-and-voice): this slide on stage | as its reading page; Tab Enter Enter, zoom, Q */
    .ct-rv { gap: 36px; }
    .ct-rv-body { display: grid; grid-template-columns: 720px minmax(0, 1fr) 720px; gap: 10px 0; align-content: start; min-height: 0; }
    .ct-rv-lbl { font: 500 18px/1.2 var(--mono); letter-spacing: .1em; text-transform: uppercase; color: #8b949e; }
    .ct-rv-lbl.r { grid-column: 3; }
    .ct-rv-scr { position: relative; width: 720px; height: 405px; overflow: hidden; border: 1px solid #3d444d; border-radius: 16px; background: #0d1117; transition: opacity .5s, border-color .5s; }
    .ct-rv-scr.pg { border-style: dashed; background: transparent; }
    .ct-rv:not([data-step="0"], [data-step="1"], [data-step="2"]) .ct-rv-scr.pg { border-style: solid; }
    .ct-rv-stg { position: absolute; inset: 0; display: grid; gap: 12px; align-content: start; padding: 32px 34px; background: linear-gradient(160deg, color-mix(in srgb, var(--ac) 12%, #0d1117), #0d1117 70%); }
    .ct-rv-stg .k { font: 500 14px/1 var(--mono); color: #9198a1; }
    .ct-rv-stg .t { font: 700 36px/1.1 var(--display); font-variation-settings: "wght" 700, "wdth" var(--wdth); color: #f0f6fc; }
    .ct-rv-stg .t em { font-style: normal; color: var(--ac); }
    .ct-rv-stg .ld { width: 64%; height: 10px; border-radius: 5px; background: #3d444d; }
    .ct-rv-stg .fig { display: grid; grid-template-columns: 1fr 40px 1fr; align-items: center; margin-top: 10px; text-align: center; }
    .ct-rv-stg .fig i { height: 190px; border: 1px solid #3d444d; border-radius: 10px; background: #151b23; }
    .ct-rv-stg .fig b { font: 700 24px/1 var(--mono); color: var(--ac); }
    .ct-rv-stg .row { display: flex; gap: 10px; margin-top: 8px; }
    .ct-rv-stg .row i { flex: 1; height: 24px; border-top: 3px solid #30363d; }
    .slide.active.ct-rv:not([data-step="5"]) .ct-rv-stg .fig i { animation: ct-rv-breathe 1.6s ease-in-out infinite alternate; }
    .slide.active.ct-rv:not([data-step="5"]) .ct-rv-stg .fig i:last-child { animation-delay: .8s; }
    @keyframes ct-rv-breathe { to { border-color: var(--ac); background: color-mix(in srgb, var(--ac) 22%, #151b23); transform: translateY(-6px); } }
    .ct-rv-launch { position: absolute; top: 10px; left: 10px; padding: 6px 10px; border: 2px solid #f0f6fc; border-radius: 6px; background: #0d1117; color: #f0f6fc; font: 700 16px/1.3 system-ui, sans-serif; outline: 3px solid #f0f6fc; outline-offset: 3px; opacity: 0; transition: opacity .35s; }
    .ct-rv:is([data-step="1"], [data-step="2"]) .ct-rv-launch { opacity: 1; }
    .ct-rv-dlg { position: absolute; inset: 0; display: grid; place-items: center; background: #010409b0; opacity: 0; transition: opacity .35s; }
    .ct-rv-dlg > div { display: grid; gap: 10px; width: 330px; padding: 16px; border: 2px solid #f0f6fc; border-radius: 8px; background: #0d1117; color: #f0f6fc; font: 400 16px/1.3 system-ui, sans-serif; }
    .ct-rv-dlg b { font-size: 21px; }
    .ct-rv-dlg span { padding: 7px 10px; border: 2px solid currentColor; border-radius: 6px; font-weight: 700; }
    .ct-rv-dlg span.f { outline: 3px solid var(--ac); outline-offset: 3px; color: var(--ac); }
    .ct-rv-dlg i { margin-left: 6px; padding: 0 5px; border: 1px solid; border-radius: 4px; font-style: normal; font-weight: 400; }
    .ct-rv[data-step="2"] .ct-rv-dlg { opacity: 1; }
    .ct-rv-toast { position: absolute; left: 50%; bottom: 16px; display: flex; gap: 10px; align-items: baseline; padding: 9px 16px; border: 1px solid var(--ac); border-radius: 999px; background: #151b23f0; color: #f0f6fc; font: 600 18px/1 var(--sans); white-space: nowrap; opacity: 0; transform: translate(-50%, 8px); transition: opacity .35s, transform .35s; }
    .ct-rv-toast small { color: #9198a1; font: 400 14px/1 var(--mono); }
    .ct-rv[data-step="5"] .ct-rv-toast { opacity: 1; transform: translate(-50%, 0); }
    .ct-rv-mid { display: grid; place-content: center; justify-items: center; }
    .ct-rv-mid span { display: none; justify-items: center; gap: 6px; font: 500 18px/1.2 var(--mono); color: var(--ac); text-align: center; }
    .ct-rv-mid b { font: 700 56px/1 var(--mono); }
    .ct-rv:is([data-step="3"], [data-step="4"]) .ct-rv-mid .go, .ct-rv[data-step="5"] .ct-rv-mid .back { display: grid; }
    .ct-rv-page { --pf: #161616; position: absolute; inset: 0; display: flex; flex-direction: column; padding: 12px 22px 0; background: #fff; color: var(--pf); font: 400 17px/1.45 system-ui, sans-serif; opacity: 0; transition: opacity .5s, background .6s, color .6s; }
    .ct-rv-bar { display: flex; gap: 10px; align-items: center; font-size: 14px; }
    .ct-rv-bar span { padding: 3px 8px; border: 2px solid currentColor; border-radius: 4px; font-weight: 600; }
    .ct-rv-bar em { margin-left: 8px; font-style: normal; }
    .ct-rv-bar .dk, .ct-rv:is([data-step="4"], [data-step="5"]) .ct-rv-bar .lt { display: none; }
    .ct-rv:is([data-step="4"], [data-step="5"]) .ct-rv-bar .dk { display: inline; }
    .ct-rv-bar i { font-style: normal; }
    .ct-rv-doc { flex: 1; min-height: 0; overflow: hidden; -webkit-mask-image: linear-gradient(#000 calc(100% - 72px), transparent); mask-image: linear-gradient(#000 calc(100% - 72px), transparent); margin-top: 10px; padding-left: 104px; font-size: 17px; transition: font-size .8s cubic-bezier(.2,.9,.2,1), padding .8s cubic-bezier(.2,.9,.2,1); }
    .ct-rv-blk { position: relative; margin-bottom: .4em; }
    .ct-rv-blk .tag { position: absolute; right: calc(100% + 14px); top: .25em; font: 500 13px/1.2 var(--mono); letter-spacing: .08em; text-transform: uppercase; color: #59636e; white-space: nowrap; transition: opacity .4s; }
    .ct-rv-blk.rd .tag { color: #7d4e00; }
    .ct-rv-blk h4 { margin: 0; font: 700 1.6em/1.15 system-ui, sans-serif; }
    .ct-rv-blk h5 { margin: 0 0 .15em; font: 700 1.1em/1.2 system-ui, sans-serif; }
    .ct-rv-blk p { margin: 0 0 .25em; }
    .ct-rv-blk.rd p { padding-left: 10px; border-left: 4px solid #9a6700; }
    .ct-rv:not([data-step="0"], [data-step="1"], [data-step="2"]) .ct-rv-page { opacity: 1; }
    .ct-rv:is([data-step="4"], [data-step="5"]) .ct-rv-page { --pf: #fafafa; background: #111; }
    .ct-rv:is([data-step="4"], [data-step="5"]) .ct-rv-doc { padding-left: 0; font-size: 34px; }
    .ct-rv:is([data-step="4"], [data-step="5"]) .ct-rv-blk .tag { opacity: 0; }
    .ct-rv:is([data-step="4"], [data-step="5"]) .ct-rv-blk.rd p { border-left-color: var(--ac); }
    .ct-rv[data-step="5"] .ct-rv-scr.pg { opacity: .3; }
    .ct-rv-peak, .ct-rv-zoom { position: absolute; border-radius: 999px; font: 600 19px/1.3 var(--mono); opacity: 0; transition: opacity .4s; }
    .ct-rv-peak { left: 0; right: 0; bottom: 0; padding: 44px 20px 16px; border-radius: 0; background: linear-gradient(#11111100, #111 55%); color: var(--ac); text-align: center; }
    .ct-rv-zoom { top: 10px; right: 16px; padding: 4px 14px; background: var(--ac); color: #0d1117; }
    .ct-rv[data-step="4"] :is(.ct-rv-peak, .ct-rv-zoom) { opacity: 1; }
    .ct-rv-scr.pg::after { content: ""; position: absolute; right: 5px; top: 52px; width: 7px; height: 70px; border-radius: 4px; background: #8b949e; opacity: 0; transition: opacity .4s; }
    .ct-rv:is([data-step="4"], [data-step="5"]) .ct-rv-scr.pg::after { opacity: 1; }
    .ct-rv-keys { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 24px; margin-top: 14px; }
    .ct-rv-k { display: grid; gap: 6px; align-content: start; padding-top: 12px; border-top: 4px solid #30363d; transition: border-color .4s, opacity .45s, transform .45s; }
    .ct-rv-k > div { display: flex; gap: 10px; align-items: center; }
    .ct-rv-k kbd { font-size: 20px; padding: 1px 9px; }
    .ct-rv-k b { font: 700 26px/1.1 var(--display); font-variation-settings: "wght" 700, "wdth" var(--wdth); color: #f0f6fc; transition: color .4s; }
    .ct-rv-k p { margin: 0; font-size: 21px; line-height: 1.3; color: #c9d1d9; }
    :is([data-step="1"] [data-at="1"], [data-step="2"] [data-at="2"], [data-step="3"] [data-at="3"], [data-step="4"] [data-at="4"], [data-step="5"] [data-at="5"]).ct-rv-k { border-color: var(--ac); }
    :is([data-step="1"] [data-at="1"], [data-step="2"] [data-at="2"], [data-step="3"] [data-at="3"], [data-step="4"] [data-at="4"], [data-step="5"] [data-at="5"]).ct-rv-k b { color: var(--ac); }
    @media (prefers-reduced-motion: reduce) {
      .slide.active.ct-rv .ct-rv-stg .fig i { animation: none; }
      .ct-rv-scr, .ct-rv-launch, .ct-rv-dlg, .ct-rv-toast, .ct-rv-page, .ct-rv-doc, .ct-rv-blk .tag, .ct-rv-peak, .ct-rv-zoom, .ct-rv-scr.pg::after, .ct-rv-k { transition: none; }
    }
    /* A booth screen runs this talk without you (#kiosk-captions-and-voice): one monitor walks K, C, V, P; the bar below shows each slide's stay */
    .ct-kc { gap: 36px; }
    .ct-kc-body { display: grid; gap: 22px; align-content: start; min-height: 0; }
    .ct-kc-top { display: grid; grid-template-columns: 680px minmax(0, 1fr) 470px; align-items: center; }
    .ct-kc-mon { position: relative; width: 680px; height: 383px; overflow: hidden; border: 1px solid #3d444d; border-radius: 16px; background: #010409; transition: border-color .5s; }
    .ct-kc:not([data-step="0"]) .ct-kc-mon { border-color: color-mix(in srgb, var(--ac) 55%, #3d444d); }
    .ct-kc-chrome { position: absolute; inset: 0 0 auto; z-index: 1; display: flex; gap: 7px; align-items: center; height: 34px; padding: 0 14px; border-bottom: 1px solid #30363d; background: #151b23; font: 500 14px/1 var(--mono); color: #8b949e; transition: transform .5s; }
    .ct-kc-chrome i { width: 10px; height: 10px; border-radius: 50%; background: #3d444d; }
    .ct-kc-chrome span { margin-left: 12px; padding: 4px 14px; border-radius: 999px; background: #0d1117; }
    .ct-kc-scr { position: absolute; inset: 34px 0 0; overflow: hidden; background: linear-gradient(160deg, color-mix(in srgb, var(--ac) 10%, #0d1117), #0d1117 70%); transition: inset .5s; }
    .ct-kc:not([data-step="0"]) .ct-kc-chrome { transform: translateY(-100%); }
    .ct-kc:not([data-step="0"]) .ct-kc-scr { inset: 0; }
    .ct-kc-reel { position: absolute; top: 58px; left: 40px; right: 40px; height: 110px; overflow: hidden; }
    .ct-kc-reel ol { margin: 0; padding: 0; list-style: none; }
    .ct-kc-reel li { display: grid; gap: 10px; align-content: start; height: 110px; }
    .ct-kc-reel small { font: 500 15px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; color: #9198a1; }
    .ct-kc-reel b { display: -webkit-box; overflow: hidden; -webkit-line-clamp: 2; -webkit-box-orient: vertical; font: 700 34px/1.12 var(--display); font-variation-settings: "wght" 700, "wdth" var(--wdth); color: #f0f6fc; }
    .ct-kc-reel b em { font-style: normal; color: var(--ac); }
    .ct-kc-ph { position: absolute; top: 186px; left: 40px; display: grid; gap: 12px; width: 52%; }
    .ct-kc-ph i { height: 10px; border-radius: 5px; background: #30363d; }
    .ct-kc-ph i:last-child { width: 70%; }
    .slide.active.ct-kc[data-step="1"] .ct-kc-reel ol { animation: ct-kc-reel 10s steps(1, end) infinite; }
    @keyframes ct-kc-reel { 25% { transform: translateY(-110px); } 50% { transform: translateY(-220px); } 75% { transform: translateY(-330px); } }
    .ct-kc-prog { position: absolute; left: 0; bottom: 0; width: 100%; height: 6px; background: var(--ac); transform: scaleX(0); transform-origin: left; }
    .slide.active.ct-kc[data-step="1"] .ct-kc-prog { animation: ct-kc-fill 2.5s linear infinite; }
    @keyframes ct-kc-fill { to { transform: scaleX(1); } }
    .ct-kc:is([data-step="2"], [data-step="3"]) .ct-kc-prog { transform: scaleX(1); }
    .slide.active.ct-kc[data-step="3"] .ct-kc-prog { animation: ct-kc-pulse 1s ease-in-out infinite alternate; }
    @keyframes ct-kc-pulse { to { opacity: .35; } }
    .ct-kc-tag { position: absolute; top: 14px; left: 16px; padding: 5px 12px; border-radius: 999px; font: 600 15px/1.2 var(--mono); letter-spacing: .06em; text-transform: uppercase; opacity: 0; transition: opacity .4s; }
    .ct-kc-tag.wait { top: auto; bottom: 16px; left: auto; right: 16px; border: 1px solid #3d444d; color: #c9d1d9; }
    .ct-kc-tag.fast { border: 1px solid #3d444d; background: #151b23e6; color: #c9d1d9; }
    .ct-kc-tag.held { background: var(--ac); color: #0d1117; }
    .ct-kc[data-step="0"] .ct-kc-tag.wait, .ct-kc[data-step="1"] .ct-kc-tag.fast, .ct-kc[data-step="4"] .ct-kc-tag.held { opacity: 1; }
    .ct-kc-dock { position: absolute; top: 12px; right: 12px; display: flex; gap: 6px; padding: 6px; border: 1px solid #3d444d; border-radius: 12px; background: #151b23e6; opacity: 0; transition: opacity .4s; }
    .ct-kc:not([data-step="0"]) .ct-kc-dock { opacity: 1; }
    .ct-kc-dock i { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 8px; color: #8b949e; transition: background .35s, color .35s; }
    .ct-kc-dock svg { width: 22px; height: 22px; }
    .ct-kc:not([data-step="0"]) .ct-kc-dock .k1, .ct-kc:is([data-step="2"], [data-step="3"], [data-step="4"]) .ct-kc-dock .k2,
    .ct-kc:is([data-step="3"], [data-step="4"]) .ct-kc-dock .k3, .ct-kc[data-step="4"] .ct-kc-dock .k4 { background: var(--ac); color: #0d1117; }
    .ct-kc-cc { position: absolute; left: 50%; bottom: 30px; display: grid; gap: 3px; justify-items: start; transform: translateX(-50%); opacity: 0; transition: opacity .4s; }
    .ct-kc-cc span { padding: 1px 10px; background: #000; color: #fff; font: 600 19px/1.35 var(--mono); white-space: pre; }
    .ct-kc:is([data-step="2"], [data-step="3"], [data-step="4"]) .ct-kc-cc { opacity: 1; }
    .slide.active.ct-kc:is([data-step="2"], [data-step="3"]) .ct-kc-cc span:last-child { animation: ct-kc-type 3s steps(30, end) infinite; }
    @keyframes ct-kc-type { from { clip-path: inset(0 100% 0 0); } 70%, to { clip-path: inset(0 0 0 0); } }
    .ct-kc-wave { position: absolute; left: 28px; bottom: 36px; display: flex; gap: 5px; align-items: center; height: 54px; opacity: 0; transition: opacity .4s; }
    .ct-kc-wave i { width: 7px; height: 100%; border-radius: 4px; background: var(--ac); transform: scaleY(.3); }
    .ct-kc:is([data-step="3"], [data-step="4"]) .ct-kc-wave { opacity: 1; }
    .slide.active.ct-kc[data-step="3"] .ct-kc-wave i { animation: ct-kc-wave .9s ease-in-out var(--d, 0s) infinite alternate; }
    @keyframes ct-kc-wave { to { transform: scaleY(1); } }
    .ct-kc-link { display: grid; gap: 10px; justify-items: center; padding: 0 20px; font: 500 18px/1.3 var(--mono); color: #9198a1; text-align: center; }
    .ct-kc-link i { justify-self: stretch; border-top: 3px dashed var(--ac); }
    .ct-kc-link b { font: 700 24px/1.2 var(--sans); color: var(--ac); }
    .ct-kc-pw { overflow: hidden; height: 290px; border: 1px solid #3d444d; border-radius: 14px; background: #0d1117; }
    .ct-kc-pw.on { border-color: var(--ac); }
    .ct-kc-pw > header { display: flex; justify-content: space-between; align-items: center; height: 36px; padding: 0 14px; border-bottom: 1px solid #30363d; background: #151b23; font: 600 15px/1 var(--mono); color: #c9d1d9; }
    .ct-kc-pw > header span { color: #8b949e; }
    .ct-kc-pw > div { display: grid; grid-template-columns: minmax(0, 1fr) 170px; gap: 16px; padding: 14px 16px; }
    .ct-kc-pw small { display: block; margin-bottom: 8px; font: 500 13px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; color: #8b949e; }
    .ct-kc-pw p { display: -webkit-box; overflow: hidden; margin: 0; -webkit-line-clamp: 8; -webkit-box-orient: vertical; font-size: 16px; line-height: 1.4; color: #c9d1d9; }
    .ct-kc-pw .nx { display: grid; align-content: start; height: 96px; padding: 10px; border: 1px solid #3d444d; border-radius: 8px; background: #151b23; font: 700 16px/1.2 var(--display); color: #f0f6fc; }
    .ct-kc-pw .tm { margin-top: 14px; font: 700 30px/1 var(--mono); color: var(--ac); }
    .ct-kc-tl { display: grid; gap: 10px; }
    .ct-kc-tlh { font: 500 18px/1.2 var(--mono); letter-spacing: .1em; text-transform: uppercase; color: #8b949e; }
    .ct-kc-track { position: relative; display: grid; grid-template-columns: 28fr 22fr 28fr 22fr; gap: 0 6px; }
    .ct-kc-seg { display: grid; gap: 10px; align-content: start; }
    .ct-kc-seg > i { display: flex; align-items: center; height: 32px; padding: 0 12px; border-radius: 6px; background: #30363d; font: 600 17px/1 var(--mono); font-style: normal; color: #0d1117; white-space: nowrap; transition: background .4s; }
    .ct-kc-seg.on > i { background: color-mix(in srgb, var(--ac) 50%, #30363d); }
    :is([data-step="1"] [data-at="1"], [data-step="2"] [data-at="2"], [data-step="3"] [data-at="3"], [data-step="4"] [data-at="4"]).ct-kc-seg > i { background: var(--ac); }
    .ct-kc-seg.p > i { background: repeating-linear-gradient(90deg, var(--ac) 0 18px, transparent 18px 28px); }
    .ct-kc-seg > div { display: flex; gap: 10px; align-items: baseline; font-size: 21px; line-height: 1.3; color: #c9d1d9; }
    .ct-kc-seg kbd { flex: none; font-size: 19px; padding: 1px 9px; }
    .ct-kc-idle { position: absolute; inset: 0 0 auto; display: grid; place-items: center; height: 32px; border: 2px dashed #3d444d; border-radius: 6px; background: #0d1117; font: 500 18px/1 var(--mono); color: #c9d1d9; transition: opacity .4s; }
    .ct-kc:not([data-step="0"]) .ct-kc-idle { opacity: 0; }
    .ct-kc-peak { position: absolute; left: 50%; bottom: calc(100% + 12px); padding: 4px 14px; border-radius: 999px; background: var(--ac); color: #0d1117; font: 700 18px/1.2 var(--mono); letter-spacing: .04em; text-transform: uppercase; opacity: 0; transition: opacity .4s; }
    .ct-kc:is([data-step="3"], [data-step="4"]) .ct-kc-peak { opacity: 1; }
    .ct-kc-live { margin: 0; font: 500 16px/1.3 var(--mono); letter-spacing: .06em; text-transform: uppercase; color: #8b949e; }
    @media (prefers-reduced-motion: reduce) {
      .slide.active.ct-kc .ct-kc-reel ol, .slide.active.ct-kc .ct-kc-prog, .slide.active.ct-kc .ct-kc-cc span, .slide.active.ct-kc .ct-kc-wave i { animation: none; }
      .ct-kc-mon, .ct-kc-chrome, .ct-kc-scr, .ct-kc-tag, .ct-kc-dock, .ct-kc-dock i, .ct-kc-cc, .ct-kc-wave, .ct-kc-seg > i, .ct-kc-idle, .ct-kc-peak { transition: none; }
    }
    /* Every slide is two halves (#anatomy-of-a-slide): deck.js | this slide on stage | slides.md, lit field by field */
    .ct-an-body { display: grid; grid-template-columns: 1fr 400px 1fr; gap: 22px 30px; align-items: start; min-height: 0; }
    .ct-an-file { border: 1px solid #30363d; border-radius: 18px; background: #0d1117e8; overflow: hidden; }
    .ct-an-tab { display: flex; justify-content: space-between; align-items: baseline; padding: 12px 20px; border-bottom: 1px solid #30363d; font: 500 20px/1.2 var(--mono); }
    .ct-an-tab b { color: #f0f6fc; font-weight: 600; }
    .ct-an-tab span { color: var(--ac); letter-spacing: .08em; text-transform: uppercase; font-size: 17px; }
    .ct-an-code { margin: 0; padding: 12px 0 14px; font: 400 20px/1.5 var(--mono); color: #8b949e; }
    .ct-an-ln { display: block; padding: 0 16px 0 calc(16px + 2ch); text-indent: -2ch; white-space: pre-wrap; border-left: 4px solid transparent; transition: color .4s, background .4s, border-color .4s; }
    .ct-an-ln b { font-weight: 400; color: inherit; }
    .ct-an-ln.hl { color: #f0f6fc; background: color-mix(in srgb, var(--ac) 16%, transparent); border-left-color: var(--ac); }
    .ct-an-ln.hl b, .ct-an-ln b.hl { color: var(--ac); font-weight: 600; }
    .ct-an[data-step="4"] .ct-an-ln { color: #c9d1d9; }
    .ct-an-t .n, .ct-an:is([data-step="3"], [data-step="4"]) .ct-an-t .o { display: none; }
    .ct-an:is([data-step="3"], [data-step="4"]) .ct-an-t .n { display: inline; }
    .ct-an[data-step="3"] .ct-an-t .n { color: var(--ac); }
    .ct-an-stage { display: grid; gap: 8px; }
    .ct-an-win { border: 1px solid #3d444d; border-radius: 14px; background: #0d1117; overflow: hidden; }
    .ct-an-p { border-radius: 8px; transition: box-shadow .4s, color .4s, opacity .4s; }
    .ct-an-p.hl { box-shadow: 0 0 0 3px var(--ac); }
    .ct-an-url { display: flex; justify-content: space-between; gap: 10px; margin: 6px; padding: 5px 10px; background: #151b23; font: 400 18px/1.3 var(--mono); color: #8b949e; }
    .ct-an-url em { font-style: normal; color: var(--ac); opacity: 0; }
    .ct-an-url.hl { color: #f0f6fc; }
    .ct-an-url.hl em, .ct-an[data-step="4"] .ct-an-url em { opacity: 1; }
    .ct-an-scr { aspect-ratio: 16 / 9; display: grid; align-content: start; gap: 10px; padding: 14px 20px; border-top: 1px solid #30363d;
      background: linear-gradient(160deg, color-mix(in srgb, var(--ac) 14%, #0d1117), #0d1117 70%); }
    .ct-an-kick { justify-self: start; padding: 2px 8px; font: 500 15px/1.3 var(--mono); color: #9198a1; }
    .ct-an-h { padding: 2px 8px; font: 700 26px/1.15 var(--display); font-variation-settings: "wght" 700, "wdth" var(--wdth); color: #f0f6fc; }
    .ct-an-bars { display: grid; gap: 7px; padding: 6px 8px; }
    .ct-an-bars i { height: 9px; border-radius: 5px; background: #3d444d; }
    .ct-an-bars i:nth-child(2) { width: 80%; } .ct-an-bars i:nth-child(3) { width: 55%; }
    .ct-an-dots { justify-self: end; display: flex; gap: 7px; padding: 5px 8px; }
    .ct-an-dots i { width: 11px; height: 11px; border-radius: 50%; background: #3d444d; }
    .ct-an-dots i.on { background: var(--ac); }
    .ct-an-strip { display: grid; grid-template-columns: auto 1fr; gap: 12px; align-items: center; padding: 6px 12px; border: 1px solid #30363d; background: #151b23; font-size: 21px; color: #9198a1; }
    .ct-an-strip > span:last-child { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .ct-an-strip.hl { color: #f0f6fc; }
    .ct-an-strip kbd { font-size: 18px; padding: 1px 9px; }
    .ct-an-commit { grid-column: 1 / -1; display: flex; gap: 24px; align-items: center; padding: 14px 26px; border: 2px dashed var(--ac); border-radius: 16px; font-size: 28px; color: #c9d1d9; }
    .ct-an-commit code { padding: 2px 12px; border-radius: 8px; background: color-mix(in srgb, var(--ac) 22%, transparent); font-size: 24px; }
    .ct-an-commit b { margin-left: auto; color: #f0f6fc; font-weight: 600; }
    /* One prompt loads only the guides it needs (#prompt-the-skill): prompt → SKILL.md → the guides it pulls; data-s lists the steps a part is lit (--on) */
    .ct-ps [data-s] { --on: 0; }
    ${[0, 1, 2, 3, 4].map(k => `.ct-ps[data-step="${k}"] [data-s~="${k}"]`).join(", ")} { --on: 1; }
    .ct-ps-board { position: relative; width: 1640px; height: 470px; }
    .ct-ps-wires { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
    .ct-ps-w { fill: none; stroke: color-mix(in srgb, var(--ac) calc(var(--on) * 100%), #3d444d); stroke-width: 3; stroke-dasharray: 8 10; opacity: calc(.45 + .55 * var(--on)); animation: ct-ps-flow .9s linear infinite; }
    @keyframes ct-ps-flow { to { stroke-dashoffset: calc(-18px * var(--on)); } }
    .ct-ps-lbl { font: 500 18px/1.3 var(--mono); letter-spacing: .08em; text-transform: uppercase; color: #9198a1; }
    .ct-ps-prompt { position: absolute; left: 0; top: 120px; width: 470px; height: 240px; padding: 22px 26px; border-radius: 22px 22px 22px 6px; border: 1px solid #3d444d; background: #151b23e0; }
    .ct-ps-say { position: absolute; left: 26px; right: 16px; top: 58px; display: grid; font: 400 22px/2.2 var(--mono); color: #e6edf3; opacity: var(--on); transition: opacity .4s; }
    .ct-ps-say i { color: #6e7681; font-style: normal; }
    .ct-ps-seg { position: relative; }
    .ct-ps-seg::after { content: attr(data-tag); position: absolute; left: 0; top: calc(100% + 3px); font: 600 14px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; white-space: nowrap; color: var(--ac); opacity: 0; transition: opacity .4s; }
    .ct-ps[data-step="4"] .ct-ps-seg[data-tag] { color: var(--ac); text-decoration: underline 2px; text-underline-offset: 4px; }
    .ct-ps[data-step="4"] .ct-ps-seg[data-tag]::after { opacity: 1; }
    .ct-ps-hub { position: absolute; left: 560px; top: 40px; width: 420px; height: 400px; padding: 24px 28px; display: grid; align-content: start; gap: 10px; border-radius: 22px; border: 2px solid #6e7681; background: #151b23; }
    .ct-ps-hub > b { font: 700 46px/1.1 var(--display); font-variation-settings: "wght" 700, "wdth" var(--wdth); color: #f0f6fc; }
    .ct-ps-hub p { margin: 0; font-size: 22px; line-height: 1.45; color: #8b949e; }
    .ct-ps-route { position: absolute; left: 24px; right: 24px; bottom: 24px; height: 120px; padding: 14px 20px; display: grid; align-content: center; gap: 6px; border-radius: 14px; border: 1px dashed #3d444d; background: #0d1117;
      font-size: 24px; line-height: 1.3; color: #f0f6fc; opacity: var(--on); transition: opacity .4s; }
    .ct-ps-route em { font: 500 17px/1.2 var(--mono); letter-spacing: .08em; text-transform: uppercase; font-style: normal; color: #9198a1; }
    .ct-ps:not([data-step="0"]) .ct-ps-route { border: 2px solid var(--ac); }
    .ct-ps:not([data-step="0"]) .ct-ps-route em { color: var(--ac); }
    .ct-ps-shelf { position: absolute; left: 1070px; top: 8px; }
    .ct-ps-tile { position: absolute; width: 280px; height: 50px; display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 0 14px; border-radius: 12px;
      border: 1px solid color-mix(in srgb, var(--ac) calc(var(--on) * 100%), #30363d); background: color-mix(in srgb, var(--ac) calc(var(--on) * 16%), #0d1117); opacity: calc(.45 + .55 * var(--on)); transition: opacity .4s, border-color .4s, background .4s; }
    .ct-ps-tile.more { border-style: dashed; }
    .ct-ps-tile code { font: 400 19px/1 var(--mono); color: #c9d1d9; white-space: nowrap; }
    .ct-ps-tile span { font: 600 13px/1 var(--mono); letter-spacing: .05em; flex: none; text-transform: uppercase; color: var(--ac); opacity: var(--on); }
    @media (prefers-reduced-motion: reduce) { .ct-ps-w { animation: none; } .ct-ps-say, .ct-ps-route, .ct-ps-tile, .ct-ps-seg::after { transition: none; } }
    .ct-note { margin: 0; font: 400 26px/1.4 var(--sans); color: #9198a1; }
    .ct-note b { color: #e6edf3; font-weight: 600; }
    /* in-slide steps: elements with data-at="k" light up once the step reaches k */
    .ct [data-at] { transition: opacity .45s ease, transform .45s cubic-bezier(.2,.9,.2,1), border-color .45s ease; }
    .ct [data-at]:not(.on) { opacity: .16; transform: translateY(10px); }
    .ct [data-at].on.ct-card { border-color: color-mix(in srgb, var(--ac) 55%, #30363d); }
    @media (prefers-reduced-motion: reduce) { .ct [data-at] { transition: none; } .ct [data-at]:not(.on) { transform: none; } }

    /* title and finale */
    .ct-title { display: grid; grid-template-rows: auto; place-content: center; justify-items: center; text-align: center; gap: 28px; padding: 0 120px 120px; overflow: hidden; }
    .ct-title h1 { position: relative; max-width: 1600px; margin: 0; font: 800 124px/1.08 var(--display); color: #f0f6fc; --lg: #5fed83; }
    .ct-title .kicker { position: relative; color: #8cf2a6; }
    .ct-title p { position: relative; margin: 0; max-width: 1300px; font-size: 34px; color: #c9d1d9; }
    .ct-title-commands { position: relative; display: grid; grid-template-columns: 1.1fr 1fr; gap: 20px; width: min(1500px, 100%); text-align: left; }
    .ct-title-command { display: grid; gap: 12px; padding: 18px 24px; border: 1px solid #3d444d; border-radius: 14px; background: #0d1117e8; }
    .ct-title-command b { color: #8cf2a6; font: 500 18px/1.2 var(--mono); letter-spacing: .1em; }
    .ct-title-command code { color: #e6edf3; font: 400 20px/1.4 var(--mono); overflow-wrap: anywhere; }
    /* Your talk replaces this tutorial (#make-it-yours): live band tiles collapse into one blank slide; the engine side stays */
    .ct-miy { gap: 26px; padding-bottom: 60px; }
    .ct-miy h1 { font-size: 80px; max-width: 1700px; }
    .ct-miy-board { position: relative; display: grid; grid-template-columns: 1000px 520px; gap: 24px; text-align: left; }
    .ct-miy-talk, .ct-miy-stays { position: relative; height: 420px; border: 1px solid #3d444d; border-radius: 18px; background: #0d1117e8; }
    .ct-miy-lbl { position: absolute; left: 28px; top: 20px; font: 600 17px/1.2 var(--mono); letter-spacing: .1em; text-transform: uppercase; color: #8b949e; }
    .ct-miy-lbl b { color: #e6edf3; font-weight: 600; }
    .ct-miy-lbl > span { transition: opacity .4s ease; }
    .ct-miy-lbl .now { position: absolute; left: 0; top: 0; white-space: nowrap; color: #8cf2a6; opacity: 0; }
    .ct-miy:not([data-step="0"]) .ct-miy-lbl .was { opacity: 0; }
    .ct-miy:not([data-step="0"]) .ct-miy-lbl .now { opacity: 1; }
    .ct-miy-field { position: absolute; left: 28px; top: 60px; width: 944px; height: 300px; }
    .ct-miy-row { position: absolute; left: 0; transform: translateY(-50%); font: 500 16px/1 var(--mono); letter-spacing: .06em; text-transform: uppercase; color: #8b949e; transition: opacity .4s ease; }
    .ct-miy-t { position: absolute; border: 1px solid #3d444d; border-radius: 5px; background: #21262d; transition: transform .7s cubic-bezier(.6,0,.3,1) calc(var(--k) * 12ms), opacity .5s ease calc(.2s + var(--k) * 12ms); }
    .ct-miy-t.hd { background: #30363d; }
    .ct-miy-t.me { border: 2px solid #e6edf3; }
    .ct-miy:not([data-step="0"]) .ct-miy-row { opacity: 0; }
    .ct-miy:not([data-step="0"]) .ct-miy-t { transform: translate(var(--dx), var(--dy)) scale(.2); opacity: 0; }
    .ct-miy-blank { position: absolute; left: 500px; top: 210px; width: 400px; height: 225px; display: grid; align-content: center; justify-items: center; gap: 12px;
      border: 2px solid #8cf2a6; border-radius: 12px; background: #0d1117; transform: translate(-50%, -50%) scale(.3); opacity: 0; transition: transform .6s cubic-bezier(.2,.9,.2,1) .5s, opacity .4s ease .5s; }
    .ct-miy-blank span { font: 500 15px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; color: #8b949e; }
    .ct-miy-blank strong { font: 700 34px/1.1 var(--display); color: #5fed83; opacity: 0; transition: opacity .4s ease; }
    .ct-miy:not([data-step="0"]) .ct-miy-blank { transform: translate(-50%, -50%); opacity: 1; }
    .ct-miy[data-step="2"] .ct-miy-blank strong, .ct-miy[data-step="3"] .ct-miy-blank strong { opacity: 1; transition-delay: 1.5s; }
    .ct-miy-talk .ct-miy-note { position: absolute; left: 28px; right: 28px; bottom: 22px; text-align: center; }
    .ct-miy .ct-miy-note { margin: 0; max-width: none; font: 400 23px/1.35 var(--sans); color: #c9d1d9; }
    .ct-miy .ct-miy-note b { color: #e6edf3; font-weight: 600; }
    .ct-miy-stays { display: grid; align-content: start; gap: 12px; padding: 60px 28px 20px; }
    .ct-miy-keep { display: grid; gap: 2px; padding: 10px 18px; border: 1px solid #30363d; border-radius: 12px; background: #161b22; }
    .ct-miy-keep code { font: 500 24px/1.2 var(--mono); color: #e6edf3; }
    .ct-miy-keep span { font: 400 20px/1.3 var(--sans); color: #8b949e; }
    .ct-miy-stays .ct-miy-note { margin-top: 4px; font-size: 21px; }
    .ct .ct-miy-prompt:not(.on) { opacity: 0; transform: none; }
    .ct-miy-prompt { position: relative; width: 1544px; box-sizing: border-box; text-align: left; font-size: 27px; padding: 20px 28px; }
    .ct-miy-type { display: inline-block; }
    .ct-miy-prompt.on .ct-miy-type { animation: ct-miy-type 1.3s steps(var(--n), end) .15s both; }
    .ct-miy.snap .ct-miy-type, html.motion-off .ct-miy-type { animation: none !important; }
    .ct-miy.snap :is(.ct-miy-t, .ct-miy-blank, .ct-miy-blank strong, .ct-miy-row) { transition: none !important; }
    @keyframes ct-miy-type { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } }
    @media (prefers-reduced-motion: reduce) { .ct-miy-type { animation: none !important; } .ct-miy :is(.ct-miy-t, .ct-miy-blank, .ct-miy-blank strong, .ct-miy-row, .ct-miy-lbl > span) { transition: none; } }

    /* The deck is a grid (#bands-lines-and-columns): a live map of this deck; → threads one band, ↓ and ↑ hop between bands, ↓ ladders the deck */
    .ct-blc-body { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 40px; align-items: start; min-height: 0; }
    .ct-blc-map { position: relative; display: grid; gap: 24px; align-content: start; padding: 22px 34px 22px 26px; border-radius: 22px; background: #0d1117d0; border: 1px solid #30363d; }
    .ct-blc-row { z-index: 1; display: grid; grid-template-columns: 280px auto; gap: 28px; align-items: start; }
    .ct-blc-row > span { font: 500 22px/52px var(--mono); color: #8b949e; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .ct-blc-row.cur > span { color: #f0f6fc; }
    .ct-blc-line { display: flex; gap: 14px; align-items: flex-start; }
    .ct-blc-col { display: grid; gap: 6px; justify-items: center; }
    .ct-blc-c { display: block; width: 52px; height: 52px; border-radius: 10px; background: #30363d; transition: background .4s, box-shadow .4s, opacity .4s; }
    .ct-blc-c.hd { background: #0d1117; box-shadow: inset 0 0 0 3px #3d444d; }
    .ct-blc-c.kid { width: 34px; height: 34px; border-radius: 7px; }
    .ct-blc-c.me { background: #cae8ff; box-shadow: 0 0 0 5px #79c0ff55; }
    .ct-blc:is([data-step="2"], [data-step="3"]) .ct-blc-c.skip { opacity: .3; }
    .ct-blc[data-step="4"] .ct-blc-c.lad { box-shadow: inset 0 0 0 4px var(--ac); }
    .ct-blc-svg { position: absolute; left: 0; top: 0; z-index: 0; overflow: visible; pointer-events: none; }
    .ct-blc-svg path { fill: none; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }
    .ct-blc-svg .ln { stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset .9s cubic-bezier(.4,0,.2,1), opacity .4s; }
    .ct-blc-svg .tip { opacity: 0; transition: opacity .25s .7s; }
    .ct-blc-svg g.on .ln { stroke-dashoffset: 0; }
    .ct-blc-svg g.on .tip { opacity: 1; }
    .ct-blc-svg .r path { stroke: #e6edf3; }
    .ct-blc-svg :is(.d, .u, .lad) path { stroke: var(--ac); }
    .ct-blc-svg .snake path { stroke: #6e7681; stroke-width: 3; }
    .ct-blc[data-step="2"] .ct-blc-svg .r, .ct-blc[data-step="3"] .ct-blc-svg :is(.r, .d) { opacity: .3; }
    .ct-blc[data-step="4"] .ct-blc-svg :is(.r, .d, .u) { opacity: 0; }
    .ct-blc :is(g, .ct-blc-k, .ct-blc-peak)[data-at]:not(.on) { opacity: 0; transform: none; }
    .ct-blc-rail { display: grid; gap: 18px; align-content: start; }
    .ct-blc-legend { display: flex; flex-wrap: wrap; gap: 10px 22px; font: 400 21px/1 var(--mono); color: #8b949e; }
    .ct-blc-legend span { display: inline-flex; gap: 10px; align-items: center; }
    .ct-blc-legend .ct-blc-c { width: 24px; height: 24px; border-radius: 6px; box-shadow: none; }
    .ct-blc-legend .ct-blc-c.hd { box-shadow: inset 0 0 0 2px #3d444d; }
    .ct-blc-legend .ct-blc-c.kid { width: 16px; height: 16px; border-radius: 4px; }
    .ct-blc-k { display: grid; grid-template-columns: 64px 1fr; gap: 18px; align-items: start; padding-top: 16px; border-top: 1px solid #30363d; }
    .ct-blc-k kbd { font-size: 30px; }
    .ct-blc-k p { margin: 0; font-size: 28px; line-height: 1.3; color: #c9d1d9; }
    .ct-blc-k p b { color: #f0f6fc; font-weight: 600; }
    .ct-blc-k small { display: block; margin-top: 6px; font-size: 21px; color: #8b949e; }
    .ct-blc-k.d kbd, .ct-blc-k.u kbd { border-color: var(--ac); color: var(--ac); }
    .ct-blc-peak { display: grid; grid-template-columns: auto 1fr; gap: 6px 18px; align-items: baseline; padding: 20px 26px; border-radius: 18px;
      background: #151b23e0; border: 1px solid color-mix(in srgb, var(--ac) 55%, #30363d); }
    .ct-blc-peak b { font: 700 54px/1 var(--display); font-variation-settings: "wght" 700, "wdth" var(--wdth); color: var(--ac); white-space: nowrap; }
    .ct-blc-peak b.r { color: #8b949e; }
    .ct-blc-peak span { font-size: 26px; color: #c9d1d9; }
    @media (prefers-reduced-motion: reduce) { .ct-blc-svg :is(.ln, .tip), .ct-blc-c { transition: none; } }

    /* → finishes a slide's steps (#steps-before-slides): two press filmstrips of a two-step mini slide beside the onNext() that answers each press */
    .ct-sbs-body { display: grid; grid-template-columns: 1012px minmax(0, 1fr); gap: 56px; align-items: start; min-height: 0; }
    .ct-sbs-strips { display: grid; gap: 34px; align-content: start; }
    .ct-sbs-lane { display: grid; gap: 14px; }
    .ct-sbs-lab { display: flex; gap: 10px; align-items: center; font: 500 22px/1.2 var(--mono); color: #8b949e; }
    .ct-sbs-lab kbd { font-size: 22px; }
    .ct-sbs-lane.jump .ct-sbs-lab { color: var(--ac); }
    .ct-sbs-lane.jump .ct-sbs-lab kbd { border-color: var(--ac); color: var(--ac); }
    .ct-sbs-film { position: relative; display: grid; grid-template-columns: repeat(3, 196px 76px) 196px; align-items: start; }
    .ct-sbs-go { height: 150px; display: grid; place-items: center; font: 500 40px/1 var(--mono); color: #6e7681; }
    .ct-sbs-cell { display: grid; gap: 10px; justify-items: center; }
    .ct-sbs-cell > span { font: 500 20px/1.2 var(--mono); color: #8b949e; white-space: nowrap; }
    .ct-sbs-f { position: relative; width: 196px; height: 150px; display: grid; grid-template-rows: auto 1fr auto; gap: 12px; padding: 14px 16px 12px; border: 2px solid #30363d; border-radius: 14px; background: #151b23; transition: border-color .45s, box-shadow .45s, opacity .45s; }
    .ct-sbs-f .t { width: 70%; height: 12px; border-radius: 6px; background: #8b949e; }
    .ct-sbs-f .b { display: flex; gap: 8px; }
    .ct-sbs-f .b i { flex: 1; border-radius: 6px; border: 2px dashed #3d444d; }
    .ct-sbs-f .b i.d { border: 0; background: #3d444d; }
    .ct-sbs-f .p { display: flex; gap: 8px; justify-content: center; }
    .ct-sbs-f .p i { width: 12px; height: 12px; border-radius: 999px; box-shadow: inset 0 0 0 2px #6e7681; }
    .ct-sbs-f .p i.d { background: #e6edf3; box-shadow: none; }
    .ct-sbs-f.next { place-content: center; justify-items: center; grid-template-rows: auto; background: #0d1117; }
    .ct-sbs-f.next b { font: 700 28px/1.1 var(--display); font-variation-settings: "wght" 700, "wdth" var(--wdth); color: #f0f6fc; text-align: center; }
    .ct-sbs-f.ghost { border-style: dashed; background: transparent; opacity: .55; }
    .ct-sbs:is([data-step="0"]) .ct-sbs-f[data-k="0"], .ct-sbs[data-step="1"] .ct-sbs-f[data-k="1"], .ct-sbs[data-step="2"] .ct-sbs-f[data-k="2"], .ct-sbs[data-step="3"] .ct-sbs-f[data-k="3"],
      .ct-sbs:is([data-step="4"], [data-step="5"]) .ct-sbs-lane.jump .ct-sbs-f.next { border-color: var(--ac); box-shadow: 0 0 0 5px color-mix(in srgb, var(--ac) 30%, transparent); }
    .ct-sbs [data-at]:not(.on) { opacity: 0; transform: none; }
    .ct-sbs[data-step="4"] .ct-sbs-lane:not(.jump) { opacity: .45; }
    .ct-sbs-lane { transition: opacity .45s; }
    .ct-sbs-arc { position: absolute; left: 0; top: 0; width: 1012px; height: 150px; overflow: visible; pointer-events: none; }
    .ct-sbs-arc path { fill: none; stroke: var(--ac); stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }
    .ct-sbs-cell .skip { color: var(--ac); }
    .ct-sbs-side { display: grid; gap: 22px; align-content: start; }
    .ct-sbs-code { position: relative; font-size: 26px; line-height: 1.6; }
    .ct-sbs-code > span:not(.ct-sbs-stamp) { display: block; margin: 0 -14px; padding: 0 14px; border-radius: 8px; transition: background .4s, color .4s; }
    .ct-sbs:is([data-step="1"], [data-step="2"]) .ct-sbs-code .y, .ct-sbs[data-step="3"] .ct-sbs-code .n { background: color-mix(in srgb, var(--ac) 22%, transparent); color: #f0f6fc; }
    .ct-sbs[data-step="4"] .ct-sbs-code > span:not(.ct-sbs-stamp) { opacity: .35; }
    .ct-sbs-stamp { position: absolute; right: 20px; bottom: 14px; padding: 8px 16px; border: 3px solid var(--ac); border-radius: 10px; background: #0d1117; color: var(--ac);
      font: 700 26px/1.2 var(--mono); transform: rotate(-6deg); opacity: 0; transition: opacity .35s; }
    .ct-sbs[data-step="4"] .ct-sbs-stamp { opacity: 1; }
    .ct-sbs-say { display: grid; min-height: 84px; padding: 16px 22px; border-radius: 16px; background: #151b23e0; border: 1px solid color-mix(in srgb, var(--ac) 55%, #30363d); }
    .ct-sbs-say > span { grid-area: 1 / 1; font-size: 28px; line-height: 1.3; color: #c9d1d9; opacity: 0; transition: opacity .35s; }
    .ct-sbs-say b { color: var(--ac); font-weight: 600; }
    .ct-sbs[data-step="0"] .ct-sbs-say .s0, .ct-sbs[data-step="5"] .ct-sbs-say .s5, .ct-sbs:is([data-step="1"], [data-step="2"]) .ct-sbs-say .s1,
      .ct-sbs[data-step="3"] .ct-sbs-say .s3, .ct-sbs[data-step="4"] .ct-sbs-say .s4 { opacity: 1; }
    .ct-sbs-back { display: grid; gap: 12px; padding-top: 18px; border-top: 1px solid #30363d; font-size: 26px; line-height: 1.3; color: #c9d1d9; }
    .ct-sbs-back p { margin: 0; display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
    .ct-sbs-back kbd { font-size: 22px; }
    @media (prefers-reduced-motion: reduce) { .ct-sbs-f, .ct-sbs-lane, .ct-sbs-code > span, .ct-sbs-say > span { transition: none; } }

    /* Hang examples below (#columns-hold-examples): the band's live main line; the example drops into a column, then the line closes up */
    .ct-chx-board { position: relative; width: 1640px; height: 440px; }
    .ct-chx-row { position: absolute; left: 0; font: 500 20px/1.2 var(--mono); letter-spacing: .08em; text-transform: uppercase; color: #8b949e; }
    .ct-chx-row.r1 { top: 0; } .ct-chx-row.r2 { top: 330px; width: 380px; }
    .ct-chx-track { position: absolute; left: 190px; top: 113px; width: 1260px; height: 4px; background: #3d444d; transition: width .6s cubic-bezier(.2,.9,.2,1), background .45s; }
    .ct-chx-slot { position: absolute; left: 840px; top: 40px; width: 380px; height: 150px; border: 2px dashed #3d444d; border-radius: 16px; opacity: 0; transition: opacity .45s; }
    .ct-chx-tile { position: absolute; top: 40px; width: 380px; height: 150px; display: grid; grid-template-rows: auto 1fr; gap: 8px; padding: 16px 22px; border: 2px solid #30363d; border-radius: 16px; background: #151b23;
      transition: transform .6s cubic-bezier(.2,.9,.2,1), border-color .45s; }
    .ct-chx-tile.prev { left: 0; } .ct-chx-tile.pat { left: 420px; border-color: var(--ac); background: #0c2d6b; } .ct-chx-tile.ex { left: 840px; } .ct-chx-tile.next { left: 1260px; }
    .ct-chx-tile .ct-lbl { font: 500 18px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; color: #8b949e; }
    .ct-chx-tile.pat .ct-lbl { color: var(--ac); }
    .ct-chx-h { font: 600 25px/1.2 var(--sans); color: #e6edf3; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
    .ct-chx-chip { position: absolute; right: 12px; top: -19px; padding: 3px 10px; border: 2px solid var(--ac); border-radius: 10px; background: #0d1117; font: 500 19px/1.2 var(--mono); color: var(--ac); white-space: nowrap; }
    .ct-chx-n { position: absolute; right: 18px; bottom: -19px; padding: 4px 12px; border-radius: 10px; background: var(--ac); font: 700 21px/1.2 var(--mono); color: #0d1117; }
    .ct-chx-drop { position: absolute; left: 610px; top: 190px; width: 4px; height: 90px; margin-left: -2px; background: var(--ac); }
    .ct-chx-drop kbd { position: absolute; left: 22px; top: 50%; transform: translateY(-50%); }
    .ct-chx-peak { position: absolute; left: 1260px; top: 40px; width: 380px; height: 150px; display: grid; align-content: center; gap: 8px; padding: 0 8px; }
    .ct-chx-peak b { font: 700 34px/1.15 var(--display); font-variation-settings: "wght" 700, "wdth" var(--wdth); color: var(--ac); }
    .ct-chx-peak span { font-size: 24px; line-height: 1.35; color: #c9d1d9; }
    .ct-chx-out { position: absolute; left: 840px; top: 260px; width: 800px; display: grid; grid-template-columns: auto 1fr; gap: 10px 24px; align-items: baseline; padding: 22px 30px;
      border: 1px solid color-mix(in srgb, var(--ac) 55%, #30363d); border-radius: 18px; background: #151b23e0; font-size: 27px; color: #c9d1d9; }
    .ct-chx-out b { font: 500 20px/1.2 var(--mono); letter-spacing: .08em; text-transform: uppercase; color: var(--ac); }
    .ct-chx :is(.ct-chx-chip, .ct-chx-n, .ct-chx-drop, .ct-chx-peak)[data-at]:not(.on) { opacity: 0; transform: none; }
    .ct-chx:is([data-step="2"], [data-step="3"], [data-step="4"]) .ct-chx-slot { opacity: 1; }
    .ct-chx:is([data-step="2"], [data-step="3"], [data-step="4"]) .ct-chx-tile.ex { transform: translate(-420px, 240px); border-color: var(--ac); }
    .ct-chx:is([data-step="3"], [data-step="4"]) .ct-chx-tile.next { transform: translateX(-420px); }
    .ct-chx:is([data-step="3"], [data-step="4"]) .ct-chx-track { width: 840px; background: var(--ac); }
    @media (prefers-reduced-motion: reduce) { .ct-chx :is(.ct-chx-track, .ct-chx-tile, .ct-chx-slot) { transition: none; } }

    /* Column example: live crop of the grid around this slide, exits drawn one by one, then kiosk's route along the main line */
    .ct-cx-body { display: grid; gap: 22px; align-content: start; min-height: 0; }
    .ct-cx-map { position: relative; width: 1640px; height: 396px; }
    .ct-cx-svg { position: absolute; left: 0; top: 0; width: 1640px; height: 360px; overflow: visible; }
    .ct-cx-svg path { fill: none; stroke: var(--ac); stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; transition: stroke .45s; }
    .ct-cx-kiosk path { stroke: #e3b341; }
    .ct-cx-kiosk .ln { stroke-dasharray: 2 16; }
    .ct-cx :is(g, .ct-cx-k, i)[data-at]:not(.on) { opacity: 0; transform: none; }
    .ct-cx-row { position: absolute; left: 0; width: 200px; display: grid; gap: 4px; transform: translateY(-50%); font: 500 20px/1.2 var(--mono); letter-spacing: .08em; text-transform: uppercase; color: #8b949e; }
    .ct-cx-row.r1 { top: 74px; } .ct-cx-row.r2 { top: 294px; }
    .ct-cx-row i { font: italic 400 20px/1.25 var(--sans); letter-spacing: 0; text-transform: none; color: #e3b341; }
    .ct-cx-tile { position: absolute; width: 368px; height: 116px; display: grid; grid-template-rows: auto 1fr; gap: 6px; padding: 14px 20px; border: 2px solid #30363d; border-radius: 16px; background: #151b23; transition: border-color .45s, opacity .45s; }
    .ct-cx-tile.prev { left: 236px; top: 16px; } .ct-cx-tile.pat { left: 746px; top: 16px; } .ct-cx-tile.next { left: 1256px; top: 16px; } .ct-cx-tile.here { left: 746px; top: 236px; }
    .ct-cx-tile .ct-lbl { font: 500 18px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; color: #8b949e; }
    .ct-cx-h { font: 600 26px/1.2 var(--sans); color: #e6edf3; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    .ct-cx-tile.here { border-color: var(--ac); background: #0c2d6b; }
    .ct-cx-tile.here .ct-lbl { color: var(--ac); }
    .ct-cx-skip { position: absolute; left: 0; right: 0; top: calc(100% + 8px); text-align: center; font: italic 400 22px/1.2 var(--sans); color: #e3b341; }
    .ct-cx[data-step="1"] .ct-cx-tile.pat, .ct-cx[data-step="2"] .ct-cx-tile:is(.prev, .next) { border-color: var(--ac); }
    .ct-cx-k { position: absolute; display: flex; gap: 8px; }
    .ct-cx-k.up { left: 954px; top: 164px; } .ct-cx-k.left { left: 330px; top: 180px; } .ct-cx-k.right { left: 1474px; top: 180px; }
    .ct-cx:is([data-step="3"], [data-step="4"]) .ct-cx-exit path { stroke: #3d444d; }
    .ct-cx:is([data-step="3"], [data-step="4"]) .ct-cx-k { opacity: .4; }
    .ct-cx:is([data-step="3"], [data-step="4"]) .ct-cx-tile:not(.here) { border-color: #e3b341; }
    .ct-cx:is([data-step="3"], [data-step="4"]) .ct-cx-tile.here { border-style: dashed; background: #151b23; }
    .ct-cx-out { margin: 0; font-size: 32px; color: #c9d1d9; }

    /* Find any slide by name: live deck strip, three journey cards, an inserted tile shifts numbers but not ids */
    .ct-sml { gap: 36px; }
    .ct-sml-body { display: grid; gap: 26px; align-content: start; min-height: 0; }
    .ct-sml-strip { display: flex; gap: 16px; min-height: 150px; }
    .ct-sml-tile { flex: 1 1 0; min-width: 0; display: grid; grid-template-rows: auto 1fr auto; gap: 8px; padding: 16px 20px; border: 1px solid #30363d; border-radius: 16px; background: #151b23e0;
      transition: flex-grow .6s cubic-bezier(.65,0,.35,1), opacity .5s, padding .6s, margin .6s, border-color .4s, background .4s; }
    .ct-sml-tile.new { flex-grow: 0; padding-inline: 0; margin-right: -16px; border-width: 0; opacity: 0; overflow: hidden; border-style: dashed; }
    .ct-sml-n { font: 600 26px/1 var(--mono); color: #8b949e; white-space: nowrap; }
    .ct-sml-n s { text-decoration: none; }
    .ct-sml-n span { display: none; margin-left: 12px; color: #f0f6fc; }
    .ct-sml-t { font: 600 22px/1.25 var(--sans); color: #c9d1d9; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    .ct-sml-tile code { font-size: 18px; color: #8b949e; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .ct-sml:not([data-step="0"]) .ct-sml-tile.me { border-color: var(--ac); background: #0c2d6b80; }
    .ct-sml:not([data-step="0"]):not([data-step="1"]) .ct-sml-tile.me code { color: var(--ac); }
    .ct-sml:is([data-step="3"], [data-step="4"]) .ct-sml-tile.new { flex-grow: 1; padding-inline: 20px; margin-right: 0; border-width: 2px; border-color: #6e7681; opacity: 1; }
    .ct-sml:is([data-step="3"], [data-step="4"]) .ct-sml-n s { text-decoration: line-through; opacity: .6; }
    .ct-sml:is([data-step="3"], [data-step="4"]) .ct-sml-n span { display: inline; }
    .ct-sml-steps { display: grid; grid-template-columns: 1fr 1fr 1.1fr; gap: 24px; align-items: stretch; }
    .ct-sml-steps .ct-card { padding: 22px 28px; gap: 16px; }
    .ct-sml-q { display: flex; gap: 14px; align-items: center; padding: 10px 14px; border: 1px solid #3d444d; border-radius: 12px; background: #0d1117; font: 400 24px/1.3 var(--mono); color: #f0f6fc; min-width: 0; }
    .ct-sml-q > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .ct-sml-q i { display: inline-block; width: 3px; height: 1.1em; margin-left: 2px; vertical-align: -3px; background: var(--ac); }
    .ct-sml-url { color: var(--ac); font-size: 21px; }
    .ct-sml-hit { display: flex; gap: 14px; align-items: center; padding: 8px 14px; border-radius: 12px; background: #0c2d6b80; font-size: 24px; color: #f0f6fc; white-space: nowrap; overflow: hidden; }
    .ct-sml-hit mark { background: none; color: var(--ac); font-weight: 700; }
    .ct-sml-hit > span:first-child, .ct-sml-link > span:first-child { font: 600 24px/1 var(--mono); color: #8b949e; }
    .ct-sml-steps .ct-note { font-size: 22px; }
    .ct-sml-steps .ct-note kbd { font-size: 18px; padding: 1px 8px; }
    .ct-sml-link { display: grid; grid-template-columns: 28px auto 1fr; gap: 12px; align-items: baseline; font-size: 24px; color: #9198a1; }
    .ct-sml-link code { font-size: 22px; }
    .ct-sml-link.bad code { color: #8b949e; text-decoration: line-through; }
    .ct-sml-link.ok { grid-template-columns: 28px 1fr; }
    .ct-sml-link.ok > span:last-child { grid-column: 2; }
    .ct-sml-link.ok, .ct-sml-link.ok b, .ct-sml-link.ok > span:first-child { color: var(--ac); }
    .ct-sml-link b { color: #e6edf3; }
    .ct-sml-out { margin: 0; font-size: 28px; color: #9198a1; }
    .ct-sml-out em { font-style: normal; font-weight: 700; color: var(--ac); }
    @media (prefers-reduced-motion: reduce) { .ct-sml-tile { transition: none; } }

    /* stacked tiers (Prompt the skill) */
    .ct-tiers { display: grid; gap: 18px; }
    .ct-tier { display: grid; grid-template-columns: 300px 1fr; gap: 28px; align-items: center; padding: 22px 30px; border-radius: 20px; background: #151b23e0; border: 1px solid #30363d; }
    .ct-tier .ct-lbl { font: 500 21px/1.3 var(--mono); letter-spacing: .08em; text-transform: uppercase; color: var(--ac); }
    .ct-tier b { display: block; font: 700 32px/1.2 var(--display); font-variation-settings: "wght" 700, "wdth" var(--wdth); color: #f0f6fc; margin-top: 6px; letter-spacing: 0; text-transform: none; }
    .ct-chips { display: flex; flex-wrap: wrap; gap: 10px; }
    .ct-chips span { padding: 6px 14px; border-radius: 999px; border: 1px solid #3d444d; background: #0d1117; font: 400 22px/1.3 var(--mono); color: #c9d1d9; }
    .ct-chips span b { display: inline; font: inherit; color: var(--ac); margin: 0; }
    /* A changed caption mutes its old recording (#how-the-voice-works): captions → recorded table → V; one edit flips the hash */
    .ct-vo-body { display: grid; gap: 22px; align-content: start; min-height: 0; }
    .ct-vo { display: grid; grid-template-columns: minmax(0, 1.3fr) 84px minmax(0, 1.1fr) 84px minmax(0, 1fr); align-items: stretch; }
    .ct-vo-col { display: grid; gap: 14px; align-content: start; padding: 24px 26px; border-radius: 22px; background: #151b23e0; border: 1px solid #30363d; }
    .ct-vo-col .ct-lbl { font: 500 19px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; color: #9198a1; }
    .ct-vo-arr { display: grid; justify-items: center; align-self: center; gap: 6px; font: 700 40px/1 var(--mono); color: var(--ac); }
    .ct-vo-arr small { font: 500 15px/1.2 var(--mono); color: #9198a1; text-align: center; }
    .ct-vo-lines { margin: 0; padding: 0; list-style: none; display: grid; gap: 10px; }
    .ct-vo-lines li { display: grid; grid-template-columns: 30px 1fr; gap: 10px; font-size: 22px; line-height: 1.35; color: #c9d1d9; }
    .ct-vo-lines li i { font: 600 17px/1.9 var(--mono); font-style: normal; color: #8b949e; }
    .ct-vo-lines ins, .ct-vo-lines del { text-decoration: none; }
    .ct-vo-lines ins { display: none; }
    .ct-vo.edit .ct-vo-lines li.ed { color: #f0f6fc; }
    .ct-vo.edit .ct-vo-lines del { color: #8b949e; text-decoration: line-through; margin-right: .3em; }
    .ct-vo.edit .ct-vo-lines ins { display: inline; color: var(--ac); font-weight: 700; border-bottom: 2px solid var(--ac); }
    .ct-vo-hash { display: flex; align-items: baseline; gap: 12px; padding: 10px 16px; border-radius: 12px; background: #0d1117; border: 1px solid #3d444d; }
    .ct-vo-hash small, .ct-vo-gate small { font: 500 15px/1 var(--mono); color: #9198a1; text-transform: uppercase; letter-spacing: .08em; }
    .ct-vo-hash b, .ct-vo-gate b, .ct-vo-rec b { font: 600 26px/1.2 var(--mono); color: #f0f6fc; transition: color .3s; }
    .ct-vo-tag { display: none; margin-left: auto; padding: 2px 10px; border-radius: 999px; font: 600 15px/1.4 var(--mono); letter-spacing: .06em; text-transform: uppercase; color: #0d1117; background: var(--ac); }
    .ct-vo.edit .ct-vo-hash .ct-vo-tag, .ct-vo.stale .ct-vo-file .ct-vo-tag:not(.ok), .ct-vo.fresh .ct-vo-file .ct-vo-tag.ok { display: inline-block; }
    .ct-vo.edit .ct-vo-hash { border-color: var(--ac); }
    .ct-vo.edit :is(.ct-vo-hash b, .ct-vo-gate span:first-child b), .ct-vo.fresh :is(.ct-vo-rec b, .ct-vo-gate span:last-child b) { color: var(--ac); }
    .ct-vo-rec { padding: 18px 20px; font-size: 22px; }
    .ct-vo-file { display: flex; align-items: center; gap: 8px; padding: 10px 12px; border-radius: 12px; border: 1px solid #3d444d; background: #0d1117; font: 500 15px/1.3 var(--mono); color: #c9d1d9; white-space: nowrap; overflow: hidden; transition: opacity .4s; }
    .ct-vo-file > span:first-child { color: var(--ac); }
    .ct-vo.stale .ct-vo-file { opacity: .55; text-decoration: line-through; }
    .ct-vo.stale .ct-vo-file .ct-vo-tag { text-decoration: none; }
    .ct-vo-ill { margin: 0; font: 400 18px/1.35 var(--sans); color: #8b949e; }
    .ct-vo-gate { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 12px 16px; border-radius: 12px; background: #0d1117; border: 1px solid #3d444d; }
    .ct-vo-gate > span:not(.ct-vo-sign) { display: grid; gap: 6px; }
    .ct-vo-sign { font: 700 40px/1 var(--mono); color: #8b949e; }
    .ct-vo.stale .ct-vo-sign { color: var(--ac); }
    .ct-vo-out { display: grid; gap: 4px; padding: 12px 16px; border-radius: 12px; border: 1px solid #30363d; opacity: .4; transition: opacity .4s, border-color .4s; }
    .ct-vo-out b { font: 700 24px/1.25 var(--display); font-variation-settings: "wght" 700, "wdth" var(--wdth); color: #f0f6fc; }
    .ct-vo-out span { font-size: 19px; line-height: 1.3; color: #9198a1; }
    .ct-vo:not(.stale) .ct-vo-out.rec, .ct-vo.stale .ct-vo-out.tts { opacity: 1; border-color: var(--ac); background: color-mix(in srgb, var(--ac) 10%, transparent); }
    .ct-vo.stale .ct-vo-out.rec b { text-decoration: line-through; }
    .ct-vo-term { padding: 16px 24px; font-size: 21px; }
    @media (prefers-reduced-motion: reduce) { .ct-vo :is(b, .ct-vo-file, .ct-vo-out) { transition: none; } }

    /* live status rows (Kiosk, captions and voice; Design a theme) */
    .ct-live { display: grid; grid-template-columns: 250px 1fr; gap: 10px 22px; font-size: 26px; }
    .ct-live dt { font: 500 21px/1.6 var(--mono); color: #8b949e; text-transform: uppercase; letter-spacing: .06em; }
    .ct-live dd { margin: 0; color: #e6edf3; }
    .ct-steps { display: grid; gap: 18px; counter-reset: ct; }
    .ct-steps > div { display: grid; grid-template-columns: 64px 1fr; gap: 22px; align-items: start; }
    .ct-steps > div::before { counter-increment: ct; content: counter(ct); display: grid; place-items: center; width: 56px; height: 56px; border-radius: 50%;
      border: 2px solid var(--ac); color: var(--ac); font: 700 28px/1 var(--mono); }
    .ct-steps p { margin: 0; font-size: 28px; color: #c9d1d9; }
    .ct-steps p:first-child { color: #f0f6fc; font-weight: 600; }
    .ct-steps .ct-code { margin-top: 10px; font-size: 22px; padding: 14px 20px; }
    /* Showcase: layered checks, animated hand-off, stepped loop and synthetic data story. */
    .ct-demo { min-height: 0; border: 1px solid #3fb95055; border-radius: 24px; background: #0d1117e8; overflow: hidden; }
    .ct-demo-label { color: #8cf2a6; font: 500 20px/1.3 var(--mono); letter-spacing: .08em; text-transform: uppercase; }
    @keyframes ct-orbit-spin { to { transform: rotate(360deg); } }
    /* Three checks wrap every run (#feature-stage): each layer lights as one illustrative packet crosses it. */
    .ct-ly-board { position: relative; display: grid; grid-template-rows: minmax(0, 1fr) auto; gap: 4px; padding: 22px 34px 20px; }
    .ct-ly-board > .ct-demo-label { position: absolute; top: 22px; left: 34px; }
    .ct-ly-svg { width: 100%; height: 100%; min-height: 0; }
    .ct-ly-svg text { font: 400 23px var(--sans); fill: #c9d1d9; }
    .ct-ly-svg .nm { font: 700 25px var(--mono); letter-spacing: .06em; fill: var(--ac); }
    .ct-ly-svg .chip { fill: #151b23; stroke: #3d444d; stroke-width: 2; }
    .ct-ly-svg .chip-t { font: 600 22px var(--mono); letter-spacing: .06em; fill: #e6edf3; }
    .ct-ly-svg .wire { fill: none; stroke: #3d444d; stroke-width: 3; }
    .ct-ly-svg .lead { fill: none; stroke: #6e7681; stroke-width: 2; stroke-dasharray: 3 6; }
    .ct-ly-svg .ring { fill: none; stroke: color-mix(in srgb, var(--ac) 50%, #30363d); stroke-width: 6; }
    .ct-ly-svg .ring.tok { stroke-dasharray: 16 10; }
    .ct-ly-svg .core { fill: #0d2118; stroke: var(--ac); stroke-width: 3; }
    .ct-ly-svg .core-t { font: 700 26px var(--mono); fill: #bfffd1; }
    .ct-ly-svg .flash { fill: none; stroke: var(--ac); stroke-width: 14; opacity: 0; }
    .ct-ly-svg .packet { fill: #f0f6fc; stroke: var(--ac); stroke-width: 5; opacity: 0; }
    :is([data-step="4"], [data-step="5"]) .ct-ly-svg .packet { animation: ct-ly-packet 4.5s linear infinite; }
    :is([data-step="4"], [data-step="5"]) .ct-ly-svg .flash.in { animation: ct-ly-in 4.5s linear infinite; }
    :is([data-step="4"], [data-step="5"]) .ct-ly-svg .flash.tok { animation: ct-ly-tok 4.5s linear infinite; }
    :is([data-step="4"], [data-step="5"]) .ct-ly-svg .flash.run { animation: ct-ly-run 4.5s linear infinite; }
    :is([data-step="4"], [data-step="5"]) .ct-ly-svg .flash.out { animation: ct-ly-out 4.5s linear infinite; }
    /* the packet crosses x = 588, 664, 820, 976 and 1052 at 23.7%, 29.1%, 40%, 51% and 56.3% of the cycle */
    @keyframes ct-ly-packet { 0% { transform: translateX(0); opacity: 0; } 3% { opacity: 1; } 80% { transform: translateX(1140px); opacity: 1; } 86%, 100% { transform: translateX(1140px); opacity: 0; } }
    @keyframes ct-ly-in { 0%, 19% { opacity: 0; } 24% { opacity: .9; } 38%, 100% { opacity: 0; } }
    @keyframes ct-ly-tok { 0%, 25% { opacity: 0; } 30%, 51% { opacity: .9; } 60%, 100% { opacity: 0; } }
    @keyframes ct-ly-run { 0%, 34% { opacity: 0; } 40% { opacity: .9; } 50%, 100% { opacity: 0; } }
    @keyframes ct-ly-out { 0%, 52% { opacity: 0; } 57% { opacity: .9; } 71%, 100% { opacity: 0; } }
    .ct-ly-note { display: flex; gap: 14px; align-items: center; }
    @media (prefers-reduced-motion: reduce) {
      :is([data-step="4"], [data-step="5"]) .ct-ly-svg .packet { animation: none; opacity: 0; }
      :is([data-step="4"], [data-step="5"]) .ct-ly-svg .flash:is(.in, .tok, .run, .out) { animation: none; opacity: .5; }
    }
    .ct-flow-board { padding: 26px 36px 30px; }
    .ct-crew-board { display: grid; grid-template-rows: auto 1fr auto; gap: 26px; padding: 24px 34px 26px; }
    .ct-crw [data-g], .ct-crw .cw-key { transition: filter .6s ease; }
    .ct-crw:is([data-step="0"]) [data-g="1"], .ct-crw:is([data-step="0"], [data-step="1"]) [data-g="2"], .ct-crw:not([data-step="3"]) .cw-key { filter: opacity(0) blur(6px); pointer-events: none; }
    .ct-crw[data-step="2"] [data-g="2"] .cw-host { box-shadow: 0 0 0 2px var(--ac), 0 0 26px -4px var(--ac); }
    .ct-crw-note { margin: 0; font: 600 30px/1.2 var(--sans); color: #c9d1d9; }
    .ct-crw-note b { color: var(--ac); font-weight: 700; }
    .ct-crw-note > span { display: none; }
    ${[0, 1, 2, 3].map(k => `.ct-crw[data-step="${k}"] .ct-crw-note > [data-s="${k}"]`).join(", ")} { display: inline; }
    @media (prefers-reduced-motion: reduce) { .ct-crw [data-g], .ct-crw .cw-key { transition: none; } }
    .ct-flow-svg { display: block; width: 100%; height: 500px; }
    /* Each node carries the lines that prove it (#show-evidence): a live flow beside one layer per step */
    .ct-ev { display: grid; grid-template-columns: 600px minmax(0, 1fr); gap: 40px; align-items: start; min-height: 0; }
    .ct-ev-flow { position: relative; display: grid; gap: 6px; padding: 22px 30px 16px; transition: opacity .45s ease, filter .45s ease; }
    .ct-flow-svg.ct-ev-svg { height: auto; aspect-ratio: 600 / 500; overflow: visible; }
    .ct-ev-svg .ct-ev-pk { fill: #bfffd1; animation: ct-ev-pk 1.6s ease-in-out infinite; }
    .ct-ev-svg .ct-ev-pk + .ct-ev-pk { animation-delay: -.8s; }
    @keyframes ct-ev-pk { 0% { transform: translateY(0); opacity: 0; } 20%, 80% { opacity: 1; } 100% { transform: translateY(58px); opacity: 0; } }
    .ct-ev-s[data-step="2"] .ct-ev-pk { animation-play-state: paused; }
    .ct-ev-svg :is(.ct-ev-ask, .ct-ev-tie, .ct-ev-ring) { opacity: 0; transition: opacity .45s ease; pointer-events: none; }
    .ct-ev-svg .ct-ev-ask path { fill: none; stroke: #8b949e; stroke-width: 2; stroke-dasharray: 6 8; }
    .ct-ev-svg .ct-ev-ask text { fill: #8b949e; font: 700 30px var(--mono); }
    .ct-ev-svg .ct-ev-tie path { fill: none; stroke: var(--ac); stroke-width: 3; stroke-dasharray: 10 7; }
    .ct-ev-svg .ct-ev-tie .tip { stroke-dasharray: none; stroke-linejoin: round; }
    .ct-ev-svg .ct-ev-ring { fill: none; stroke: var(--ac); stroke-width: 4; }
    .ct-ev-s[data-step="0"] .ct-ev-ask, .ct-ev-s:is([data-step="1"], [data-step="2"]) .ct-ev-tie, .ct-ev-s[data-step="3"] .ct-ev-ring { opacity: 1; }
    .ct-ev-old, .ct-ev-held { position: absolute; top: 16px; right: 20px; padding: 6px 16px; border-radius: 12px; font: 600 20px/1.3 var(--mono); opacity: 0; transition: opacity .45s ease; }
    .ct-ev-old { border: 1px solid #3d444d; background: #151b23; color: #c9d1d9; }
    .ct-ev-held { border: 1px solid var(--ac); color: var(--ac); }
    .ct-ev-s[data-step="0"] .ct-ev-old, .ct-ev-s[data-step="2"] .ct-ev-held { opacity: 1; }
    .ct-ev-s[data-step="2"] .ct-ev-flow { opacity: .5; filter: saturate(.4); }
    .ct-ev-stage { position: relative; min-height: 0; height: 100%; }
    .ct-ev-l { position: absolute; inset: 0 0 auto; display: grid; gap: 24px; align-content: start; opacity: 0; visibility: hidden; transform: translateY(16px);
      transition: opacity .45s ease, transform .45s cubic-bezier(.2,.9,.2,1), visibility 0s .45s; }
    .ct-ev-l[data-s="2"] { transform: translateY(80px); }
    ${[0, 1, 2, 3].map(k => `.ct-ev-s[data-step="${k}"] .ct-ev-l[data-s="${k}"]`).join(", ")} { opacity: 1; visibility: visible; transform: none; transition-delay: 0s; }
    .ct-ev-l .ct-lbl { font: 500 20px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; color: #9198a1; }
    .ct-ev-big { margin: 0; font: 600 40px/1.3 var(--sans); color: #c9d1d9; }
    .ct-ev-big b { color: var(--ac); }
    .ct-ev-pills { display: flex; flex-wrap: wrap; gap: 14px; }
    .ct-ev-pills span { padding: 8px 18px; border-radius: 999px; border: 1px solid #3d444d; font-size: 24px; color: #c9d1d9; }
    .ct-ev-pills b { color: var(--ac); font-weight: 600; }
    .ct-ev-panel { display: grid; gap: 12px; padding: 22px 32px 26px; border-radius: 22px; background: #0d1117; border: 1px solid var(--ac); box-shadow: 0 30px 80px -24px #000, 0 0 40px -12px var(--ac); }
    .ct-ev-bar { display: flex; justify-content: space-between; align-items: center; font: 500 19px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; color: #9198a1; }
    .ct-ev-x { padding: 6px 14px; border: 1px solid #3d444d; border-radius: 10px; color: #f0f6fc; letter-spacing: 0; text-transform: none; }
    .ct-ev-panel h3 { margin: 0; font: 700 36px/1.2 var(--display); font-variation-settings: "wght" 700, "wdth" var(--wdth); color: #f0f6fc; }
    .ct-ev-f { margin: 0; font: 400 20px/1.3 var(--mono); color: #9198a1; }
    .ct-ev-code { margin: 0; display: grid; padding: 10px 0; border-radius: 14px; background: #151b23; font: 400 26px/1.6 var(--mono); }
    .ct-ev-code > * { display: grid; grid-template-columns: 52px 34px 1fr; padding: 0 20px; white-space: pre; color: #c9d1d9; background: none; }
    .ct-ev-code i { font-style: normal; color: #6e7681; text-align: right; padding-right: 12px; }
    .ct-ev-code u { text-decoration: none; color: var(--ac); }
    .ct-ev-code mark { background: color-mix(in srgb, var(--ac) 16%, transparent); color: #f0f6fc; box-shadow: inset 4px 0 0 var(--ac); }
    .ct-ev-link { margin: 0; font: 500 22px/1.3 var(--mono); color: var(--ac); }
    .ct-ev-esc { display: flex; align-items: center; gap: 22px; font-size: 36px; color: #c9d1d9; }
    .ct-ev-esc kbd { font-size: 34px; padding: 6px 20px 4px; border-color: var(--ac); }
    .ct-ev-esc b { color: var(--ac); }
    .ct-ev-try { margin: 0; font: 500 28px/1.3 var(--mono); color: var(--ac); }
    @media (prefers-reduced-motion: reduce) { .ct-ev-svg .ct-ev-pk { animation: none; opacity: 0; } .ct-ev-l, .ct-ev-l[data-s="2"], .ct-ev-flow { transition: none; transform: none; } }
    .ct-flow-svg .lane { fill: #151b23; stroke: #30363d; stroke-width: 2; }
    .ct-flow-svg .node { fill: #0d2118; stroke: #3fb950; stroke-width: 2; }
    .ct-flow-svg .wire { fill: none; stroke: #3fb95099; stroke-width: 3; }
    .ct-flow-svg .wire.peak { stroke: var(--ac); }
    .ct-flow-svg text { fill: #e6edf3; font: 600 26px var(--sans); }
    .ct-flow-svg .label { fill: #8cf2a6; font: 500 18px var(--mono); letter-spacing: 1px; }
    .ct-flow-svg .sub { fill: #9198a1; font: 400 19px var(--mono); }
    .ct-flow-svg .chip { fill: #0d1117; stroke: #3fb95099; stroke-width: 2; }
    .ct-flow-svg .chip-t { fill: #8cf2a6; font: 500 18px var(--mono); letter-spacing: 1px; }
    .ct-flow-svg .halo { fill: #5fed8322; stroke: var(--ac); stroke-width: 3; }
    .ct-flow-svg .who { fill: var(--ac); font: 600 18px var(--mono); letter-spacing: 1px; }
    .ct-flow-svg .decide { fill: #0f2f1c; stroke: var(--ac); stroke-width: 3; }
    .ct-flow-svg .decide.back { fill: #2a2110; stroke: #e3b341; }
    .ct-flow-svg .return { fill: none; stroke: #e3b341; stroke-width: 3; stroke-dasharray: 10 8; }
    .ct-flow-svg .return-t { fill: #e3b341; font: 500 19px var(--mono); }
    .ct-flow-svg .packet { fill: #bfffd1; opacity: 0; }
    .ct[data-step="1"] .ct-flow-svg .packet.out { animation: ct-packet-out 2.8s ease-in-out infinite; }
    .ct[data-step="2"] .ct-flow-svg .packet.in { animation: ct-packet-in 2.8s ease-in-out infinite; }
    .ct-flow-svg .packet:nth-child(3n+2) { animation-delay: -.9s; }
    .ct-flow-svg .packet:nth-child(3n) { animation-delay: -1.8s; }
    @keyframes ct-packet-out {
      0% { transform: translate(0, 0); opacity: 0; } 10% { opacity: 1; }
      25% { transform: translate(50px, 0); } 55% { transform: translate(50px, var(--dy)); }
      90% { transform: translate(110px, var(--dy)); opacity: 1; } 100% { transform: translate(110px, var(--dy)); opacity: 0; }
    }
    @keyframes ct-packet-in {
      0% { transform: translate(0, 0); opacity: 0; } 10% { opacity: 1; }
      25% { transform: translate(60px, 0); } 55% { transform: translate(60px, var(--dy)); }
      90% { transform: translate(196px, var(--dy)); opacity: 1; } 100% { transform: translate(196px, var(--dy)); opacity: 0; }
    }
    /* An agent loops until the evidence answers (#feature-interaction): a lap marker circles the ring once per lap. */
    .ct-il-board { display: grid; grid-template-columns: 600px minmax(0, 1fr); grid-template-rows: minmax(0, 1fr) auto; gap: 14px 40px; padding: 24px 34px 22px; }
    .ct-il-svg { width: 100%; height: 100%; min-height: 0; }
    .ct-il-svg .ring { fill: none; stroke: #3d444d; stroke-width: 6; }
    .ct-il-svg .ring.hot { stroke: var(--ac); opacity: 0; transition: opacity .45s; }
    .ct-il-svg .chev { fill: none; stroke: #9198a1; stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
    .ct-il-svg .stn { fill: #151b23; stroke: #6e7681; stroke-width: 3; }
    .ct-il-svg .stn-t { font: 700 20px var(--mono); letter-spacing: .06em; fill: #f0f6fc; }
    .ct-il-svg .sub { font: 400 21px var(--sans); fill: #9198a1; }
    .ct-il-svg .k { font: 500 18px var(--mono); letter-spacing: .14em; fill: #9198a1; }
    .ct-il-svg .lapn { font: 700 92px var(--display); fill: #f0f6fc; opacity: 0; }
    .ct-il-svg .lapn.hot { fill: var(--ac); }
    .ct-il-svg .dot { fill: #f0f6fc; stroke: var(--ac); stroke-width: 4; }
    .ct-il-svg .exit { fill: none; stroke: #3d444d; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; transition: stroke .45s; }
    .ct-il-svg .exit-t { font: 700 20px var(--mono); letter-spacing: .1em; fill: #6e7681; transition: fill .45s; }
    .ct-il-svg .tag { font: 700 20px var(--mono); fill: var(--ac); opacity: 0; transition: opacity .45s; }
    .ct-il-spin { transform-box: view-box; transform-origin: 320px 250px; transition: transform 2.2s cubic-bezier(.45, 0, .25, 1); }
    .ct-il:is([data-step="1"], [data-step="2"]) .ct-il-spin { transform: rotate(360deg); }
    .ct-il:is([data-step="3"], [data-step="4"], [data-step="5"]) .ct-il-spin { transform: rotate(720deg); }
    .ct-il-svg.snap .ct-il-spin { transition: none; }
    .ct-il[data-step="0"] .lapn[data-n="0"], .ct-il:is([data-step="1"], [data-step="2"]) .lapn[data-n="1"], .ct-il:is([data-step="3"], [data-step="4"], [data-step="5"]) .lapn[data-n="2"] { opacity: 1; }
    .ct-il:is([data-step="2"], [data-step="3"]) .ct-il-svg :is(.ring.hot, .tag) { opacity: 1; }
    .ct-il:is([data-step="4"], [data-step="5"]) .ct-il-svg .exit { stroke: var(--ac); }
    .ct-il:is([data-step="4"], [data-step="5"]) .ct-il-svg .exit-t { fill: var(--ac); }
    .ct-il-term { display: grid; align-content: start; gap: 22px; min-height: 0; padding: 26px 30px; border: 1px solid #30363d; border-radius: 16px; background: #090e0c; }
    .ct-il-lines { display: grid; gap: 12px; color: #e6edf3; font: 400 25px/1.45 var(--mono); }
    .ct-il-ln { display: grid; grid-template-columns: 104px minmax(0, 1fr); }
    .ct-il-ln b { color: #9198a1; font-weight: 500; }
    .ct-il-ln i { color: #9198a1; font-style: normal; }
    .ct-il-ln.hot span { color: var(--ac); font-weight: 600; }
    .ct-il-lap { display: grid; gap: 6px; margin-left: -21px; padding-left: 18px; border-left: 3px solid #3d444d; }
    .ct .ct-il-term [data-at]:not(.on) { opacity: 0; }
    .ct-il-note { grid-column: 1 / -1; display: flex; gap: 12px; align-items: center; font-size: 24px; }
    .ct-il-note kbd { font-size: 20px; padding: 1px 9px; }
    @media (prefers-reduced-motion: reduce) { .ct-il-spin { transition: none; } }
    .ct-data-board { display: grid; grid-template-columns: 1.25fr 1fr; gap: 32px; padding: 34px; }
    .ct-chart { min-height: 480px; display: grid; grid-template-rows: auto 1fr auto; gap: 20px; padding: 24px; border: 1px solid #30363d; border-radius: 16px; background: #151b23; }
    .ct-chart-plot { display: grid; grid-template-columns: 36px 1fr; gap: 14px; min-height: 340px; padding-top: 30px; }
    .ct-chart-y { display: flex; flex-direction: column; justify-content: space-between; color: #9198a1; font: 500 18px var(--mono); text-align: right; }
    .ct-chart-bars { position: relative; display: flex; align-items: end; gap: 16px; border-bottom: 2px solid #8b949e; }
    .ct-chart-bar { position: relative; display: flex; flex: 1; height: 100%; flex-direction: column; justify-content: end; text-align: center; }
    .ct-chart-bar b { color: #c9d1d9; font: 500 18px var(--mono); padding-bottom: 5px; }
    .ct-chart-bar i { display: block; height: var(--h); border-radius: 6px 6px 0 0; background: #6e7681; transform-origin: bottom; }
    .ct-chart-bar.focus i { background: #5fed83; }
    .ct-chart-bar.focus b { color: #bfffd1; }
    .slide.active .ct-chart-bar i { animation: ct-chart-grow .65s ease-out both; animation-delay: calc(var(--i) * 55ms); }
    @keyframes ct-chart-grow { from { transform: scaleY(0); } to { transform: scaleY(1); } }
    .ct-chart-line { position: absolute; left: 0; right: 0; border-top: 2px dashed #c9d1d9; pointer-events: none; }
    .ct-chart-line.target { bottom: 50%; }
    .ct-chart-line.median { bottom: 34.375%; border-color: #9198a1; }
    .ct .ct-chart-line[data-at]:not(.on) { opacity: 0; }
    .ct-chart-line span { position: absolute; right: 0; bottom: 5px; padding: 2px 6px; background: #151b23; color: #e6edf3; font: 500 17px var(--mono); }
    .ct-chart-axis { display: flex; justify-content: space-between; color: #9198a1; font: 500 18px var(--mono); }
    .ct-data-details { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; align-content: start; }
    .ct-data-metric { padding: 24px; border: 1px solid #30363d; border-radius: 16px; background: #151b23; }
    .ct-data-metric strong { display: block; margin: 14px 0 8px; color: #bfffd1; font: 700 50px/1 var(--display); }
    .ct-data-metric p { margin: 0; color: #c9d1d9; font-size: 23px; }
    .ct-data-note { grid-column: 1 / -1; margin: 8px 0 0; color: #9198a1; font-size: 23px; }
    /* Change the row, not the card (#data-driven-augmentation): rows → check → cards; .ct-dd-x shows at its data-s steps */
    .ct-dd-body { display: grid; gap: 26px; align-content: start; min-height: 0; }
    .ct-dd-src { border: 1px solid #30363d; border-radius: 18px; background: #0d1117e8; overflow: hidden; }
    .ct-dd-tab { display: flex; justify-content: space-between; align-items: baseline; padding: 10px 24px; border-bottom: 1px solid #30363d; font: 500 19px/1.2 var(--mono); }
    .ct-dd-tab b { color: #f0f6fc; font-weight: 600; }
    .ct-dd-tab span { color: var(--ac); letter-spacing: .1em; text-transform: uppercase; font-size: 17px; }
    .ct-dd-code { padding: 10px 0 12px; font: 400 21px/1.5 var(--mono); color: #8b949e; }
    .ct-dd-ln { display: grid; grid-template-columns: 52px minmax(0, 1fr) auto; align-items: center; padding-right: 24px; border-left: 4px solid transparent; white-space: pre; transition: color .4s, background .4s, border-color .4s, opacity .4s; }
    .ct-dd-ln.row { color: #c9d1d9; }
    .ct-dd-ln b { color: var(--ac); font-weight: 500; }
    .ct-dd-ln.hl { color: #f0f6fc; background: color-mix(in srgb, var(--ac) 14%, transparent); border-left-color: var(--ac); }
    .ct .ct-dd-ln[data-at]:not(.on) { opacity: 0; transform: none; }
    .ct-dd-ln s { color: #6e7681; }
    .ct-dd-ln ins { text-decoration: none; color: var(--ac); font-weight: 600; }
    .ct-dd-n { justify-self: center; color: #6e7681; font: 500 17px/1 var(--mono); }
    .ct-dd-n:not(:empty) { padding: 4px 9px; border: 1px solid #3d444d; border-radius: 8px; }
    .ct-dd-st { padding-left: 24px; font-size: 19px; color: #9198a1; }
    .ct-dd-st b { font-weight: 600; }
    .ct-dd-x:not(.cur) { display: none; }
    .ct-dd-cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; height: 214px; }
    .ct-dd-slot { position: relative; display: grid; align-content: start; padding: 20px 26px; border: 2px dashed #3d444d; border-radius: 18px; transition: opacity .4s, border-color .4s, background .4s, box-shadow .4s; }
    .ct-dd-slot > .ct-dd-n { position: absolute; top: 16px; right: 16px; }
    .ct-dd-slot.drawn { border-style: solid; border-color: color-mix(in srgb, var(--ac) 45%, #30363d); background: #151b23e0; }
    .ct-dd-slot.dim { opacity: .4; }
    .ct-dd-slot.hl { border-color: var(--ac); box-shadow: 0 0 0 2px var(--ac); }
    .ct-dd-slot.gone { visibility: hidden; }
    .ct-dd-face { display: grid; gap: 8px; align-content: start; transition: opacity .4s; }
    .ct-dd-slot:not(.drawn) > .ct-dd-face { opacity: 0; }
    .ct-dd-face h3 { margin: 4px 0 0; font: 700 34px/1.15 var(--display); font-variation-settings: "wght" 700, "wdth" var(--wdth); color: #f0f6fc; }
    .ct-dd-face p { margin: 0; font-size: 26px; line-height: 1.3; color: #c9d1d9; }
    .ct-dd-face .ct-keys { justify-self: start; }
    .ct-dd-face strong { font: 700 52px/1 var(--display); color: var(--ac); }
    .ct-dd-prov { font: 400 17px/1.4 var(--mono); color: #9198a1; }
    .ct-dd-stamp { position: absolute; right: 16px; bottom: 16px; padding: 3px 12px; border-radius: 999px; background: color-mix(in srgb, var(--ac) 22%, transparent); color: var(--ac); font: 600 16px/1.4 var(--mono); font-style: normal; letter-spacing: .08em; text-transform: uppercase; }
    .ct-dd-hold { display: grid; gap: 8px; font-size: 24px; line-height: 1.3; color: #c9d1d9; }
    .ct-dd-hold b { color: var(--ac); font: 600 26px/1.2 var(--mono); }
    .ct-dd-need { display: grid; grid-template-columns: auto auto; justify-content: start; gap: 6px 18px; font: 500 20px/1.4 var(--mono); color: #f0f6fc; }
    .ct-dd-need span::before { content: "+ "; color: var(--ac); }
    .ct-vz-board { display: grid; grid-template-columns: 1000px 1fr; gap: 32px; padding: 24px 34px; }
    .ct-vz { position: relative; height: 470px; border: 1px solid #30363d; border-radius: 16px; background: #151b23; overflow: hidden; }
    .ct-vz-plot { position: absolute; left: 20px; top: 44px; width: 960px; height: 410px; }
    .ct-vz-u { position: absolute; left: 0; top: 0; width: 22px; height: 22px; border-radius: 3px; background: #6e7681; transition: transform .8s cubic-bezier(.65, 0, .35, 1), border-radius .8s; transition-delay: calc(var(--r) * 45ms); }
    .ct-vz-u.hot { background: #5fed83; }
    .ct-vz[data-view="bar"] .ct-vz-u { transform: translate(var(--bx), var(--by)); }
    .ct-vz[data-view="dot"] .ct-vz-u { transform: translate(var(--dx), var(--dy)) scale(1.3); border-radius: 50%; }
    .ct-vz[data-view="unit"] .ct-vz-u { transform: translate(var(--ux), var(--uy)) scale(1.6); }
    .ct-vz-l { position: absolute; color: #9198a1; font: 500 18px var(--mono); white-space: nowrap; opacity: 0; transition: opacity .4s; pointer-events: none; }
    .ct-vz-l.hot { color: #bfffd1; }
    .ct-vz-l.big { color: #e6edf3; font: 600 26px var(--mono); }
    .ct-vz-l.rule { width: 0; height: 280px; border-left: 2px dashed #9198a1; }
    .ct-vz-l.gap { height: 0; border-top: 2px solid #bfffd1; }
    .ct-vz[data-view="bar"] .v-bar, .ct-vz[data-view="dot"] .v-dot, .ct-vz[data-view="unit"] .v-unit { opacity: 1; transition-delay: .5s; }
    .ct-vz-cap { position: absolute; left: 24px; top: 16px; }
    .ct-vz-side { display: grid; gap: 14px; align-content: start; }
    .ct-vz-card { display: grid; grid-template-columns: 1fr auto; gap: 4px 16px; padding: 16px 22px; border: 1px solid #30363d; border-radius: 14px; background: #151b23; opacity: .4; transition: opacity .4s, border-color .4s; }
    .ct-vz-card.cur { opacity: 1; border-color: #5fed83; }
    .ct-vz-card b { color: #f0f6fc; font: 700 26px var(--display); }
    .ct-vz-card code { align-self: center; color: #8cf2a6; font: 500 18px var(--mono); }
    .ct-vz-card span { grid-column: 1 / -1; color: #c9d1d9; font-size: 22px; }
    .ct-vz-side .ct-code { margin: 0; padding: 16px 20px; font-size: 18px; }
    .ct .ct-vz-side .ct-code[data-at]:not(.on) { display: none; }
    .ct-vz-side.rec .ct-vz-card { padding: 10px 22px; }
    .ct-vz-side.rec .ct-vz-card span, .ct-vz-side.rec .ct-data-note { display: none; }
    /* Point and zoom (#draw-and-zoom): each key's effect lands on one sample slide */
    .ct-dz-board { display: grid; grid-template-columns: minmax(0, 1fr) 860px; gap: 48px; align-items: start; }
    .ct-dz-rail { display: grid; gap: 8px; align-content: start; }
    .ct-dz-tool { display: grid; grid-template-columns: 132px 1fr; gap: 20px; align-items: start; padding: 16px 0; border-top: 1px solid #30363d; }
    .ct-dz-tool > .ct-keys kbd { font-size: 24px; }
    .ct-dz-tool b { display: block; font: 700 30px/1.2 var(--display); font-variation-settings: "wght" 700, "wdth" var(--wdth); color: #f0f6fc; transition: color .4s; }
    .ct-dz-tool p { margin: 4px 0 0; font-size: 24px; line-height: 1.4; color: #c9d1d9; }
    .ct-dz-tool p kbd { min-width: 1.3em; padding: 0 8px; border-bottom-width: 3px; font-size: 18px; }
    :is([data-step="1"] [data-at="1"], [data-step="2"] [data-at="2"], [data-step="3"] [data-at="3"]).ct-dz-tool b { color: var(--ac); }
    .ct-dz-stage { position: relative; width: 860px; height: 484px; overflow: hidden; border: 1px solid #3d444d; border-radius: 18px; background: #0d1117; }
    .ct-dz-svg { position: absolute; inset: 0; width: 100%; height: 100%; }
    .ct-dz-svg .zoom { transition: transform .6s cubic-bezier(.2,.9,.2,1); }
    .ct-dz[data-step="2"] .ct-dz-svg .zoom { transform: scale(1.6); }
    .ct-dz-svg :is(.bar, .hot) { fill: #3d444d; }
    .ct-dz-svg .ph { fill: #3d444d; }
    .ct-dz-svg .ph.dim, .ct-dz-svg .base { fill: #30363d; stroke: #30363d; }
    .ct-dz-svg .base { stroke-width: 2; }
    .ct-dz-svg .ink { opacity: 0; transition: opacity .35s; }
    .ct-dz-svg .ink path { fill: none; stroke-linecap: round; stroke-linejoin: round; }
    .ct-dz-svg .halo { stroke: #fff; stroke-width: 5.4; }
    .ct-dz-svg .pen { stroke: #ffe135; stroke-width: 3.6; }
    .ct-dz:not([data-step="0"]) .ct-dz-svg .ink { opacity: 1; }
    .ct-dz-svg .cursor { fill: #f0f6fc; stroke: #010409; stroke-width: 2; stroke-linejoin: round; opacity: 0; transition: opacity .3s; }
    .ct-dz[data-step="2"] .ct-dz-svg .cursor { opacity: 1; }
    .ct-dz-dock { position: absolute; top: 16px; right: 16px; display: flex; gap: 8px; }
    .ct-dz-dock i { display: grid; place-items: center; width: 44px; height: 44px; border: 1px solid #3d444d; border-radius: 10px; background: #0d1117; color: #8b949e; transition: color .35s, border-color .35s, box-shadow .35s; }
    .ct-dz-dock svg { width: 24px; height: 24px; }
    .ct-dz:not([data-step="0"]) .ct-dz-dock .draw, .ct-dz[data-step="2"] .ct-dz-dock .zoom { color: #ffe135; border-color: #ffe135; box-shadow: inset 0 -3px #ffe135; }
    .ct-dz-tag { position: absolute; left: 24px; bottom: 18px; padding: 8px 18px; border: 1px solid var(--ac); border-radius: 999px; background: #0d1117e8; color: var(--ac); font: 600 22px/1.3 var(--mono); opacity: 0; transition: opacity .4s; }
    .ct-dz[data-step="2"] .ct-dz-tag.peak, .ct-dz[data-step="3"] .ct-dz-tag.end { opacity: 1; }
    .ct-dz-cap { position: absolute; right: 16px; bottom: 18px; padding: 6px 10px; border-radius: 8px; background: #0d1117e8; color: #6e7681; font: 500 16px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; }
    @media (prefers-reduced-motion: reduce) { .ct-dz-svg :is(.zoom, .ink, .cursor), .ct-dz-dock i, .ct-dz-tag { transition: none; } }
    /* Detour anywhere (#slide-map-and-timer): the live slide map plays a tour, a jump off it, B back, then a break */
    .ct-smt { gap: 36px; }
    .ct-smt-body { display: grid; grid-template-columns: minmax(0, 1fr) 440px; grid-template-rows: minmax(0, 1fr) auto; gap: 18px 36px; min-height: 0; }
    .ct-smt-map { position: relative; min-height: 0; border: 1px solid #3d444d; border-radius: 22px; background: #0d1117e8; overflow: hidden; }
    .ct-smt-svg { position: absolute; left: 24px; top: 76px; width: calc(100% - 48px); height: calc(100% - 96px); transition: opacity .5s; }
    .ct-smt-svg .lbl { font: 500 19px var(--mono); fill: #8b949e; letter-spacing: .04em; dominant-baseline: central; }
    .ct-smt-svg .t { transition: opacity .45s; }
    .ct-smt-svg .tile { fill: #21262d; stroke: #3d444d; stroke-width: 1.5; transition: fill .45s, stroke .45s; }
    .ct-smt-svg .hd .tile { fill: transparent; stroke-dasharray: 5 4; }
    .ct-smt-svg .num { font: 500 18px var(--mono); fill: #8b949e; text-anchor: middle; dominant-baseline: central; transition: fill .45s; }
    .ct-smt-svg .me .tile { stroke: #f0f6fc; stroke-width: 3; }
    .ct-smt-svg .me .num { fill: #f0f6fc; }
    .ct-smt:not([data-step="0"]) .ct-smt-svg .t:not(.stop, .me) { opacity: .35; }
    .ct-smt:not([data-step="0"]) .ct-smt-svg .stop .tile { fill: color-mix(in srgb, var(--ac) 75%, #0d1117); stroke: var(--ac); }
    .ct-smt:not([data-step="0"]) .ct-smt-svg .stop .num { fill: #0d1117; font-weight: 700; }
    .ct-smt[data-step="0"] .ct-smt-svg .sn, .ct-smt:not([data-step="0"]) .ct-smt-svg .stop .num:not(.sn) { display: none; }
    .ct-smt-svg path { fill: none; stroke-linecap: round; }
    .ct-smt-svg .route { stroke: var(--ac); stroke-width: 4; stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset 1.4s ease-in-out, opacity .45s; }
    .ct-smt:not([data-step="0"]) .ct-smt-svg .route { stroke-dashoffset: 0; }
    .ct-smt:is([data-step="2"], [data-step="3"], [data-step="4"]) .ct-smt-svg .route { opacity: .45; }
    .ct-smt-svg :is(.out, .back, .ring, .tag) { opacity: 0; transition: opacity .45s; }
    .ct-smt-svg .out { stroke: #f0f6fc; stroke-width: 3; stroke-dasharray: 9 8; }
    .ct-smt-svg .out-h { fill: #f0f6fc; stroke: none; }
    .ct-smt-svg .back { stroke: var(--ac); stroke-width: 5; }
    .ct-smt-svg .back-h { fill: var(--ac); stroke: none; }
    .ct-smt-svg .ring { fill: none; stroke: var(--ac); stroke-width: 4; }
    .ct-smt[data-step="2"] .ct-smt-svg .out { opacity: 1; }
    .ct-smt[data-step="3"] .ct-smt-svg :is(.back, .ring) { opacity: 1; }
    .ct-smt-svg .tag rect { fill: #0d1117; stroke: #6e7681; stroke-width: 1.5; }
    .ct-smt-svg .tag text { font: 600 20px var(--mono); fill: #f0f6fc; dominant-baseline: central; }
    .ct-smt-svg .tag path { stroke: #6e7681; stroke-width: 1.5; }
    .ct-smt-svg .tag.peak rect, .ct-smt-svg .tag.peak path { stroke: var(--ac); }
    .ct-smt-svg .tag.peak text { fill: var(--ac); }
    .ct-smt:is([data-step="0"], [data-step="2"]) .ct-smt-svg .tag.here, .ct-smt[data-step="1"] .ct-smt-svg .tag.stop3, .ct-smt[data-step="3"] .ct-smt-svg .tag.peak { opacity: 1; }
    .ct-smt[data-step="4"] .ct-smt-svg { opacity: .18; }
    .ct-smt-pill { position: absolute; top: 18px; right: 22px; display: flex; font: 600 20px/1 var(--mono); opacity: 0; transition: opacity .45s; }
    .ct-smt-pill > span { display: flex; gap: 12px; align-items: center; padding: 11px 16px; border: 1.5px solid #3d444d; border-radius: 10px 0 0 10px; background: #151b23; color: #f0f6fc; }
    .ct-smt-pill > b { padding: 11px 14px; border: 1.5px solid #3d444d; border-left: 0; border-radius: 0 10px 10px 0; background: #151b23; color: #9198a1; font-weight: 400; }
    .ct-smt-pill i { font-style: normal; font-size: 15px; letter-spacing: .12em; text-transform: uppercase; color: var(--ac); }
    .ct-smt-pn { color: var(--ac); }
    .ct-smt-pill .ret { display: none; }
    .ct-smt:not([data-step="0"], [data-step="4"]) .ct-smt-pill { opacity: 1; }
    .ct-smt[data-step="2"] .ct-smt-pill > :is(span, b) { border-style: dashed; }
    .ct-smt[data-step="2"] .ct-smt-pill .ret { display: inline; }
    .ct-smt[data-step="2"] .ct-smt-pill .on-tour { display: none; }
    .ct-smt-tmr { position: absolute; inset: 0; display: grid; place-content: center; opacity: 0; transition: opacity .5s; }
    .ct-smt-ring { display: grid; place-content: center; justify-items: center; gap: 14px; width: 360px; height: 360px; border: 10px solid var(--ac); border-radius: 50%; background: #0d1117f2; }
    .ct-smt-ring b { font: 700 88px/1 var(--mono); color: #f0f6fc; }
    .ct-smt-ring i { font: 600 20px/1 var(--mono); font-style: normal; letter-spacing: .16em; text-transform: uppercase; color: var(--ac); }
    .ct-smt-ring > span { font: 500 20px/1 var(--mono); color: #c9d1d9; }
    .ct-smt[data-step="4"] .ct-smt-tmr { opacity: 1; }
    .ct-smt-keys { display: grid; align-content: space-between; gap: 10px; }
    .ct-smt-k { display: grid; gap: 6px; padding: 8px 0 8px 22px; border-left: 4px solid #30363d; transition: border-color .4s, opacity .45s, transform .45s; }
    .ct-smt-k > div { display: flex; gap: 12px; align-items: center; }
    .ct-smt-k b { font: 700 28px/1.1 var(--display); font-variation-settings: "wght" 700, "wdth" var(--wdth); color: #f0f6fc; transition: color .4s; }
    .ct-smt-k p { margin: 0; font-size: 22px; line-height: 1.3; color: #c9d1d9; }
    :is([data-step="0"] [data-at="0"], [data-step="1"] [data-at="1"], [data-step="2"] [data-at="2"], [data-step="3"] [data-at="3"], [data-step="4"] [data-at="4"]).ct-smt-k { border-color: var(--ac); }
    :is([data-step="0"] [data-at="0"], [data-step="1"] [data-at="1"], [data-step="2"] [data-at="2"], [data-step="3"] [data-at="3"], [data-step="4"] [data-at="4"]).ct-smt-k b { color: var(--ac); }
    .ct-smt-foot { grid-column: 1 / -1; margin: 0; font-size: 22px; color: #9198a1; }
    .ct-smt-foot kbd { font-size: 18px; padding: 1px 8px; }
    @media (prefers-reduced-motion: reduce) { .ct-smt-svg, .ct-smt-svg :is(.t, .tile, .num, .route, .out, .back, .ring, .tag), .ct-smt-pill, .ct-smt-tmr, .ct-smt-k { transition: none; } }
    /* Show evidence: claim → panel → Esc trace around a real evidence button */
    /* Design a theme: the Projector entry applied to a miniature of this slide key by key, then to every band */
    .ct-th { display: grid; grid-template-columns: minmax(0, 1fr) 700px; gap: 48px; align-items: start; min-height: 0; }
    .ct-th-left, .ct-th-right { display: grid; gap: 18px; align-content: start; }
    .ct-th-file { border: 1px solid #30363d; border-radius: 18px; background: #0d1117e8; overflow: hidden; }
    .ct-th-tab { display: flex; justify-content: space-between; align-items: baseline; padding: 12px 22px; border-bottom: 1px solid #30363d; font: 500 20px/1.2 var(--mono); }
    .ct-th-tab b { color: #f0f6fc; font-weight: 600; }
    .ct-th-tab span { color: var(--ac); letter-spacing: .08em; text-transform: uppercase; font-size: 17px; }
    .ct-th-code { margin: 0; padding: 12px 0 14px; font: 400 21px/1.5 var(--mono); color: #6e7681; }
    .ct-th-ln { display: block; padding: 0 18px 0 calc(18px + 4ch); text-indent: -4ch; white-space: pre-wrap; border-left: 4px solid transparent; transition: color .4s, background .4s, border-color .4s; }
    .ct-th-ln b { font-weight: 500; color: inherit; }
    .ct-th-ln.done { color: #c9d1d9; }
    .ct-th-ln.hl { color: #f0f6fc; background: color-mix(in srgb, var(--ac) 16%, transparent); border-left-color: var(--ac); }
    .ct-th-ln.hl b { color: var(--ac); font-weight: 600; }
    .ct-th-try { display: grid; grid-template-columns: auto 1fr; gap: 6px 20px; align-items: center; padding: 14px 24px; border: 2px dashed var(--ac); border-radius: 16px; font-size: 26px; line-height: 1.3; color: #c9d1d9; }
    .ct-th-try kbd { grid-row: span 2; font-size: 34px; padding: 6px 18px 4px; border-color: var(--ac); color: var(--ac); }
    .ct-th-try b { color: #f0f6fc; font-weight: 600; }
    .ct-th-try small { font-size: 21px; color: #9198a1; }
    .ct-th-mini, .ct-th-tile { position: relative; aspect-ratio: 16 / 9; overflow: hidden; border: 1px solid #3d444d; background: var(--th-base); --th-ui: var(--th-ui-n); }
    .ct-th-mini { border-radius: 14px; }
    :is(.ct-th-mini, .ct-th-tile).ui { --th-ui: var(--th-ui-p); }
    .ct-th-glow, .ct-th-pat { position: absolute; transition: opacity .7s; }
    .ct-th-pat { inset: 0; background: var(--th-pat); }
    .ct-th-pat.p, .bg > .ct-th-pat.n { opacity: 0; }
    .bg > .ct-th-pat.p { opacity: 1; }
    .ct-th-glow { inset: -18%; background: var(--th-glow); }
    .slide.active .ct-th-glow { animation: ct-th-drift 7s ease-in-out infinite alternate; }
    .bg > .ct-th-glow { opacity: var(--th-glow-p); animation-play-state: var(--th-drift-p) !important; }
    @keyframes ct-th-drift { to { transform: translate(9%, -7%); } }
    .ct-th-in { position: absolute; inset: 0; display: grid; align-content: start; gap: 12px; padding: 30px 36px; }
    .ct-th-k { font: 500 13px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; color: #9198a1; }
    .ct-th-t { max-width: 520px; font: 700 34px/1.1 var(--display); font-variation-settings: "wght" 700, "wdth" var(--wdth); color: #f0f6fc; }
    .ct-th-t em { font-style: normal; color: var(--th-ac); }
    .ct-th-b { margin: 0; font: 400 19px/1.4 var(--sans); color: #e6edf3; transition: font-weight .5s; }
    .ui .ct-th-b { font-weight: var(--th-wt-p); }
    .ct-th-mini .tp, .ct-th-cap .tp, .ui .ct-th-b .tn, .snd .ct-th-snd .tn, .all .ct-th-cap .tn { display: none; }
    .ui .ct-th-b .tp, .snd .ct-th-snd .tp, .all .ct-th-cap .tp { display: inline; }
    .ct-th-nav { position: absolute; right: 22px; bottom: 18px; display: flex; gap: 8px; align-items: center; }
    .ct-th-nav i { width: 9px; height: 9px; border-radius: 50%; background: #ffffff40; }
    .ct-th-nav i.on { background: var(--th-ui); transition: background .5s; }
    .ct-th-nav b { display: grid; place-items: center; width: 36px; height: 36px; margin-left: 8px; border-radius: 50%; border: 2px solid var(--th-ui); background: #151b23cc; color: var(--th-ui); font: 700 18px/1 var(--mono); transition: border-color .5s, color .5s; }
    .ct-th-snd { position: absolute; left: 22px; bottom: 18px; display: flex; gap: 10px; align-items: center; padding: 5px 14px; border-radius: 999px; background: #010409b3; border: 1px solid #3d444d; font: 400 16px/1.2 var(--mono); color: #9198a1; }
    .snd .ct-th-snd { color: #f0f6fc; border-color: var(--th-ui); }
    .ct-th-tag { position: absolute; padding: 3px 10px; border-radius: 8px; background: var(--ac); color: #0d1117; font: 600 16px/1.3 var(--mono); opacity: 0; transform: translateY(6px); transition: opacity .4s, transform .4s; }
    .ct-th-tag.hl { opacity: 1; transform: none; }
    .ct-th-cap { display: flex; justify-content: space-between; font: 500 18px/1.2 var(--mono); letter-spacing: .08em; text-transform: uppercase; color: #8b949e; }
    .all .ct-th-cap { color: var(--ac); }
    .ct-th-cap b { font-weight: 600; color: #f0f6fc; opacity: 0; transition: opacity .4s; }
    .all .ct-th-cap b { opacity: 1; }
    .ct-th-strip { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
    .ct-th-tile { border-radius: 10px; transition: box-shadow .5s; }
    .ct-th-tile span { position: absolute; left: 10px; bottom: 8px; font: 600 15px/1.1 var(--sans); color: #e6edf3; }
    .ct-th-tile i { position: absolute; right: 10px; bottom: 10px; width: 9px; height: 9px; border-radius: 50%; background: var(--th-ui); transition: background .5s; }
    .ct-th-tile.bg { box-shadow: 0 0 0 2px var(--ac); }
    .ct-th-tile:nth-child(2) > *, .ct-th-tile:nth-child(2) i { transition-delay: .15s; }
    .ct-th-tile:nth-child(3) > *, .ct-th-tile:nth-child(3) i { transition-delay: .3s; }
    .ct-th-tile:nth-child(4) > *, .ct-th-tile:nth-child(4) i { transition-delay: .45s; }
    @media (prefers-reduced-motion: reduce) {
      .slide.active .ct-th-glow { animation: none; }
    }
    /* Sound is data: named sounds on a log-pitch score beside their SOUNDS entries; the runtime's share in dashed grey */
    .ct-sd { border: 1px solid #30363d; border-radius: 18px; background: #0d1117e8; overflow: hidden; align-self: start; }
    .ct-sd-tab { display: flex; justify-content: space-between; align-items: baseline; padding: 10px 22px; border-bottom: 1px solid #30363d; font: 500 20px/1.2 var(--mono); color: #9198a1; }
    .ct-sd-tab b { color: #f0f6fc; font-weight: 600; }
    .ct-sd-mute { color: var(--ac); }
    .ct-sd-svg { display: block; width: 100%; height: auto; }
    .ct-sd-svg text { font: 400 20px var(--sans); fill: #c9d1d9; }
    .ct-sd-svg .tk { fill: #8b949e; font-family: var(--mono); font-size: 18px; }
    .ct-sd-svg .ax { fill: none; stroke: #3d444d; stroke-width: 2; }
    .ct-sd-svg .grid { stroke: #30363d; stroke-width: 1; stroke-dasharray: 2 6; }
    .ct-sd-svg .code { font: 400 21px var(--mono); fill: #8b949e; white-space: pre; transition: fill .4s; }
    .ct-sd-svg .code .k { font-weight: 600; fill: #c9d1d9; }
    .ct-sd-svg .mk { fill: #8b949e; transition: fill .4s; }
    .ct-sd-svg .ln { fill: none; stroke: #8b949e; stroke-width: 5; stroke-linecap: round; transition: stroke .4s; }
    .ct-sd-svg .lead { fill: none; stroke: #6e7681; stroke-width: 1.5; stroke-dasharray: 3 5; }
    .ct-sd-svg .lbl.sm { font-size: 17px; }
    .ct-sd-svg .hl { fill: color-mix(in srgb, var(--ac) 14%, transparent); opacity: 0; transition: opacity .4s; }
    .ct-sd-svg .hint { fill: var(--ac); font-size: 24px; opacity: 0; transition: opacity .4s; }
    .ct-sd-svg.c0 .hint { opacity: 1; }
    :is(.ct-sd-svg.c1 .s1, .ct-sd-svg.c2 .s2, .ct-sd-svg.c3 .s3, .ct-sd-svg.c4 .you) .mk { fill: var(--ac); }
    :is(.ct-sd-svg.c1 .s1, .ct-sd-svg.c2 .s2, .ct-sd-svg.c3 .s3, .ct-sd-svg.c4 .you) .ln { stroke: var(--ac); }
    :is(.ct-sd-svg.c1 .s1, .ct-sd-svg.c2 .s2, .ct-sd-svg.c3 .s3, .ct-sd-svg.c4 .you) .code { fill: #f0f6fc; }
    :is(.ct-sd-svg.c1 .s1, .ct-sd-svg.c2 .s2, .ct-sd-svg.c3 .s3, .ct-sd-svg.c4 .you) .code .k { fill: var(--ac); }
    :is(.ct-sd-svg.c1 .s1, .ct-sd-svg.c2 .s2, .ct-sd-svg.c3 .s3) .hl { opacity: 1; }
    .ct-sd-svg .rt { fill: none; stroke: #9198a1; stroke-width: 3; stroke-dasharray: 9 7; }
    .ct-sd-svg .rt-a { fill: none; stroke: #9198a1; stroke-width: 3; }
    .ct-sd-svg .rt.e1 { opacity: .6; } .ct-sd-svg .rt.e2 { opacity: .35; }
    .ct-sd-svg .rt-t { fill: #c9d1d9; font-style: italic; }
    .ct-sd-svg .sw-you { fill: var(--ac); }
    .ct-sd-svg .rt-lg { fill: #f0f6fc; }
    .ct-sd-svg [data-at]:not(.on) { opacity: 0; transform: none; }
    @media (prefers-reduced-motion: reduce) { .ct-sd-svg * { transition: none; } }
    /* Preview and publish: layout keys wired down into scaffold → preview → publish, then the loop back */
    .ct-pp { display: grid; gap: 34px; align-content: start; }
    .ct-pp-file, .ct-pp-run { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0 64px; }
    .ct-pp-file { gap: 12px 64px; padding: 18px 0 20px; border: 1px solid #3d444d; border-radius: 18px; background: #0d1117e8; }
    .ct-pp-name { grid-column: 1 / -1; display: flex; gap: 22px; align-items: baseline; padding: 0 26px; }
    .ct-pp-keys { padding: 0 10px; }
    .ct-pp-name code { font: 500 24px/1.2 var(--mono); color: #f0f6fc; }
    .ct-pp-name span { font: 500 18px/1.2 var(--mono); letter-spacing: .08em; text-transform: uppercase; color: #9198a1; }
    .ct-pp-keys { display: grid; gap: 6px; align-content: start; }
    .ct-pp-key { padding: 4px 12px; border-radius: 8px; font: 400 17px/1.5 var(--mono); color: #9198a1; white-space: nowrap; transition: background .4s, color .4s; }
    .ct-pp-key b { font-weight: 600; color: #c9d1d9; }
    :is([data-step="1"] .ct-pp-key[data-k~="1"], [data-step="2"] .ct-pp-key[data-k~="2"], [data-step="3"] .ct-pp-key[data-k~="3"], [data-step="4"] .ct-pp-key[data-k~="4"]) {
      background: color-mix(in srgb, var(--ac) 22%, transparent); color: #f0f6fc; }
    :is([data-step="1"] .ct-pp-key[data-k~="1"], [data-step="2"] .ct-pp-key[data-k~="2"], [data-step="3"] .ct-pp-key[data-k~="3"], [data-step="4"] .ct-pp-key[data-k~="4"]) b { color: var(--ac); }
    .ct-pp-st { position: relative; gap: 10px; padding: 20px 26px 22px; }
    .ct-pp-st::before { content: ""; position: absolute; left: 50%; top: -35px; height: 34px; border-left: 3px dashed #3d444d; }
    .ct-pp-st.on::before { border-color: var(--ac); }
    .ct-pp-st:not(:last-child)::after { content: "→"; position: absolute; right: -50px; top: 50%; transform: translateY(-50%); font: 700 36px/1 var(--mono); color: var(--ac); }
    .ct-pp-st h3 { font-size: 36px; }
    .ct-pp-st p { font-size: 24px; line-height: 1.3; }
    .ct-pp-st p b { font-weight: 600; color: var(--ac); }
    .ct-pp-cmd { margin: 0; padding: 10px 16px; border-radius: 10px; background: #010409; border: 1px solid #30363d; font: 400 20px/1.45 var(--mono); color: #c9d1d9; white-space: pre; }
    .ct-pp-cmd b { font-weight: 500; color: var(--ac); }
    .ct-pp-bar { display: flex; gap: 10px; align-items: center; padding: 8px 12px 8px 18px; border-radius: 999px; background: #010409; border: 1px solid #3d444d; font: 400 18px/1.3 var(--mono); color: #e6edf3; white-space: nowrap; }
    .ct-pp-bar em { margin-left: auto; padding: 2px 10px; white-space: nowrap; border-radius: 999px; background: color-mix(in srgb, var(--ac) 22%, transparent); color: var(--ac); font: 600 16px/1.4 var(--mono); font-style: normal; letter-spacing: .08em; text-transform: uppercase; }
    [data-step="3"] .ct-pp-st.peak { background: color-mix(in srgb, var(--ac) 12%, #151b23); box-shadow: 0 0 0 3px var(--ac), 0 18px 60px #000a; }
    .ct-pp-loop { position: relative; height: 62px; margin: -34px calc((100% - 128px) / 6) 0; border: 3px dashed var(--ac); border-top: 0; border-radius: 0 0 26px 26px; }
    .ct-pp-loop::before { content: "▲"; position: absolute; left: -14px; top: -4px; font: 700 22px/1 var(--mono); color: var(--ac); }
    .ct-pp-loop span { position: absolute; left: 0; right: 0; bottom: 10px; text-align: center; font-size: 26px; line-height: 1.2; color: #e6edf3; }
    .ct-pp-loop span b { color: var(--ac); font-weight: 600; }
    @media (prefers-reduced-motion: reduce) {
      .ct-flow-svg .packet, .slide.active .ct-chart-bar i { animation: none; }
      .ct-vz-u, .ct-vz-l { transition: none; }
      .ct-flow-svg .packet { display: none; }
    }
  `;

  // ---------- slides ----------
  const slides = ({ h, letters, resetIndex }) => {
    const out = [];
    const runDurations = [3, 4, 5, 5, 6, 7, 8, 14];
    const runTable = {
      type: "table",
      caption: "Illustrative workflow run durations",
      columns: ["Run", "Minutes"],
      rows: runDurations.map((minutes, i) => [i + 1, minutes]),
    };
    const kbd = k => h("kbd", {}, k);
    const keys = (...ks) => h("span", { class: "ct-keys" }, ks.map(kbd));
    const row = (ks, text) => h("div", { class: "ct-row" }, keys(...ks), h("span", {}, text));
    const head = (kicker, title, lede) => h("header", { class: "ct-h" }, h("div", { class: "kicker" }, kicker), h("h2", {}, ...[].concat(title)), lede ? h("p", { class: "ct-lede" }, ...[].concat(lede)) : null);
    const em = t => h("em", {}, t);
    const card = (label, title, ...body) => h("div", { class: "ct-card" }, label ? h("div", { class: "ct-lbl" }, label) : null, title ? h("h3", {}, title) : null, ...body);
    const at = (n, el) => (el.setAttribute("data-at", String(n)), el);
    // In-slide steps: → (Space, Enter) and ← (Backspace) walk 0..n before the slide changes; ⌘/Alt+→ skips them.
    const steps = (el, n) => {
      let i = 0;
      const paint = () => {
        el.dataset.step = String(i);
        el.querySelectorAll("[data-at]").forEach(x => x.classList.toggle("on", Number(x.getAttribute("data-at")) <= i));
      };
      paint();
      return {
        enter(dir) {
          i = dir < 0 ? n : 0;
          paint();
        },
        steps: () => [i, n],
        onNext() {
          if (i >= n) return false;
          i++;
          paint();
          return true;
        },
        onPrev() {
          if (i <= 0) return false;
          i--;
          paint();
          return true;
        },
      };
    };
    // Title: the deck introduces itself and its first keys
    {
      resetIndex();
      out.push({
        id: "title",
        group: "intro",
        notes:
          "What: A starter deck that explains itself: every slide teaches one part of the cracktro runtime or the skill that edits it.\nWhy: The fastest way to learn the keys is to use them while reading about them.\nWhen: Press → to step through, or G for the map; replace this deck with your own talk once you know your way around.",
        el: h(
          "section",
          { class: "slide ct ct-title home" },
          h("div", { class: "kicker" }, "SELF-TEACHING TALK DECK"),
          h("h1", {}, letters(TITLE, "l-grad")),
          h(
            "div",
            { class: "ct-title-commands" },
            h("div", { class: "ct-title-command" }, h("b", {}, "INSTALL THE SKILL"), h("code", {}, "gh skills add githubnext/cracktro cracktro")),
            h("div", { class: "ct-title-command" }, h("b", {}, "TRY IT IN YOUR AGENT"), h("code", {}, "/cracktro build a deck for this repo"))
          )
        ),
      });
    }

    // Features: illustrative scenes inspired by the gh-aw deck's diagrams and simulations.
    // Three checks wrap every workflow run: layers appear one per step, then a packet crosses all three (CSS in .ct-ly-*).
    {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("class", "ct-ly-svg");
      svg.setAttribute("viewBox", "0 0 1640 540");
      svg.setAttribute("role", "img");
      // Centre (820, 272); input and output are the two halves of the outer ring (r 232), the token limit is the inner ring (r 156).
      const inArc = "M795.8 41.3 A232 232 0 0 0 795.8 502.7";
      const outArc = "M844.2 41.3 A232 232 0 0 1 844.2 502.7";
      svg.innerHTML = `
        <path class="wire" d="M250 272 H1390"/>
        <rect class="chip" x="40" y="240" width="210" height="64" rx="14"/><text class="chip-t" x="145" y="280" text-anchor="middle">ISSUE</text>
        <rect class="chip" x="1390" y="240" width="210" height="64" rx="14"/><text class="chip-t" x="1495" y="280" text-anchor="middle">PULL REQUEST</text>
        <g data-at="1"><path class="ring" d="${inArc}"/><path class="flash in" d="${inArc}"/>
          <text class="nm" x="600" y="100" text-anchor="end">INPUT CHECKS</text><text x="600" y="132" text-anchor="end">filter what comes in</text></g>
        <g data-at="2"><circle class="ring tok" cx="820" cy="272" r="156"/><circle class="flash tok" cx="820" cy="272" r="156"/>
          <path class="lead" d="M710 382 L614 448"/>
          <text class="nm" x="600" y="462" text-anchor="end">TOKEN LIMITS</text><text x="600" y="494" text-anchor="end">only what the run needs</text></g>
        <g data-at="3"><path class="ring" d="${outArc}"/><path class="flash out" d="${outArc}"/>
          <text class="nm" x="1040" y="100">OUTPUT REVIEW</text><text x="1040" y="132">check what goes out</text></g>
        <circle class="core" cx="820" cy="272" r="86"/><circle class="flash run" cx="820" cy="272" r="86"/>
        <text class="core-t" x="820" y="270" text-anchor="middle">WORKFLOW</text><text x="820" y="302" text-anchor="middle">agent run</text>
        <g data-at="4" aria-hidden="true"><circle class="packet" cx="250" cy="272" r="13"/></g>
      `;
      const aria = [
        "Illustrative: an issue goes into a workflow run and a pull request comes out, with nothing around the run yet.",
        "Input checks, the left half of an outer ring, filter what comes in.",
        "A token limit, an inner ring around the run, allows only what the run needs.",
        "Output review, the right half of the outer ring, checks what goes out.",
        "A packet travels from the issue to the pull request, and each of the three layers lights as it crosses.",
        "With motion off, the packet stops and the three labelled layers stay lit.",
      ];
      const el = h(
        "section",
        { class: "slide ct features" },
        head("Features · animated illustration", ["Three checks wrap ", em("every workflow run")], "Illustrative layers; press → to add one at a time."),
        h(
          "div",
          { class: "ct-demo ct-ly-board" },
          h("div", { class: "ct-demo-label" }, "Illustrative · one run, three layers"),
          svg,
          at(5, h("p", { class: "ct-note ct-ly-note" }, keys("Q"), h("span", {}, "stops the motion; the labelled layers still tell the story.")))
        )
      );
      const st = steps(el, 5);
      const paint = () => {
        const step = Number(el.dataset.step);
        svg.setAttribute("aria-label", step < 4 ? aria.slice(0, step + 1).join(" ") : `${aria.slice(0, 4).join(" ")} ${aria[step]}`);
      };
      paint();
      out.push({
        id: "feature-stage",
        group: "features",
        notes:
          "What: An illustrative workflow run gains three layers, one per step: input checks, a token limit and output review. Then a packet carries an issue to a pull request, and each layer lights as the packet crosses it. The layers borrow the visual language of the gh-aw deck's security slides; this is not a security assessment.\nWhy: Motion can make layers of protection visible before a speaker explains them. The static labels carry the same story when motion is reduced.\nWhen: Press → for each layer and let the packet cross once, then press Q to show the still version before moving on to the hand-off.",
        el,
        enter(dir) {
          st.enter(CracktroDeck.reducedMotion() ? -1 : dir);
          paint();
        },
        steps: st.steps,
        onNext() {
          const moved = st.onNext();
          paint();
          return moved;
        },
        onPrev() {
          const moved = st.onPrev();
          paint();
          return moved;
        },
      });
    }

    // Agents propose, a person decides: work fans out to three agents, rejoins at a maintainer and ends with a decision (CSS in .ct-flow-*).
    {
      // CracktroDeck.aw draws agentic workflow nodes: engine discs (aw.agent) and mascot people (aw.maintainer).
      const { aw } = window.CracktroDeck;
      const rows = [
        { y: 122, engine: "copilot", task: "Investigate the issue", result: "FINDINGS", decision: "✓ Accept findings" },
        { y: 272, engine: "claude", task: "Draft a fix", result: "PULL REQUEST", decision: "✓ Merge the fix" },
        { y: 422, engine: "codex", task: "Update the docs", result: "DOCS DRAFT", decision: "↩ Ask for changes", back: true },
      ];
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("class", "ct-flow-svg");
      svg.setAttribute("viewBox", "0 0 1640 520");
      svg.setAttribute("role", "img");
      // Columns: trigger (x 0-300), agents (340-1100), review (1140-1640); rows share y with the packets' --dy offsets.
      svg.innerHTML = `
        <defs><marker id="ctFlowArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e3b341"/></marker></defs>
        <rect class="lane" x="0" y="0" width="300" height="520" rx="18"/>
        <rect class="lane" x="340" y="0" width="760" height="520" rx="18"/>
        <rect class="lane" x="1140" y="0" width="500" height="520" rx="18"/>
        <text class="label" x="28" y="38">01 / TRIGGER</text><text class="label" x="368" y="38">02 / AGENTS</text><text class="label" x="1168" y="38">03 / REVIEW</text>
        <rect class="node" x="30" y="224" width="240" height="96" rx="16"/>
        <text x="56" y="264">Schedule</text><text class="sub" x="56" y="296">starts one run</text>
        <g data-at="1">
          <path class="wire" d="M270 272 H320 M320 122 V422 M320 122 H380 M320 272 H380 M320 422 H380"/>
          ${rows.map(r => `<rect class="node" x="380" y="${r.y - 40}" width="620" height="80" rx="16"/>${aw.agent({ x: 428, y: r.y, engine: r.engine, cls: "on" })}<text x="480" y="${r.y + 9}">${r.task}</text>`).join("")}
        </g>
        <g data-at="2">
          <path class="wire" d="M1000 122 H1060 V422 H1000 M1000 272 H1196"/>
          ${rows.map(r => `<rect class="chip" x="790" y="${r.y - 24}" width="190" height="48" rx="12"/><text class="chip-t" x="885" y="${r.y + 6}" text-anchor="middle">${r.result}</text>`).join("")}
        </g>
        <g data-at="3">
          <circle class="halo" cx="1230" cy="272" r="46"/>
          ${aw.maintainer({ x: 1230, y: 272, w: 0, cls: "on" })}
          <text class="who" x="1226" y="212" text-anchor="middle">MAINTAINER</text>
          <path class="wire peak" d="M1264 272 H1340 M1312 122 V422 M1312 122 H1340 M1312 422 H1340"/>
          ${rows.map(r => `<rect class="decide${r.back ? " back" : ""}" x="1340" y="${r.y - 30}" width="270" height="60" rx="14"/><text x="1362" y="${r.y + 9}">${r.decision}</text>`).join("")}
        </g>
        <g data-at="4">
          <path class="return" d="M1475 452 V500 H690 V468" marker-end="url(#ctFlowArrow)"/>
          <text class="return-t" x="960" y="490" text-anchor="middle">back for another pass</text>
        </g>
        <g aria-hidden="true">
          ${rows.map(r => `<circle class="packet out" cx="270" cy="272" r="11" style="--dy: ${r.y - 272}px"/>`).join("")}
          ${rows.map(r => `<circle class="packet in" cx="1000" cy="${r.y}" r="11" style="--dy: ${272 - r.y}px"/>`).join("")}
        </g>
      `;
      const aria = [
        "Illustrative swimlane: a schedule starts one run; three agent lanes and a maintainer wait to the right.",
        "The run fans out to three agents: one investigates the issue, one drafts a fix, one updates the docs.",
        "Each agent returns a result (findings, a pull request, a docs draft) and all three paths rejoin at one maintainer.",
        "The maintainer decides each result: accept the findings, merge the fix, ask for changes on the docs.",
        "The docs draft goes back to its agent for another pass; nothing ships without the maintainer's decision.",
      ];
      const el = h(
        "section",
        { class: "slide ct features" },
        head("Features · animated flow", ["Agents propose, ", em("a person decides")], "An illustrative run; press → to follow the work."),
        h("div", { class: "ct-demo ct-flow-board" }, h("div", { class: "ct-demo-label" }, "Illustrative · one scheduled run"), svg)
      );
      const st = steps(el, 4);
      const paint = () => svg.setAttribute("aria-label", aria[Number(el.dataset.step)]);
      paint();
      out.push({
        id: "feature-sound-and-skins",
        group: "features",
        notes:
          "What: An illustrative scheduled run fans out to three agents (research, a fix, the docs), their results rejoin at one maintainer, and the maintainer decides each one: accept, merge or ask for changes. Packets move only on the step that introduces their path. The lanes borrow the swimlane style of the gh-aw deck's event-driven hand-offs.\nWhy: A moving signal draws the eye across a branching flow one hand-off at a time, so the build lands on the human decision instead of showing every path at once.\nWhen: Press → for the fan-out, the return and the decision; with reduced motion the packets stay hidden and the labelled paths carry the flow. Then continue to the interactive scene.",
        el,
        enter(dir) {
          st.enter(CracktroDeck.reducedMotion() ? -1 : dir);
          paint();
        },
        steps: st.steps,
        onNext() {
          const moved = st.onNext();
          paint();
          return moved;
        },
        onPrev() {
          const moved = st.onPrev();
          paint();
          return moved;
        },
      });
    }

    // An agent loops until the evidence answers: a lap marker circles think → act → observe beside the transcript (CSS in .ct-il-*).
    {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("class", "ct-il-svg");
      svg.setAttribute("viewBox", "0 0 640 500");
      svg.setAttribute("role", "img");
      // Ring centre (320, 250), r 170: THINK at -90°, ACT at 30°, OBSERVE at 150°; chevrons sit midway, pointing clockwise.
      svg.innerHTML = `
        <circle class="ring" cx="320" cy="250" r="170"/>
        <circle class="ring hot" cx="320" cy="250" r="170"/>
        ${[[467.2, 165, 60], [320, 420, 180], [172.8, 165, 300]].map(([x, y, a]) => `<path class="chev" d="M-9 -12 L5 0 L-9 12" transform="translate(${x} ${y}) rotate(${a})"/>`).join("")}
        <g class="ct-il-spin" aria-hidden="true"><circle class="dot" cx="320" cy="80" r="14"/></g>
        <path class="exit" d="M374 80 H596 M582 66 L598 80 L582 94"/>
        <text class="exit-t" x="486" y="62" text-anchor="middle">ANSWER</text>
        <circle class="stn" cx="320" cy="80" r="54"/><text class="stn-t" x="320" y="87" text-anchor="middle">THINK</text>
        <text class="sub" x="252" y="62" text-anchor="end">picks a move</text>
        <text class="tag" x="252" y="114" text-anchor="end">↻ NOT YET</text>
        <circle class="stn" cx="467.2" cy="335" r="54"/><text class="stn-t" x="467.2" y="342" text-anchor="middle">ACT</text>
        <text class="sub" x="467.2" y="420" text-anchor="middle">a tool runs</text>
        <circle class="stn" cx="172.8" cy="335" r="54"/><text class="stn-t" x="172.8" y="342" text-anchor="middle">OBSERVE</text>
        <text class="sub" x="172.8" y="420" text-anchor="middle">output returns</text>
        <text class="k" x="320" y="222" text-anchor="middle">LAPS</text>
        ${[0, 1, 2].map(n => `<text class="lapn${n === 2 ? " hot" : ""}" data-n="${n}" x="320" y="300" text-anchor="middle">${n}</text>`).join("")}
      `;
      const aria = [
        "Illustrative loop: think, act and observe sit on a ring with an exit marked answer. A user asks why a test failed. Laps: 0.",
        "Lap 1: the agent runs the tests; the tool reports 3 items expected, 2 returned.",
        "The agent judges that this says what failed, not why, so it goes round the loop again instead of answering.",
        "Lap 2: the agent reads list.js; line 12 returns items.slice(0, -1).",
        "The evidence answers: after two laps the agent leaves the loop and replies that slice(0, -1) drops the last item.",
        "Two laps in all. The left arrow retraces a beat; Command or Alt with the right arrow jumps to the next slide.",
      ];
      const ln = (who, ...text) => h("div", { class: "ct-il-ln" }, h("b", {}, who), h("span", {}, ...text));
      const lap = (n, ...lines) => at(n, h("div", { class: "ct-il-lap" }, ...lines));
      const call = tool => [h("i", {}, "call "), tool];
      const el = h(
        "section",
        { class: "slide ct features ct-il" },
        head("Features · interactive simulation", ["An agent ", em("loops"), " until the evidence answers"], "A simulated run; press → to play one beat at a time."),
        h(
          "div",
          { class: "ct-demo ct-il-board" },
          svg,
          h(
            "div",
            { class: "ct-il-term" },
            h("div", { class: "ct-demo-label" }, "Illustrative · simulated agent run"),
            h(
              "div",
              { class: "ct-il-lines" },
              ln("USER", "Why did the test fail?"),
              lap(1, ln("AGENT", ...call("run_tests")), ln("TOOL", "FAIL expected 3 items, got 2")),
              at(2, ln("AGENT", "That says what failed, not why.")),
              lap(3, ln("AGENT", ...call("read_file list.js")), ln("TOOL", "12 │ return items.slice(0, -1)")),
              at(4, h("div", { class: "ct-il-ln hot" }, h("b", {}, "AGENT"), h("span", {}, "slice(0, -1) drops the last item.")))
            )
          ),
          at(5, h("p", { class: "ct-note ct-il-note" }, kbd("←"), h("span", {}, "retraces a beat;"), kbd("⌘/Alt"), kbd("→"), h("span", {}, "jumps to the next slide.")))
        )
      );
      const st = steps(el, 5);
      const paint = () => svg.setAttribute("aria-label", aria[Number(el.dataset.step)]);
      // .snap stops the lap marker from spinning back when the slide is entered; stepping removes it so laps animate.
      const move = moved => (svg.classList.toggle("snap", false), paint(), moved);
      paint();
      out.push({
        id: "feature-interaction",
        group: "features",
        notes:
          "What: A simulated agent loop: a ring of think, act and observe beside a transcript. The first lap's tool output says what failed but not why, so the agent goes round again; the second lap's evidence answers, and the agent leaves the loop. The terminal echoes the stepped agent-loop demonstration in the gh-aw deck; this is not a real run.\nWhy: Showing one state at a time keeps a process legible while the presenter controls its pace; the lap counter makes the repetition visible.\nWhen: Press → for each beat and ← to retrace it; ⌘/Alt+→ and the slide navigation buttons skip the beats.",
        el,
        enter(dir) {
          svg.classList.toggle("snap", true);
          st.enter(dir);
          paint();
        },
        steps: st.steps,
        onNext: () => move(st.onNext()),
        onPrev: () => move(st.onPrev()),
      });
    }

    {
      const values = runDurations;
      const bars = values.map((value, i) => h("span", { class: `ct-chart-bar${i === values.length - 1 ? " outlier" : ""}`, "--h": `${(value / 16) * 100}%`, "--i": i }, h("b", {}, String(value)), h("i", {})));
      const chart = h(
        "div",
        { class: "ct-chart", role: "img" },
        h("div", { class: "ct-demo-label" }, "Illustrative · run time in minutes"),
        h(
          "div",
          { class: "ct-chart-plot", "aria-hidden": "true" },
          h(
            "div",
            { class: "ct-chart-y" },
            [16, 12, 8, 4, 0].map(n => h("span", {}, String(n)))
          ),
          h("div", { class: "ct-chart-bars" }, bars, at(1, h("div", { class: "ct-chart-line target" }, h("span", {}, "8 MIN · EXAMPLE GUIDE"))), at(2, h("div", { class: "ct-chart-line median" }, h("span", {}, "5.5 MIN · MEDIAN"))))
        ),
        h("div", { class: "ct-chart-axis", "aria-hidden": "true" }, h("span", {}, "RUN 1"), h("span", {}, "RUN 8"))
      );
      const el = h(
        "section",
        { class: "slide ct features" },
        head("Features · data story", ["One slow run ", em("stands out")], "Eight fictional runs; press → to build the comparison."),
        h(
          "div",
          { class: "ct-demo ct-data-board" },
          chart,
          h(
            "div",
            { class: "ct-data-details" },
            at(0, h("div", { class: "ct-data-metric" }, h("div", { class: "ct-demo-label" }, "Sample"), h("strong", {}, "8 runs"), h("p", {}, "synthetic durations"))),
            at(1, h("div", { class: "ct-data-metric" }, h("div", { class: "ct-demo-label" }, "Example guide"), h("strong", {}, "8 min"), h("p", {}, "fictional reference"))),
            at(2, h("div", { class: "ct-data-metric" }, h("div", { class: "ct-demo-label" }, "Median"), h("strong", {}, "5.5 min"), h("p", {}, "half above, half below"))),
            at(3, h("div", { class: "ct-data-metric" }, h("div", { class: "ct-demo-label" }, "Longest run"), h("strong", {}, "14 min"), h("p", {}, "6 min above the guide"))),
            h("p", { class: "ct-data-note" }, "Illustrative data and reference; not a measured result.")
          )
        )
      );
      const st = steps(el, 3);
      const paint = () => {
        const step = Number(el.dataset.step);
        bars[bars.length - 1].classList.toggle("focus", step >= 3);
        chart.setAttribute(
          "aria-label",
          `Illustrative bar chart of eight run durations in minutes, on a zero to 16 minute scale: ${values.join(", ")}.${step >= 1 ? " The fictional reference is 8 minutes." : ""}${step >= 2 ? " The median is 5.5 minutes." : ""}${step >= 3 ? " The longest run is 14 minutes, 6 above the reference." : ""}`
        );
      };
      paint();
      out.push({
        id: "feature-data-story",
        group: "features",
        reading: { blocks: [
          { type: "text", text: "Run 8 takes 14 minutes, six above the fictional eight-minute guide. The midpoint of the fourth and fifth runs is 5.5 minutes." },
          runTable,
        ] },
        notes:
          "What: Eight synthetic run durations share a zero baseline. Reveal a fictional eight-minute guide, the 5.5-minute median, and the 14-minute outlier.\nWhy: The reference and summary make the comparison legible; the highlighted run is six minutes above the example guide. None of these values is measured.\nWhen: Step through the layers with the right arrow, then adapt the pattern to sourced data and a real question.",
        el,
        enter(dir) {
          st.enter(CracktroDeck.reducedMotion() ? -1 : dir);
          paint();
        },
        steps: st.steps,
        onNext() {
          const moved = st.onNext();
          paint();
          return moved;
        },
        onPrev() {
          const moved = st.onPrev();
          paint();
          return moved;
        },
      });
    }

    // Same runs, three drawings: one set of minute units morphs between three visualization concepts
    {
      const values = runDurations;
      const total = values.reduce((a, b) => a + b, 0);
      const slow = values.length - 1;
      const x = v => 60 + v * 53.75;
      const units = [];
      let n = 0;
      values.forEach((value, r) => {
        const tie = values.indexOf(value) !== r ? 1 : values.lastIndexOf(value) !== r ? -1 : 0;
        for (let k = 0; k < value; k++, n++) {
          const cx = 70 + r * 112;
          const pos = { bx: cx - 11, by: 370 - (k + 1) * 24 + 2, dx: x(value) - 11, dy: 210 + tie * 20 - 11, ux: 194 + (n % 13) * 44 + 11, uy: 70 + Math.floor(n / 13) * 44 + 11 };
          units.push(h("i", { class: `ct-vz-u${r === slow ? " hot" : ""}`, "--r": r, ...Object.fromEntries(Object.entries(pos).map(([key, v]) => [`--${key}`, `${v}px`])) }));
        }
      });
      const label = (views, style, text, extra = "") => h("span", { class: `ct-vz-l ${views.split(" ").map(v => `v-${v}`).join(" ")} ${extra}`, style }, text);
      const labels = [
        ...values.map((value, r) => label("bar", { left: `${70 + r * 112}px`, top: `${370 - value * 24 - 28}px`, transform: "translateX(-50%)" }, String(value), r === slow ? "hot" : "")),
        ...values.map((_, r) => label("bar", { left: `${70 + r * 112}px`, top: "380px", transform: "translateX(-50%)" }, `R${r + 1}`)),
        ...[0, 4, 8, 12, 16].map(v => label("dot", { left: `${x(v)}px`, top: "380px", transform: "translateX(-50%)" }, v === 16 ? "16 MIN" : `${v}`)),
        label("dot", { left: `${x(5.5)}px`, top: "70px" }, "", "rule"),
        label("dot", { left: `${x(5.5) + 10}px`, top: "70px" }, "5.5 MIN · MEDIAN"),
        label("dot", { left: `${x(8) + 18}px`, top: "250px", width: `${x(14) - x(8) - 36}px` }, "", "gap"),
        label("dot", { left: `${x(11)}px`, top: "262px", transform: "translateX(-50%)" }, "6-MINUTE GAP", "hot"),
        label("unit", { left: "194px", top: "262px" }, `${values[slow]} of ${total} minutes · ${Math.round((values[slow] / total) * 100)}% of all run time`, "big hot"),
        label("unit", { left: "194px", top: "306px" }, "■ = 1 minute · one run of eight"),
      ];
      const view = h("div", { class: "ct-vz", role: "img", "data-view": "bar" }, h("div", { class: "ct-demo-label ct-vz-cap" }, "Illustrative · eight runs, minutes"), h("div", { class: "ct-vz-plot", "aria-hidden": "true" }, units, labels));
      const concepts = [
        ["bar", "Comparison", "bar-chart", "Which run is slow? R8 is the tallest bar."],
        ["dot", "Distribution", "strip-plot", "How far from the rest? Six minutes past the next run."],
        ["unit", "Part-to-whole", "unit-chart", "What does it cost? A quarter of all run time."],
      ];
      const cards = concepts.map(([, intent, technique, text]) => h("div", { class: "ct-vz-card" }, h("b", {}, intent), h("code", {}, technique), h("span", {}, text)));
      const record = at(
        3,
        h(
          "pre",
          { class: "ct-code" },
          h("i", {}, "# this slide in slides.md"),
          "\n#### Visualization\nslide-type: data\nanalytical-intent: comparison, distribution,\n  part-to-whole\nnarrative-pattern: transformation\ntechniques: ",
          h("b", {}, "bar-chart, strip-plot, unit-chart"),
          "\ncomposition: sequential\nanimation: morph"
        )
      );
      const side = h("div", { class: "ct-vz-side" }, cards, record, h("p", { class: "ct-data-note" }, "Illustrative data; not a measured result."));
      const el = h(
        "section",
        { class: "slide ct features" },
        head("Features · visualization", ["Same runs, ", em("three drawings")], "One synthetic dataset, three materially different concepts. Each answers a different question; press → to morph."),
        h("div", { class: "ct-demo ct-vz-board" }, view, side)
      );
      const st = steps(el, 3);
      const aria = {
        bar: `Illustrative bar chart built from one square per minute: eight runs of ${values.join(", ")} minutes; run 8 is the tallest.`,
        dot: "Illustrative strip plot of the same eight runs on a zero to 16 minute axis: seven runs sit between 3 and 8 minutes around a 5.5 minute median; run 8 sits alone at 14, six minutes past the next.",
        unit: `Illustrative unit chart of the same runs: ${total} squares, one per minute; the slowest run's ${values[slow]} squares are ${Math.round((values[slow] / total) * 100)}% of all run time.`,
      };
      const paint = () => {
        const step = Number(el.dataset.step);
        const current = concepts[Math.min(step, 2)][0];
        view.setAttribute("data-view", current);
        view.setAttribute("aria-label", aria[current]);
        cards.forEach((card, i) => card.classList.toggle("cur", i === Math.min(step, 2) || step === 3));
        side.classList.toggle("rec", step === 3);
      };
      paint();
      out.push({
        id: "feature-visual-concepts",
        group: "features",
        reading: { blocks: [
          { type: "text", text: `Bars compare each duration from zero. A strip plot groups the shorter runs and shows the six-minute gap to run 8. A unit chart shows run 8 accounts for ${values[slow]} of ${total} minutes, about ${Math.round(values[slow] / total * 100)}% of the total.` },
          runTable,
        ] },
        notes:
          "What: The same eight synthetic runs morph through three visualization concepts: a bar chart for comparison, a strip plot for distribution and a unit chart for part-to-whole.\nWhy: Each encoding answers a different question, so explore several materially different concepts and pick the one that carries your takeaway; a new palette is not a new concept. None of these values is measured.\nWhen: Ask the skill for a data slide; it records the concepts in the story dossier and the shipped choice in the slide's Visualization field (visual-language.md).",
        el,
        enter(dir) {
          st.enter(CracktroDeck.reducedMotion() ? -1 : dir);
          paint();
        },
        steps: st.steps,
        onNext() {
          const moved = st.onNext();
          paint();
          return moved;
        },
        onPrev() {
          const moved = st.onPrev();
          paint();
          return moved;
        },
      });
    }

    // Agents join the crew: aw.crew groups arrive one per step; work rings and their legend colour in last (CSS in .ct-crw-*).
    {
      const { aw } = window.CracktroDeck;
      const RING = { code: "#4493f8", docs: "#d2a8ff", reviews: "#ffa657" };
      const groups = [
        { name: "Maintainers", color: "#4493f8", members: [{ mascot: "mona", role: "maintainer", weight: 3, colors: [RING.code, RING.reviews] }] },
        { name: "Community", color: "#ffa657", members: [{ mascot: "ducky", role: "contributor", weight: 2, colors: [RING.docs, RING.code] }] },
        {
          name: "Agents",
          color: "#d2a8ff",
          host: { mascot: "mona", role: "maintainer" },
          hostLabel: "Directed by",
          cols: 3,
          members: [
            { engine: "copilot", role: "coding agent", weight: 3, colors: [RING.code, RING.docs] },
            { engine: "claude", role: "engine", weight: 2, colors: [RING.code] },
            { engine: "codex", role: "engine", weight: 2, colors: [RING.reviews] },
          ],
        },
      ];
      const crew = aw.crew({ width: 1570, height: 500, legend: Object.entries(RING).map(([label, color]) => ({ label, color })), groups });
      // aw.crew appends each group's box before its bubbles: tag both with the group index so a step can reveal them.
      let g = -1;
      const bubbles = [];
      for (const kid of crew.el.children) {
        if (kid.classList.contains("cw-box")) g++;
        if (g < 0) continue;
        kid.dataset.g = String(g);
        if (kid.classList.contains("cw-b")) bubbles.push({ el: kid, work: kid.style.getPropertyValue("--ring"), c: groups[g].color });
      }
      crew.el.setAttribute("role", "img");
      const beats = [
        ["One maintainer: ", h("b", {}, "1 person"), "."],
        ["The community joins: ", h("b", {}, "2 people"), "."],
        ["Three agents join, directed by Mona: ", h("b", {}, "2 people + 3 agents"), "; nobody leaves."],
        ["Code, docs and reviews: ", h("b", {}, "each keeps a person"), " beside an agent."],
      ];
      const note = h("p", { class: "ct-crw-note", "aria-hidden": "true" }, beats.map((beat, i) => h("span", { "data-s": String(i) }, ...beat)));
      const aria = [
        "Illustrative crew: one maintainer, Mona.",
        "Illustrative crew: the maintainer Mona and the community contributor Ducky.",
        "Illustrative crew: Mona and Ducky stay; three agents, Copilot, Claude and Codex, join in a group directed by Mona.",
        "Illustrative crew with work rings: code is worked on by Mona, Ducky, Copilot and Claude; docs by Ducky and Copilot; reviews by Mona and Codex. Each kind of work keeps a person beside an agent.",
      ];
      const el = h(
        "section",
        { class: "slide ct features ct-crw" },
        head("Features · teams", ["Agents join the crew; ", em("nobody leaves")]),
        h("div", { class: "ct-demo ct-crew-board" }, h("div", { class: "ct-demo-label" }, "Illustrative · who builds it"), crew.el, note)
      );
      const st = steps(el, 3);
      const paint = () => {
        const step = Number(el.dataset.step);
        for (const b of bubbles) b.el.style.setProperty("--ring", step >= 3 ? b.work : `conic-gradient(${b.c}, transparent 70%, ${b.c})`);
        crew.el.setAttribute("aria-label", aria[step]);
      };
      paint();
      out.push({
        id: "feature-crew",
        group: "features",
        notes:
          "What: An illustrative crew drawn with aw.crew fills in one group per step: a maintainer, a community contributor, then three agents the maintainer directs. Last, the rings colour by work: code, docs and reviews each keep a person beside an agent. Bubble sizes are synthetic, not measured shares.\nWhy: Agents join the team as contributors whose work people review; they do not replace the people.\nWhen: Press → as each group joins and pause on the agents; move the pointer through the bubbles to scatter them. People are the Mona and Ducky mascots unless the deck layout opts into people: github.",
        el,
        enter(dir) {
          crew.reset?.();
          st.enter(dir);
          paint();
        },
        tick(t) {
          crew.tick?.(t);
        },
        steps: st.steps,
        onNext() {
          const moved = st.onNext();
          paint();
          return moved;
        },
        onPrev() {
          const moved = st.onPrev();
          paint();
          return moved;
        },
      });
    }

    {
      // tooltip: { title, text } turns an aw node into a button that opens the Show evidence panel explaining the concept;
      // an `evidence` config attaches a bundled source excerpt to the node it backs and opens it in the same panel.
      const { aw } = window.CracktroDeck;
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("class", "ct-flow-svg");
      svg.setAttribute("viewBox", "0 0 1400 470");
      // a group, not an image, so screen readers still reach the node buttons inside
      svg.setAttribute("role", "group");
      svg.setAttribute("aria-label", "Flow: a developer writes a workflow, its agent opens a pull request, a maintainer reviews it. The people open an explanation; the agent and the pull request open the workflow source behind them.");
      svg.innerHTML = `
        <rect class="lane" x="0" y="0" width="1400" height="470" rx="18"/>
        <text class="label" x="28" y="42">CLICK OR TAB TO A NODE</text>
        <path class="wire" d="M340 235 H460 M760 235 H880 M980 235 H1100"/>
        ${aw.developer({ x: 110, y: 235, w: 220, cls: "on", tooltip: { title: "Developer", text: "The person with the problem. They write a workflow: a Markdown file that says when the agent runs, what it should do and what it may write." } })}
        ${aw.agent({ x: 500, y: 235, w: 250, engine: "codex", cls: "on", evidence: { kind: "yaml", title: "The agent behind the workflow", file: ".github/workflows/daily-doc-updater.md", first: 41, lines: ["engine:", "  id: codex", "  model-provider: github"], mark: [42], note: "The workflow names its engine; the agent reads the repository and works in a sandbox.", href: "https://github.com/github/gh-aw/blob/a90f313cb3b88089286d10266355fb09289c3f10/.github/workflows/daily-doc-updater.md?plain=1#L41-L43" } })}
        ${aw.box({ x: 930, y: 235, icon: "pr", cls: "on", evidence: { kind: "yaml", title: "Its only write is a pull request", file: ".github/workflows/daily-doc-updater.md", first: 23, lines: ["safe-outputs:", "  create-pull-request:", "    auto-merge: true", "    expires: 1d", "    labels:", "    - documentation", "    - automation", "    protected-files: fallback-to-issue"], mark: [23, 24], note: "The agent has no write token; the workflow turns its output into a labelled pull request.", href: "https://github.com/github/gh-aw/blob/a90f313cb3b88089286d10266355fb09289c3f10/.github/workflows/daily-doc-updater.md?plain=1#L23-L30" } })}
        ${aw.maintainer({ x: 1140, y: 235, w: 220, cls: "on", tooltip: { title: "Maintainer", text: "The human decision. They review the diff, ask the agent for changes in comments, and choose whether to merge." } })}
        <text class="sub" x="76" y="330">WHO ASKS</text><text class="sub" x="466" y="330">WHO WORKS</text><text class="sub" x="874" y="330">WHAT SHIPS</text><text class="sub" x="1106" y="330">WHO DECIDES</text>
      `;
      out.push({
        id: "feature-tooltips",
        group: "features",
        notes:
          "What: Each node in this flow is a button. The developer and maintainer carry tooltip: { title, text } and open a short explanation; the agent and the pull request carry an evidence config and open the Show evidence panel with the gh-aw workflow lines behind them. Hover or focus lights a halo around the node.\nWhy: Evidence sits on the node it backs instead of a slide-wide button, so viewers browsing on their own can check each claim in context; the same panel slides up for both, and the slide's animation holds while it is open.\nWhen: Click the pull request, then press Esc to close the panel and return focus to the node.",
        el: h(
          "section",
          { class: "slide ct features" },
          head("Features · tooltips", ["Click a node to ", em("explain"), " it"], "People open a short explanation; the agent and its pull request open the workflow source behind them."),
          h("div", { class: "ct-demo ct-flow-board" }, h("div", { class: "ct-demo-label" }, "Click any node"), svg)
        ),
      });
    }

    // One prompt loads only the guides it needs: a router from prompt to SKILL.md core to the guides it pulls
    {
      // Shelf rows (top 44 + 62·row); wired guides sit in the left column so wires never cross a tile.
      const shelf = [
        ["mechanics.md", "storytelling.md"],
        ["brand.md", "data-stories.md"],
        ["theme.md", "visual-language.md"],
        ["a11y.md", "content-rules.md"],
        ["slide-patterns.md", "voice.md"],
        ["speaker-notes.md", "perf.md"],
        ["setup.md", "+ more"],
      ];
      const lit = { "brand.md": "2", "theme.md": "2", "a11y.md": "2", "speaker-notes.md": "3 4" };
      const tiles = shelf.flatMap((pair, r) =>
        pair.map((name, c) => h("div", { class: `ct-ps-tile${name.startsWith("+") ? " more" : ""}`, "data-s": lit[name] || "", style: { left: `${1070 + c * 295}px`, top: `${44 + r * 62}px` } }, h("code", {}, name), lit[name] ? h("span", {}, "loaded") : null))
      );
      const wires = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      wires.setAttribute("class", "ct-ps-wires");
      wires.setAttribute("viewBox", "0 0 1640 470");
      wires.setAttribute("aria-hidden", "true");
      const wire = (row, s) => `<path class="ct-ps-w" data-s="${s}" d="M980 356 C1026 356 1024 ${69 + row * 62} 1070 ${69 + row * 62}"/>`;
      wires.innerHTML = `<path class="ct-ps-w" data-s="1 2 3 4" d="M470 240 H560"/>${wire(1, "2")}${wire(2, "2")}${wire(3, "2")}${wire(5, "3 4")}`;
      const seg = (text, tag) => h("span", tag ? { class: "ct-ps-seg", "data-tag": tag } : { class: "ct-ps-seg" }, text);
      const prompt = (s, ...lines) => h("div", { class: "ct-ps-say", "data-s": s }, lines.map(l => h("span", {}, ...[].concat(l))));
      const route = (s, ...kids) => h("div", { class: "ct-ps-route", "data-s": s }, ...kids);
      const diagram = h(
        "div",
        { class: "ct-ps-board", role: "img" },
        wires,
        h(
          "div",
          { class: "ct-ps-prompt" },
          h("div", { class: "ct-ps-lbl" }, "Your prompt"),
          prompt("0", h("i", {}, "…")),
          prompt("1 2", ["Use ", seg("/cracktro"), " to"], "add a high-contrast skin", "for a bright projector"),
          prompt("3 4", ["Use ", seg("/cracktro", "skill"), " to"], seg("tighten the speaker notes", "outcome"), ["on ", seg("#kiosk-captions-and-voice", "slide id")])
        ),
        h(
          "div",
          { class: "ct-ps-hub" },
          h("div", { class: "ct-ps-lbl" }, "Always loaded"),
          h("b", {}, "SKILL.md"),
          h("p", {}, "deck layout first · stable slide ids · slide list in step · preview and tests"),
          route("0", h("em", {}, "Reference files"), "load only what the task needs"),
          route("1 2", h("em", {}, "Load when"), "colour, contrast, skins, themes"),
          route("3 4", h("em", {}, "Rule"), "speaker notes follow speaker-notes.md")
        ),
        h("div", { class: "ct-ps-lbl ct-ps-shelf" }, "Guides · on disk until needed"),
        tiles
      );
      const el = h(
        "section",
        { class: "slide ct build ct-ps" },
        head("Build · command", ["One prompt loads only the ", em("guides it needs")], "Press → to send two prompts through the skill."),
        diagram
      );
      const aria = [
        "Diagram: an empty prompt, the always-loaded SKILL.md core in the middle and a shelf of guides on disk, none loaded.",
        "The prompt “Use /cracktro to add a high-contrast skin for a bright projector” reaches SKILL.md, which matches colour, contrast, skins and themes.",
        "Only brand.md, theme.md and a11y.md load; every other guide stays on disk.",
        "A second prompt, “Use /cracktro to tighten the speaker notes on #kiosk-captions-and-voice”, swaps them out: only speaker-notes.md loads.",
        "The second prompt names three things: the skill (/cracktro), the outcome (tighten the speaker notes) and the slide id (#kiosk-captions-and-voice).",
      ];
      const st = steps(el, 4);
      const paint = () => diagram.setAttribute("aria-label", aria[Number(el.dataset.step)]);
      paint();
      out.push({
        id: "prompt-the-skill",
        group: "build",
        notes:
          "What: Two prompts pass through the /cracktro skill. Its core, SKILL.md, is always loaded and routes each task to the guides it needs: a skin request loads the colour and accessibility guides, a notes request swaps them for the speaker-notes guide, and the rest stay on disk.\nWhy: Small always-on rules keep every edit consistent, and on-demand guides keep the agent's context free for your slides.\nWhen: Name the skill, the outcome and the slide id in your prompt; the agent picks the guide.",
        el,
        enter(dir) {
          st.enter(CracktroDeck.reducedMotion() ? -1 : dir);
          paint();
        },
        steps: st.steps,
        onNext() {
          const moved = st.onNext();
          paint();
          return moved;
        },
        onPrev() {
          const moved = st.onPrev();
          paint();
          return moved;
        },
      });
    }

    // The deck is a grid: a live map of this deck; → threads this band and wraps, ↓ skips to the next band and ↑ comes back,
    // then ↓ ladders down every band while → would walk every slide
    {
      const ID = "bands-lines-and-columns";
      const map = h("div", {
        class: "ct-blc-map",
        role: "img",
        "aria-label": "A live map of this deck: one row per band, a themed header first, one square per slide and small squares for examples below their pattern. The right arrow threads along this band and wraps into the next band's header; the down arrow jumps straight to that header and the up arrow comes back to this slide; the down arrow alone visits every band from the top while the right arrow walks every slide.",
      });
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("class", "ct-blc-svg");
      svg.setAttribute("aria-hidden", "true");
      const skipN = h("b", {}, "the rest of this band");
      const downN = h("b", {}, "↓"),
        bandN = h("span", {}, "visits every band"),
        rightN = h("b", { class: "r" }, "→"),
        slideN = h("span", {}, "walks every slide");
      let rowsBuilt = false,
        built = false;
      const cells = new Map();
      // a polyline with rounded corners, then an arrowhead at its last point
      const line = (pts, r = 18) =>
        pts
          .map((p, i) => {
            if (!i) return `M${p[0]} ${p[1]}`;
            const a = pts[i - 1],
              b = pts[i + 1];
            if (!b) return `L${p[0]} ${p[1]}`;
            const d1 = Math.hypot(p[0] - a[0], p[1] - a[1]) || 1,
              d2 = Math.hypot(b[0] - p[0], b[1] - p[1]) || 1,
              k1 = Math.min(r, d1 / 2) / d1,
              k2 = Math.min(r, d2 / 2) / d2;
            return `L${p[0] - (p[0] - a[0]) * k1} ${p[1] - (p[1] - a[1]) * k1}Q${p[0]} ${p[1]} ${p[0] + (b[0] - p[0]) * k2} ${p[1] + (b[1] - p[1]) * k2}`;
          })
          .join("");
      const tip = ([x, y], [dx, dy]) => {
        const n = Math.hypot(dx, dy) || 1,
          ux = dx / n,
          uy = dy / n;
        return `M${x - 16 * ux + 11 * uy} ${y - 16 * uy - 11 * ux}L${x} ${y}L${x - 16 * ux - 11 * uy} ${y - 16 * uy + 11 * ux}`;
      };
      const arrow = (cls, at, d, end, dir) => `<g class="${cls}" data-at="${at}"><path class="ln" pathLength="1" d="${d}"/><path class="tip" d="${tip(end, dir)}"/></g>`;
      // live: one row per band from the runtime's slide list, examples stacked under their pattern
      const build = () => {
        const deck = window.CracktroDeck.deck?.();
        if (!deck) return;
        const list = deck.list(),
          groups = [...new Set(list.map(s => s.group))],
          mine = list.find(s => s.id === ID)?.group;
        if (!rowsBuilt) {
          rowsBuilt = true;
          map.replaceChildren(
            svg,
            ...groups.map(g => {
              const items = list.filter(s => s.group === g);
              return h(
                "div",
                { class: `ct-blc-row${g === mine ? " cur" : ""}`, "data-g": g },
                h("span", {}, items.find(s => s.header)?.heading || g),
                h(
                  "div",
                  { class: "ct-blc-line" },
                  items
                    .filter(s => !s.parent)
                    .map(s => {
                      const cell = h("i", { class: `ct-blc-c${s.header ? " hd" : ""}${s.id === ID ? " me" : ""}`, title: s.heading });
                      cells.set(s.id, cell);
                      return h(
                        "div",
                        { class: "ct-blc-col" },
                        cell,
                        items
                          .filter(k => k.parent === s.id)
                          .map(k => {
                            const kid = h("i", { class: "ct-blc-c kid", title: k.heading });
                            cells.set(k.id, kid);
                            return kid;
                          })
                      );
                    })
                )
              );
            })
          );
        }
        if (!map.offsetWidth) return; // not laid out yet: measure on a later tick
        built = true;
        const rowEls = [...map.querySelectorAll(".ct-blc-row")],
          mains = groups.map(g => list.filter(s => s.group === g && !s.parent)),
          box = el => ({ x: el.offsetLeft + el.offsetWidth / 2, y: el.offsetTop + el.offsetHeight / 2, s: el.offsetWidth / 2 }),
          r = groups.indexOf(mine),
          main = list.filter(s => !s.parent);
        svg.setAttribute("width", String(map.offsetWidth));
        svg.setAttribute("height", String(map.offsetHeight));
        svg.setAttribute("viewBox", `0 0 ${map.offsetWidth} ${map.offsetHeight}`);
        const firsts = mains.map(m => box(cells.get(m[0].id)));
        // gap centre below row i, clear of any examples hanging in it
        const gapY = i => (rowEls[i].offsetTop + rowEls[i].offsetHeight + rowEls[i + 1].offsetTop) / 2;
        // the whole deck as → walks it, row by row (peak, faint) and ↓ dropping from each band's first slide (peak, accent)
        const snake = [];
        mains.forEach((m, i) => {
          const a = firsts[i],
            z = box(cells.get(m[m.length - 1].id));
          snake.push([a.x, a.y]);
          if (i < mains.length - 1) snake.push([z.x + z.s + 22, z.y], [z.x + z.s + 22, gapY(i)], [a.x - a.s - 22, gapY(i)], [a.x - a.s - 22, firsts[i + 1].y]);
        });
        let ladder = "";
        for (let i = 0; i + 1 < firsts.length; i++) {
          const a = firsts[i],
            b = firsts[i + 1],
            end = [b.x, b.y - b.s - 6];
          ladder += `<path class="ln" pathLength="1" d="M${a.x} ${a.y + a.s + 6}V${end[1]}"/><path class="tip" d="${tip(end, [0, 1])}"/>`;
          cells.get(mains[i + 1][0].id).classList.add("lad");
        }
        cells.get(mains[0][0].id).classList.add("lad");
        let local = "";
        const k = mains[r]?.findIndex(s => s.id === ID) ?? -1;
        if (k >= 0 && r + 1 < mains.length) {
          const me = box(cells.get(ID)),
            z = box(cells.get(mains[r][mains[r].length - 1].id)),
            hd = firsts[r + 1],
            y = gapY(r),
            xr = z.x + z.s + 26,
            xl = hd.x - hd.s - 26,
            meB = me.y + me.s + 8,
            hdT = hd.y - hd.s - 8,
            mid = (meB + hdT) / 2,
            wrapEnd = [hd.x - hd.s - 8, hd.y];
          local =
            arrow("r", 1, line([[me.x + me.s + 8, me.y], [xr, me.y], [xr, y], [xl, y], [xl, hd.y], wrapEnd]), wrapEnd, [1, 0]) +
            arrow("d", 2, `M${me.x + 6} ${meB}C${me.x + 6} ${mid + 12} ${hd.x + 12} ${mid - 12} ${hd.x + 12} ${hdT}`, [hd.x + 12, hdT], [0, 1]) +
            arrow("u", 3, `M${hd.x - 12} ${hdT}C${hd.x - 12} ${mid - 12} ${me.x - 6} ${mid + 12} ${me.x - 6} ${meB}`, [me.x - 6, meB], [0, -1]);
          // ↓ skips the rest of this band: its later main-line slides and every example hanging below this band
          const later = mains[r].slice(k + 1);
          later.forEach(s => cells.get(s.id).classList.add("skip"));
          list.filter(s => s.parent && s.group === mine && later.some(l => l.id === s.parent)).forEach(s => cells.get(s.id).classList.add("skip"));
          skipN.textContent = `${later.length} slide${later.length === 1 ? "" : "s"}`;
        }
        svg.innerHTML = `<g class="snake" data-at="4"><path class="ln" pathLength="1" d="${line(snake, 14)}"/></g><g class="lad" data-at="4">${ladder}</g>${local}`;
        svg.querySelectorAll("[data-at]").forEach(g => g.classList.toggle("on", Number(g.getAttribute("data-at")) <= Number(el.dataset.step)));
        downN.textContent = `↓ ×${groups.length - 1}`;
        bandN.textContent = `visits all ${groups.length} bands`;
        rightN.textContent = `→ ×${main.length - 1}`;
        slideN.textContent = `walks ${main.length - 1} slides to the same place`;
      };
      const el = h(
        "section",
        { class: "slide ct nav ct-blc" },
        head("Navigate · the grid", ["→ reads a band, ↓ ", em("skips"), " to the next"], "This deck, live: one row per band, one square per slide. Press → to move."),
        h(
          "div",
          { class: "ct-blc-body" },
          map,
          h(
            "div",
            { class: "ct-blc-rail" },
            h(
              "div",
              { class: "ct-blc-legend" },
              h("span", {}, h("i", { class: "ct-blc-c me" }), "you are here"),
              h("span", {}, h("i", { class: "ct-blc-c hd" }), "band header"),
              h("span", {}, h("i", { class: "ct-blc-c" }), "slide"),
              h("span", {}, h("i", { class: "ct-blc-c kid" }), "example")
            ),
            at(1, h("div", { class: "ct-blc-k r" }, kbd("→"), h("p", {}, "Reads on, square by square, then wraps into the next band"))),
            at(2, h("div", { class: "ct-blc-k d" }, kbd("↓"), h("p", {}, "Jumps to the next band's header, skipping ", skipN, h("small", {}, "PgDn always jumps; in a column, ↓ walks its examples first")))),
            at(3, h("div", { class: "ct-blc-k u" }, kbd("↑"), h("p", {}, "Comes back up to the same spot"))),
            at(4, h("div", { class: "ct-blc-peak" }, downN, bandN, rightN, slideN))
          )
        )
      );
      const st = steps(el, 4);
      out.push({
        id: "bands-lines-and-columns",
        group: "move",
        notes:
          "What: A live map of this deck, drawn from the runtime's own slide list: one row per band with its themed header first, one square per slide and small squares for examples. The steps trace → from here, then ↓ and ↑, then ↓ down every band from the top.\nWhy: The deck is a grid, so the arrows move two ways: → reads every slide and wraps into the next band, ↓ skips to the next band's header and ↑ comes back to the same spot. A few ↓ presses visit every band; → walks every slide.\nWhen: Press ↓ or PgDn to skip a band you don't need and ↑ to return; plan each band as one story the room can skip as a whole.",
        el,
        enter(dir) {
          if (!built) build();
          st.enter(dir);
        },
        tick() {
          if (!built) build();
        },
        steps: st.steps,
        onNext: st.onNext,
        onPrev: st.onPrev,
      });
    }

    // → finishes a slide's steps before it turns the page: a two-step mini slide filmed press by press, → walking its
    // steps beside the onNext() that answers each press, then ⌘/Alt+→ jumping the step that is left
    {
      const mini = (k, done) =>
        h(
          "div",
          { class: "ct-sbs-f", "data-k": String(k) },
          h("i", { class: "t" }),
          h("span", { class: "b" }, [0, 1].map(j => h("i", { class: j < done ? "d" : "" }))),
          h("span", { class: "p" }, [0, 1].map(j => h("i", { class: j < done ? "d" : "" })))
        );
      const nextSlide = k => h("div", { class: "ct-sbs-f next", "data-k": String(k) }, h("b", {}, "Next slide"));
      const cell = (f, label, cls) => h("div", { class: "ct-sbs-cell" }, f, h("span", cls ? { class: cls } : {}, label));
      const go = () => h("span", { class: "ct-sbs-go" }, "→");
      const arc = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      arc.setAttribute("class", "ct-sbs-arc");
      arc.setAttribute("viewBox", "0 0 1012 150");
      arc.setAttribute("aria-hidden", "true");
      arc.innerHTML = '<path d="M480 30C560 -60 724 -60 804 30"/><path d="M802 8L804 30L783 25"/>';
      const el = h(
        "section",
        { class: "slide ct nav ct-sbs" },
        head("Navigate · steps", ["→ finishes the ", em("steps"), ", then turns the page"], "This slide counts its own steps in the pips below. Press → to watch a two-step slide answer."),
        h(
          "div",
          { class: "ct-sbs-body" },
          h(
            "div",
            { class: "ct-sbs-strips", role: "img", "aria-label": "Two filmstrips of a slide with two steps. Pressing right arrow shows step 1, then step 2, and only the third press turns the page to the next slide. Command or Alt with right arrow, pressed after step 1, jumps straight to the next slide and step 2 never runs." },
            h(
              "div",
              { class: "ct-sbs-lane" },
              h("div", { class: "ct-sbs-lab" }, kbd("→"), kbd("Space"), kbd("Enter"), h("span", {}, "steps first")),
              h(
                "div",
                { class: "ct-sbs-film" },
                cell(mini(0, 0), "0 of 2"),
                at(1, go()),
                at(1, cell(mini(1, 1), "1 of 2")),
                at(2, go()),
                at(2, cell(mini(2, 2), "2 of 2")),
                at(3, go()),
                at(3, cell(nextSlide(3), "no step left", "skip"))
              )
            ),
            at(
              4,
              h(
                "div",
                { class: "ct-sbs-lane jump" },
                h("div", { class: "ct-sbs-lab" }, kbd("⌘/Alt"), "+", kbd("→"), h("span", {}, "skips what is left")),
                h(
                  "div",
                  { class: "ct-sbs-film" },
                  h("span", {}),
                  h("span", {}),
                  cell(mini(1, 1), "1 of 2"),
                  h("span", {}),
                  cell(h("div", { class: "ct-sbs-f ghost" }, h("i", { class: "t" }), h("span", { class: "b" }, h("i", { class: "d" }), h("i", {})), h("span", { class: "p" }, h("i", { class: "d" }), h("i", {}))), "step 2 never runs", "skip"),
                  h("span", {}),
                  cell(nextSlide(4), "next slide"),
                  arc
                )
              )
            )
          ),
          h(
            "div",
            { class: "ct-sbs-side" },
            card(
              "The slide answers →",
              null,
              h(
                "pre",
                { class: "ct-code ct-sbs-code" },
                h("span", {}, h("b", {}, "onNext"), "() {"),
                h("span", { class: "n" }, "  if (i >= n) ", h("b", {}, "return false"), ";"),
                h("span", { class: "y" }, "  show(++i);"),
                h("span", { class: "y" }, "  ", h("b", {}, "return true"), ";"),
                h("span", {}, "}"),
                h("span", { class: "ct-sbs-stamp" }, "never called")
              ),
              h(
                "div",
                { class: "ct-sbs-say" },
                h("span", { class: "s0" }, "Every → asks the slide ", h("b", {}, "first"), "."),
                h("span", { class: "s1" }, h("b", {}, "true"), ": a step ran, the slide keeps the press."),
                h("span", { class: "s3" }, h("b", {}, "false"), ": nothing left, the deck turns the page."),
                h("span", { class: "s4" }, h("b", {}, "⌘/Alt+→"), " goes straight to the deck."),
                h("span", { class: "s5" }, "Steps build the point; ", h("b", {}, "⌘/Alt"), " means you never get stuck in one.")
              )
            ),
            at(
              5,
              h(
                "div",
                { class: "ct-sbs-back" },
                h("p", {}, kbd("←"), kbd("Backspace"), h("span", {}, "walk the steps back")),
                h("p", {}, kbd("⌘/Alt"), "+", kbd("←"), h("span", {}, "skips back past them"))
              )
            )
          )
        )
      );
      const st = steps(el, 5);
      out.push({
        id: "steps-before-slides",
        group: "move",
        notes:
          "What: Two filmstrips of a slide with two steps. → shows step 1, then step 2, and only the third press turns the page; the slide's onNext() beside them lights the line that answers each press. Then ⌘ or Alt with → jumps from step 1 straight to the next slide, and step 2 never runs.\nWhy: → asks the slide first: onNext() returning true keeps the press, false lets the deck change slide. ⌘/Alt+→ never asks, so a presenter is never stuck inside a long build or a demo. ← and Backspace walk the steps back; ⌘/Alt+← skips back.\nWhen: Use steps for reveals and demos, one new idea per press; keep each slide's step in its own closure, reset it in enter(dir), and return [done, total] from steps() so the pips at the bottom count them.",
        el,
        enter: st.enter,
        steps: st.steps,
        onNext: st.onNext,
        onPrev: st.onPrev,
      });
    }

    // Hang examples below: this band's live main line; the worked example drops into a column and the line closes up
    {
      const ID = "columns-hold-examples";
      const tile = (cls, label, fallback, ...extra) => {
        const t = h("span", { class: "ct-chx-h" }, fallback);
        return [h("div", { class: `ct-chx-tile ${cls}` }, h("span", { class: "ct-lbl" }, label), t, ...extra), t];
      };
      const count = h("span", {}, "1");
      const dock = h("b", {}, "↓ 1");
      const [prevEl, prevT] = tile("prev", "Main line", "The slide before");
      const [patEl, patT] = tile("pat", "Pattern", "This slide", at(1, h("code", { class: "ct-chx-chip" }, 'key: "examples"')), at(3, h("span", { class: "ct-chx-n", title: "examples below" }, "↓ ", count)));
      const [exEl, exT] = tile("ex", "Example", "Its example", at(2, h("code", { class: "ct-chx-chip" }, 'under: "examples"')));
      const [nextEl, nextT] = tile("next", "Main line", "The slide after");
      let built = false;
      // live: this band's main line around this slide, and the example that really hangs below it
      const build = () => {
        const deck = window.CracktroDeck.deck?.();
        if (!deck) return;
        built = true;
        const list = deck.list(),
          main = list.filter(s => !s.parent),
          k = main.findIndex(s => s.id === ID),
          kids = list.filter(s => s.parent === ID);
        if (k < 0 || !kids.length) return;
        patT.textContent = main[k].heading;
        prevT.textContent = main[k - 1]?.heading ?? "—";
        nextT.textContent = main[k + 1]?.heading ?? "—";
        exT.textContent = kids[0].heading;
        count.textContent = String(kids.length);
        dock.textContent = `↓ ${kids.length}`;
      };
      const el = h(
        "section",
        { class: "slide ct nav ct-chx" },
        head("Navigate · columns", ["Hang examples ", em("below"), ": the main line stays short"], "A worked case on the main line is a stop for everyone. Press → to hang this band's own example below."),
        h(
          "div",
          { class: "ct-chx-board", role: "img", "aria-label": "This band's main line: the slide before, this pattern slide, its worked example and the slide after. The pattern gets a key, the example the same under value, the example drops into a column below the pattern, and the main line closes up so the right arrow skips the column." },
          h("span", { class: "ct-chx-row r1" }, "Main line · → walks it"),
          h("span", { class: "ct-chx-row r2" }, "Column · ↓ opens it"),
          h("i", { class: "ct-chx-track" }),
          h("i", { class: "ct-chx-slot" }),
          at(2, h("i", { class: "ct-chx-drop" }, kbd("↓"))),
          prevEl,
          patEl,
          exEl,
          nextEl,
          at(3, h("div", { class: "ct-chx-peak" }, h("b", {}, "→ now skips the column"), h("span", {}, "The dock's ", dock, " button says how many examples wait below."))),
          at(4, h("div", { class: "ct-chx-out" }, h("b", {}, "Hang below"), h("span", {}, "worked cases, variants, deep dives"), h("b", {}, "Keep on the line"), h("span", {}, "anything the next slide builds on")))
        )
      );
      const st = steps(el, 4);
      out.push({
        id: "columns-hold-examples",
        group: "move",
        key: "examples",
        notes:
          "What: This band's live main line with this slide's real worked example sitting in it; the steps give the pattern a key, the example the same under value, drop it into a column below and close the line up.\nWhy: A worked case only some people need should not be a stop for everyone: → and kiosk mode step past a column, ↓ opens it, and the dock's ↓ button counts the examples below.\nWhen: Hang worked cases, variants and deep dives below their pattern; keep on the line anything the next slide builds on. Pattern and examples share a group; an under value with no matching key stops the deck with an error.",
        el,
        enter(dir) {
          if (!built) build();
          st.enter(dir);
        },
        tick() {
          if (!built) build();
        },
        steps: st.steps,
        onNext: st.onNext,
        onPrev: st.onPrev,
      });
    }

    // Column example: a live crop of the grid around this slide, then each way back to the main line and kiosk's route past it
    {
      const ID = "column-example";
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("class", "ct-cx-svg");
      svg.setAttribute("viewBox", "0 0 1640 360");
      svg.setAttribute("aria-hidden", "true");
      svg.innerHTML = `
        <g class="ct-cx-kiosk" data-at="3"><path class="ln" d="M210 74H1632"/><path d="M727 60L741 74L727 88M1237 60L1251 74L1237 88M1618 60L1632 74L1618 88"/></g>
        <g class="ct-cx-exit" data-at="1"><path d="M930 230V142M914 160L930 142L946 160"/></g>
        <g class="ct-cx-exit" data-at="2"><path d="M1114 294C1330 294 1440 262 1440 142M1424 160L1440 142L1456 160"/><path d="M746 294C530 294 420 262 420 142M404 160L420 142L436 160"/></g>`;
      const title = h("b", {}, "This slide");
      const tile = (cls, label, fallback) => {
        const t = h("span", { class: "ct-cx-h" }, fallback);
        return [h("div", { class: `ct-cx-tile ${cls}` }, h("span", { class: "ct-lbl" }, label), t), t];
      };
      const [prevEl, prevT] = tile("prev", "Main line", "The slide before");
      const [patEl, patT] = tile("pat", "Pattern", "The pattern");
      const [nextEl, nextT] = tile("next", "Main line", "The slide after");
      let built = false;
      // live: this slide's pattern and the main-line slides on either side of it, as ← and → reach them
      const build = () => {
        const deck = window.CracktroDeck.deck?.();
        if (!deck) return;
        built = true;
        const list = deck.list(),
          me = list.find(s => s.id === ID),
          p = list.findIndex(s => s.id === me?.parent);
        if (p < 0) return;
        const main = list.filter(s => !s.parent);
        const k = main.indexOf(list[p]);
        title.textContent = me.heading;
        patT.textContent = list[p].heading;
        prevT.textContent = main[k - 1]?.heading ?? "—";
        nextT.textContent = main[k + 1]?.heading ?? "—";
      };
      const el = h(
        "section",
        { class: "slide ct nav ct-cx" },
        head("Navigate · one level down", ["Examples are a ", em("detour"), ": every arrow rejoins the main line"], "This slide hangs below its pattern. Press → to see each way out."),
        h(
          "div",
          { class: "ct-cx-body" },
          h(
            "div",
            { class: "ct-cx-map", role: "img", "aria-label": "This example one level below its pattern: up or U climbs to the pattern, left and right rejoin the main line on either side of it, and kiosk mode runs along the main line without ever coming down here." },
            svg,
            h("span", { class: "ct-cx-row r1" }, "Main line", at(3, h("i", {}, "kiosk rides only this"))),
            h("span", { class: "ct-cx-row r2" }, "One level down"),
            prevEl,
            patEl,
            nextEl,
            h("div", { class: "ct-cx-tile here" }, h("span", { class: "ct-lbl" }, "Example · you are here"), h("span", { class: "ct-cx-h" }, title), at(3, h("i", { class: "ct-cx-skip" }, "never shown in kiosk mode"))),
            at(1, h("span", { class: "ct-cx-k up" }, kbd("↑"), kbd("U"))),
            at(2, h("span", { class: "ct-cx-k left" }, kbd("←"))),
            at(2, h("span", { class: "ct-cx-k right" }, kbd("→")))
          ),
          at(4, h("p", { class: "ct-cx-out" }, em("Put worked cases down here."), " The main line has to make sense without them."))
        )
      );
      const st = steps(el, 4);
      out.push({
        id: "column-example",
        group: "move",
        under: "examples",
        notes:
          "What: A live crop of the deck grid around this slide: its pattern above, the main-line slides on either side, and this example one level down. The steps draw each way out, then kiosk mode's route.\nWhy: Examples are optional depth: ↑ or U climbs to the pattern, ← and → rejoin the main line beside it, and kiosk mode never lands here, so the main line must stand on its own.\nWhen: Put measured or worked cases in a column under their pattern; keep the pattern slide general.",
        el,
        enter(dir) {
          if (!built) build();
          st.enter(dir);
        },
        tick() {
          if (!built) build();
        },
        steps: st.steps,
        onNext: st.onNext,
        onPrev: st.onPrev,
      });
    }

    // Find any slide by name: search, share by #id, then a slide inserted in front shifts the number but not the id
    {
      const ID = "search-map-and-links";
      const strip = h("div", { class: "ct-sml-strip", role: "img", "aria-label": "This slide and its neighbours in the deck, each with its number and id" });
      const num = h("code", {}, "#N");
      const numTo = h("b", {}, "the slide in front");
      let built = false;
      // live: the slides around this one with their real numbers and ids; the inserted tile is illustrative
      const build = () => {
        const deck = window.CracktroDeck.deck?.();
        if (!deck) return;
        built = true;
        const list = deck.list(),
          me = list.findIndex(s => s.id === ID);
        if (me < 0) return;
        const tile = (s, i) =>
          h(
            "div",
            { class: `ct-sml-tile${i === me ? " me" : ""}` },
            h("b", { class: "ct-sml-n" }, i < me ? `#${i + 1}` : [h("s", {}, `#${i + 1}`), h("span", {}, `#${i + 2}`)]),
            h("span", { class: "ct-sml-t" }, s.heading || s.id),
            h("code", {}, `#${s.id}`)
          );
        const fresh = h("div", { class: "ct-sml-tile new" }, h("b", { class: "ct-sml-n" }, `#${me + 1}`), h("span", { class: "ct-sml-t" }, "A new slide"), h("code", {}, "#a-new-slide"));
        const from = Math.max(0, me - 2),
          tiles = list.slice(from, Math.min(list.length, me + 2)).map((s, k) => tile(s, from + k));
        tiles.splice(me - from, 0, fresh);
        strip.replaceChildren(...tiles);
        num.textContent = `#${me + 1}`;
        numTo.textContent = "A new slide";
      };
      const el = h(
        "section",
        { class: "slide ct nav ct-sml" },
        head("Navigate · find", ["Find any slide by ", em("name"), ", never by number"], "Press → to find this slide, share it, then add a slide in front of it."),
        h(
          "div",
          { class: "ct-sml-body" },
          strip,
          h(
            "div",
            { class: "ct-sml-steps" },
            at(
              1,
              card(
                "1 · Search",
                null,
                h("div", { class: "ct-sml-q" }, kbd("/"), h("span", {}, "find any", h("i", {}))),
                h("div", { class: "ct-sml-hit" }, h("span", {}, "↵"), h("span", {}, h("mark", {}, "Find any"), " slide by name…")),
                h("p", { class: "ct-note" }, "Or ", kbd("Ctrl+K"), " ", kbd("⌘+K"), ". Matches headings, slide text and notes.")
              )
            ),
            at(
              2,
              card(
                "2 · Share",
                null,
                h("div", { class: "ct-sml-q" }, kbd("S"), h("span", { class: "ct-sml-url" }, `?slide=${ID}`)),
                h("p", { class: "ct-note" }, "The link names the slide. The address bar already reads ", h("code", {}, `#${ID}`), ".")
              )
            ),
            at(
              3,
              card(
                "3 · Add a slide in front",
                null,
                h("div", { class: "ct-sml-link bad" }, h("span", {}, "✗"), num, h("span", {}, "now opens ", numTo)),
                h("div", { class: "ct-sml-link ok" }, h("span", {}, "✓"), h("code", {}, `#${ID}`), h("span", {}, "still lands ", h("b", {}, "here")))
              )
            )
          ),
          at(4, h("p", { class: "ct-sml-out" }, em("Search by name, share by id."), " No ", h("code", {}, "id"), "? The heading's slug is used; set one so a rename keeps old links."))
        )
      );
      const st = steps(el, 4);
      out.push({
        id: "search-map-and-links",
        group: "move",
        notes:
          "What: A live strip of this slide and its neighbours with their real numbers and ids. The steps search for this slide, share its link, then insert an illustrative new slide in front of it.\nWhy: A number counts a position and shifts whenever a slide is added; search matches words and an #id link names the slide, so both keep working as the deck grows.\nWhen: Press / or Ctrl/⌘+K to find a slide and S to share it; set id on a slide so a new heading keeps its old links.",
        el,
        enter(dir) {
          if (!built) build();
          st.enter(dir);
        },
        tick() {
          if (!built) build();
        },
        steps: st.steps,
        onNext: st.onNext,
        onPrev: st.onPrev,
      });
    }

    // A booth screen runs this talk without you: one monitor walks K, C, V and P while the bar below shows how long each slide stays
    {
      const ID = "kiosk-captions-and-voice";
      // this slide's Captions in slides.md; the generated reading data wins when the deck has it
      const CAPS = [
        "Picture a conference lobby screen: nobody is standing next to it to press the arrow.",
        "One key and the talk plays itself, captioned like a muted TV over a busy hall.",
        "The part people miss: it never cuts a sentence off. The screen waits for the last caption, and for the last spoken word.",
        "And when you walk up, a presenter window takes the wheel without stopping the show.",
      ];
      const NOTES =
        "What: K turns this deck into an unattended screen: fullscreen, and every 15 seconds (config.kioskInterval) the next main-line slide; column examples and in-slide steps are skipped. Kiosk starts captioned: C toggles roll-up closed captions (C on its own also starts kiosk), and while they are on a slide stays until its captions finish. V reads the same lines aloud with the recorded voice track, or a local browser voice when no track matches, and holds the slide until the last word, at most 60 seconds more. P opens a presenter window with notes, the next slide and a timer; while it is linked the screen holds the slide you choose. K, Esc or the dock's stop button ends it. The monitor and presenter window are mock-ups, the reel shows this deck's real next main-line slides, and the bar's lengths past 15 seconds are illustrative.\nWhy: A booth or lobby has nobody to press the arrow and a hall too loud to hear; pacing each slide by its words means nobody sees a sentence cut off, and a presenter can step in without stopping the show.\nWhen: Press K at a booth or before a talk starts; share a link with ?kiosk=1&cc=1&voice=1 (it opens a lobby that waits for one click), and set kioskInterval in deck.js to change the 15 seconds.";
      const title = () => ["A booth screen runs this talk ", em("without you")];
      const icon = (cls, svg) => `<i class="${cls}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${svg}</svg></i>`;
      // the engine's own kiosk dock icons: stop, captions, voice, presenter; each lights once its key is pressed
      const dock = h("div", { class: "ct-kc-dock" });
      dock.innerHTML = [
        icon("k1", '<rect x="7" y="7" width="10" height="10" rx="1.5" fill="currentColor"/>'),
        icon("k2", '<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M10.5 10a2.5 2.5 0 1 0 0 4M17.5 10a2.5 2.5 0 1 0 0 4"/>'),
        icon("k3", '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M17 6.5a4 4 0 0 1 0 5M19.5 4a7.5 7.5 0 0 1 0 10"/>'),
        icon("k4", '<rect x="2" y="4" width="13" height="10" rx="1.5"/><path d="M6 18h5M8.5 14v4"/><rect x="17" y="4" width="5" height="14" rx="1"/><path d="M18.5 8h2M18.5 11h2"/>'),
      ].join("");
      const item = (k, t) => h("li", {}, h("small", {}, k), h("b", {}, ...[].concat(t)));
      const reel = h("ol", {}, item("This slide", title()));
      const cc = h("div", { class: "ct-kc-cc" });
      const note = h("p", {}, NOTES.split("\n")[0]);
      const next = h("div", { class: "nx" }, "");
      const live = h("p", { class: "ct-kc-live" }, "Lengths past 15 s are illustrative");
      // roll-up captions: the latest three rows of a line, uppercase, ">>" marking the speaker turn
      const rows = text => {
        const out = [];
        for (const w of `>> ${text}`.toUpperCase().split(/\s+/)) {
          if (out.length && (out.at(-1) + " " + w).length <= 30) out[out.length - 1] += " " + w;
          else out.push(w);
        }
        return out.slice(-3);
      };
      let painted = false;
      const paint = () => {
        const deck = window.CracktroDeck.deck?.();
        const authored = window.CracktroReading?.[ID]?.captions;
        cc.replaceChildren(...rows((Array.isArray(authored) && authored.length ? authored : CAPS)[0]).map(r => h("span", {}, r)));
        if (!deck) return;
        painted = true;
        // live: the reel is this slide and the next three main-line slides kiosk mode would show
        const list = deck.list();
        const me = list.findIndex(s => s.id === ID);
        const main = [];
        for (let k = 1; me >= 0 && k < list.length && main.length < 3; k++) {
          const s = list[(me + k) % list.length];
          if (s.parent == null) main.push(s);
        }
        reel.replaceChildren(item(`Slide ${me + 1} · this one`, title()), ...main.map(s => item(`Slide ${s.index + 1}`, s.heading)));
        next.replaceChildren(h("small", {}, "Next"), main[0]?.heading ?? "");
        const report = deck.voiceSync?.();
        const total = report ? report.synced.length + report.stale.length + report.missing.length + report.unverified.length : 0;
        const voice =
          report && window.CracktroVoice
            ? `${report.synced.length} of ${total} slides with recorded voice in sync`
            : "speechSynthesis" in window
              ? "V speaks with a local browser voice"
              : "no voice in this browser, so V stays off";
        live.replaceChildren(`Lengths past 15 s are illustrative · this copy: ${report?.captions ? "authored captions" : "fallback captions (heading, then summary)"} · ${voice}`);
      };
      const seg = (n, cls, len, ks, text) => at(n, h("div", { class: `ct-kc-seg ${cls}` }, h("i", {}, len), h("div", {}, keys(...ks), h("span", {}, text))));
      const el = h(
        "section",
        { class: "slide ct show ct-kc" },
        head("Present · kiosk", title(), "K hands the deck to the screen. Captions and voice set its pace; P takes it back."),
        h(
          "div",
          { class: "ct-kc-body" },
          h(
            "div",
            { class: "ct-kc-top" },
            h(
              "div",
              {
                class: "ct-kc-mon",
                role: "img",
                "aria-label":
                  "A mock booth monitor. First the deck sits in a browser window waiting for the arrow key. K makes it fullscreen and rotates this deck's next main-line slides. C adds roll-up captions in black boxes and the slide stays put while they roll. V adds a voice, and the slide holds until the last word. P links a presenter window and the screen shows Held.",
              },
              h("div", { class: "ct-kc-chrome" }, h("i", {}), h("i", {}), h("i", {}), h("span", {}, `talk/#${ID}`)),
              h(
                "div",
                { class: "ct-kc-scr" },
                h("div", { class: "ct-kc-reel" }, reel),
                h("div", { class: "ct-kc-ph" }, h("i", {}), h("i", {}), h("i", {})),
                h("div", { class: "ct-kc-wave" }, ...[0, 0.3, 0.15, 0.45, 0.1].map(d => h("i", { style: `--d: ${d}s` }))),
                cc,
                h("div", { class: "ct-kc-prog" }),
                h("div", { class: "ct-kc-tag wait" }, "Waiting for →"),
                h("div", { class: "ct-kc-tag fast" }, "15 s each · sped up here"),
                h("div", { class: "ct-kc-tag held" }, "Held · presenter linked"),
                dock
              )
            ),
            at(4, h("div", { class: "ct-kc-link", "aria-hidden": "true" }, h("b", {}, "P"), h("i", {}), "linked: the screen holds; you drive")),
            at(
              4,
              h(
                "div",
                { class: "ct-kc-pw", role: "img", "aria-label": "A mock presenter window with this slide's speaker notes, the next slide and a timer." },
                h("header", {}, "Presenter", h("span", {}, "notes · next · timer")),
                h("div", {}, h("div", {}, h("small", {}, "Notes"), note), h("div", {}, next, h("div", { class: "tm" }, "00:00")))
              )
            )
          ),
          h(
            "div",
            { class: "ct-kc-tl" },
            h("div", { class: "ct-kc-tlh" }, "How long the screen stays on one slide"),
            h(
              "div",
              { class: "ct-kc-track" },
              seg(1, "k", "0 – 15 s", ["K"], "Then the next main-line slide"),
              seg(2, "c", "+ captions", ["C"], "Stays till its captions finish rolling"),
              seg(3, "v", "+ last word, ≤ 60 s", ["V"], "Waits for the last spoken word"),
              seg(4, "p", "held", ["P"], "Holds while a presenter window drives"),
              h("div", { class: "ct-kc-idle" }, "Without K: waits on every slide for →"),
              h("div", { class: "ct-kc-peak", style: "left: 52%" }, "Never cuts a line off")
            )
          ),
          live
        )
      );
      const st = steps(el, 4);
      out.push({
        id: "kiosk-captions-and-voice",
        group: "show",
        notes: NOTES,
        el,
        enter(dir) {
          painted = false;
          paint();
          st.enter(dir);
        },
        // the controller may not exist yet when the deck opens on this slide
        tick() {
          if (!painted) paint();
        },
        steps: st.steps,
        onNext: st.onNext,
        onPrev: st.onPrev,
      });
    }

    // Point and zoom: each key's effect lands on one sample slide, then Esc releases the zoom but keeps the ink
    {
      // A mock slide in 860 x 484 units; the ink mirrors the engine's arrow and box (white outline under the colour).
      const T = [530, 160];
      const bars = [150, 200, 170, 290, 190, 230]
        .map((v, i) => `<rect class="${i === 3 ? "hot" : "bar"}" x="${150 + i * 110}" y="${390 - v}" width="70" height="${v}" rx="4"/>`)
        .join("");
      const ink = d => `<path d="${d}" class="halo"/><path d="${d}" class="pen"/>`;
      const view = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      view.setAttribute("class", "ct-dz-svg");
      view.setAttribute("viewBox", "0 0 860 484");
      view.setAttribute("aria-hidden", "true");
      view.innerHTML = `
        <g class="zoom" style="transform-origin: ${T[0]}px ${T[1]}px">
          <rect class="ph" x="40" y="40" width="300" height="22" rx="11"/><rect class="ph dim" x="40" y="78" width="400" height="14" rx="7"/>
          ${bars}<path class="base" d="M120 390H820"/>
          <g class="ink box">${ink("M466 86H564V402H466Z")}</g>
          <g class="ink arrow">${ink("M700 210L572 160M594.5 188.1L572 160L607.6 154.6")}</g>
        </g>
        <path class="cursor" transform="translate(${T[0]} ${T[1]})" d="M0 0V34L9 25L16 41L23 38L16 22H28Z"/>`;
      // the engine's own dock icons (draw arrows, zoom), pressed while their tool is on
      const dock = h("div", { class: "ct-dz-dock" });
      dock.innerHTML = [
        ["draw", '<path d="M19 19 6 6M6 6h8M6 6v8"/>'],
        ["zoom", '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.9-4.9M10.5 7.5v6M7.5 10.5h6"/>'],
      ]
        .map(([k, svg]) => `<i class="${k}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${svg}</svg></i>`)
        .join("");
      const tool = (n, ks, name, text) => at(n, h("div", { class: "ct-dz-tool" }, keys(...ks), h("div", {}, h("b", {}, name), h("p", {}, ...[].concat(text)))));
      const el = h(
        "section",
        { class: "slide ct show ct-dz" },
        head("Present · pointing", ["Point and zoom ", em("without leaving the slide")], "Two keys layer over any slide, and the slide underneath never changes. Try them here."),
        h(
          "div",
          { class: "ct-dz-board" },
          h(
            "div",
            { class: "ct-dz-rail" },
            h("div", { class: "ct-demo-label" }, "Mid-talk, on any slide"),
            tool(1, ["Ctrl+2"], "Draw", ["Drag an arrow, ", kbd("Ctrl"), "+drag a box; ", kbd("R"), " ", kbd("G"), " ", kbd("B"), " recolour"]),
            tool(2, ["Ctrl+1"], "Zoom", ["Magnifies around the pointer; ", kbd("+"), " ", kbd("-"), " set the level"]),
            tool(3, ["Esc"], "Release", "Zoom goes; ink stays till a second Esc")
          ),
          h(
            "div",
            { class: "ct-dz-stage", role: "img", "aria-label": "A sample slide of six bars. An arrow and a box mark the fourth bar, zoom magnifies around it, then Esc removes the zoom and the ink remains." },
            view,
            dock,
            h("div", { class: "ct-dz-tag peak" }, "Ink and zoom, on one point"),
            h("div", { class: "ct-dz-tag end" }, "The arrow stays with this slide"),
            h("div", { class: "ct-dz-cap" }, "Sample slide · no data")
          )
        )
      );
      const st = steps(el, 3);
      out.push({
        id: "draw-and-zoom",
        group: "show",
        notes:
          "What: Pointing tools that layer over any slide: Ctrl+2 enters draw mode (drag an arrow, Ctrl+drag a box, R G B O Y P recolour, Ctrl+Z undo), Ctrl+1 zooms around the pointer, and Esc releases the zoom. The slide on the right is a mock with no data.\nWhy: A room needs to find one detail without the presenter leaving the deck; the tools combine on the same point, the slide underneath never changes, and drawings stay with their slide and sync to a linked presenter window.\nWhen: Whenever the audience must look at one thing; try Ctrl+2 and drag on this slide now, then press Esc twice to clear.",
        el,
        enter: st.enter,
        steps: st.steps,
        onNext: st.onNext,
        onPrev: st.onPrev,
      });
    }

    // Leave the tour anywhere, B brings you back: the live slide map plays the Five-minute tour, a detour, B, then a break
    {
      const ID = "slide-map-and-timer";
      const tour = TOURS.quick;
      const map = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      map.setAttribute("class", "ct-smt-svg");
      map.setAttribute("aria-hidden", "true");
      const pillT = h("span", { class: "ct-smt-pt" }, tour.title);
      const pillN = h("span", { class: "ct-smt-pn" }, "3/5");
      const backTo = h("span", {}, "stop 3/5");
      let built = false;
      // live: one row per band of this deck, one tile per slide; gold tiles are the tour's stops in deck order
      const build = () => {
        const deck = window.CracktroDeck.deck?.();
        if (!deck) return;
        built = true;
        const list = deck.list();
        const rows = [];
        for (const s of list) (rows.at(-1)?.group === s.group ? rows.at(-1).items : (rows.push({ group: s.group, items: [] }), rows.at(-1).items)).push(s);
        const stops = list.filter(s => tour.slides.includes(s.id)).map(s => s.id);
        const k = Math.ceil(stops.length / 2) - 1,
          at3 = `${k + 1}/${stops.length}`;
        const TW = 62,
          TH = 46,
          GAP = 10,
          RH = 80,
          L = 290;
        const cols = Math.max(...rows.map(r => r.items.length));
        const VW = L + cols * (TW + GAP) + 120,
          VH = rows.length * RH;
        map.setAttribute("viewBox", `0 0 ${VW} ${VH}`);
        const pos = {},
          end = {};
        let tiles = "";
        rows.forEach((r, y) => {
          const label = BANDS[r.group]?.[0] ?? r.group[0].toUpperCase() + r.group.slice(1);
          tiles += `<text class="lbl" x="0" y="${y * RH + RH / 2}">${label}</text>`;
          r.items.forEach((s, x) => {
            const cx = L + x * (TW + GAP) + TW / 2,
              cy = y * RH + RH / 2;
            pos[s.id] = [cx, cy];
            end[cy] = cx + TW / 2;
            const n = stops.indexOf(s.id);
            const cls = ["t", s.header && "hd", n >= 0 && "stop", s.id === ID && "me"].filter(Boolean).join(" ");
            tiles += `<g class="${cls}"><rect class="tile" x="${cx - TW / 2}" y="${cy - TH / 2}" width="${TW}" height="${TH}" rx="6"/><text class="num" x="${cx}" y="${cy}">${s.index + 1}</text>${n >= 0 ? `<text class="num sn" x="${cx}" y="${cy}">${n + 1}</text>` : ""}</g>`;
          });
        });
        const pts = stops.map(id => pos[id]).filter(Boolean);
        const bend = (a, b, lift) => {
          const mx = (a[0] + b[0]) / 2,
            my = (a[1] + b[1]) / 2,
            dx = b[0] - a[0],
            dy = b[1] - a[1],
            d = Math.hypot(dx, dy) || 1;
          return `Q${(mx - (dy / d) * d * lift).toFixed(1)} ${(my + (dx / d) * d * lift).toFixed(1)} ${b[0]} ${b[1]}`;
        };
        const route = pts.length ? `M${pts[0][0]} ${pts[0][1]}` + pts.slice(1).map((p, i) => bend(pts[i], p, -0.18)).join("") : "";
        const from = pos[stops[k]],
          me = pos[ID];
        const edge = (a, b, gap) => {
          const dx = b[0] - a[0],
            dy = b[1] - a[1],
            d = Math.hypot(dx, dy) || 1;
          return [a[0] + (dx / d) * gap, a[1] + (dy / d) * gap];
        };
        let jumps = "",
          tags = "";
        if (from && me) {
          const o1 = edge(from, me, 30),
            o2 = edge(me, from, 34);
          jumps = `<path class="out" d="M${o1[0]} ${o1[1] - 18}${bend([o1[0], o1[1] - 18], [o2[0], o2[1] - 18], -0.35)}" marker-end="url(#ct-smt-ah1)"/>
            <path class="back" d="M${o2[0]} ${o2[1] + 18}${bend([o2[0], o2[1] + 18], [o1[0], o1[1] + 18], -0.35)}" marker-end="url(#ct-smt-ah2)"/>
            <rect class="ring" x="${from[0] - TW / 2 - 9}" y="${from[1] - TH / 2 - 9}" width="${TW + 18}" height="${TH + 18}" rx="12"/>`;
          const tag = (cls, target, text) => {
            const w = text.length * 12.2 + 32,
              ty = target[1],
              tx = Math.min(end[ty] + 28, VW - w - 4);
            return `<g class="tag ${cls}"><path d="M${target[0] + TW / 2 + 4} ${ty}H${tx}"/><rect x="${tx}" y="${ty - 22}" width="${w}" height="44" rx="10"/><text x="${tx + 16}" y="${ty}">${text}</text></g>`;
          };
          tags = tag("here", me, "You are here") + tag("stop3", from, `On tour · stop ${at3}`) + tag("peak", from, `Back at ${at3}, same step`);
        }
        map.innerHTML = `<defs>
            <marker id="ct-smt-ah1" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path class="out-h" d="M0 0L10 5L0 10Z"/></marker>
            <marker id="ct-smt-ah2" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path class="back-h" d="M0 0L10 5L0 10Z"/></marker>
          </defs><path class="route" pathLength="1" d="${route}"/>${tiles}${jumps}${tags}`;
        pillN.textContent = at3;
        backTo.textContent = `stop ${at3}`;
      };
      const step = (n, ks, name, text) => at(n, h("div", { class: "ct-smt-k" }, h("div", {}, keys(...ks), h("b", {}, name)), h("p", {}, ...[].concat(text))));
      const el = h(
        "section",
        { class: "slide ct show ct-smt" },
        head("Present · orientation", ["Jump anywhere; ", em("B brings you back")], "This deck's own map: walk its tour, step off it, come back, then pause."),
        h(
          "div",
          { class: "ct-smt-body" },
          h(
            "div",
            { class: "ct-smt-map", role: "img", "aria-label": `This deck's slide map, one row per band. The ${tour.title} lights its five stops; from stop 3 the presenter jumps to this slide, off the tour, and the tour pill turns into a dashed way back. B returns to stop 3 at the same step. Ctrl+3 then lays a 10-minute break timer over the deck.` },
            map,
            h("div", { class: "ct-smt-pill" }, h("span", {}, h("i", { class: "on-tour" }, "Tour"), h("i", { class: "ret" }, "Back to"), pillT, pillN), h("b", {}, "✕")),
            h(
              "div",
              { class: "ct-smt-tmr" },
              h("div", { class: "ct-smt-ring" }, h("i", {}, "Break"), h("b", {}, "10:00"), h("span", {}, "Esc → ", backTo))
            )
          ),
          h(
            "div",
            { class: "ct-smt-keys" },
            step(0, ["G"], "Map", "Every band and slide on one screen"),
            step(1, ["T"], "Tour", "A named route; only its stops are walked"),
            step(2, ["Enter"], "Detour", "Open any tile; the tour keeps your place"),
            step(3, ["B"], "Back", ["Same stop, same step; ", kbd("X"), " forgets it"]),
            step(4, ["Ctrl+3"], "Break", ["A countdown over the deck; ", kbd("↑"), " ", kbd("↓"), " set minutes"])
          ),
          h("p", { class: "ct-smt-foot" }, "Also in the map: ", kbd("D"), " designs your own view and copies its link; the keyboard manual lists every key.")
        )
      );
      const st = steps(el, 4);
      out.push({
        id: "slide-map-and-timer",
        group: "show",
        notes:
          "What: This deck's live slide map, one row per band, playing the Five-minute tour: G opens the map, T picks a tour, Enter on a tile jumps off it, B returns to the same stop and step, and Ctrl+3 lays the break timer over the deck. D designs a shareable view; the map also holds the keyboard manual.\nWhy: Questions pull a talk off its route; the map lets the presenter jump anywhere without losing the tour, and the break timer pauses the room without leaving the slide.\nWhen: Press G mid-talk to jump; press B to resume a tour or view after a detour, X to stay; press Ctrl+3 before a break (5 to 30 minutes, ↑ ↓ adjust, Space pauses, Esc closes).",
        el,
        enter(dir) {
          if (!built) build();
          st.enter(dir);
        },
        tick() {
          if (!built) build();
        },
        steps: st.steps,
        onNext: st.onNext,
        onPrev: st.onPrev,
      });
    }

    // Every slide is also a page: Tab, Enter, Enter turns this slide's stage into its reading page, zoom rewraps it, Q stills the stage
    {
      // mock-ups of this very slide; the page text mirrors its Summary, Reading and Captions in slides.md
      const SUMMARY = "Tab, Enter, Enter turns any slide into a low vision reading page: its heading, summary, drawing in words and captions, in Light or Dark, rewrapping at any browser zoom. Back on stage, Q turns animations off.";
      const READING = "On the left, a miniature of this slide sits on the fixed stage; on the right, the same slide as its reading page.";
      const CAPS = [
        "Slides are made for the room, at the room's size. What about someone who needs the text twice as big, or still?",
        "Behind every slide sits a plain page: the same words, and the drawing told in a sentence.",
      ];
      const title = () => ["Every slide is also ", em("a page")];
      const stage = h(
        "div",
        { class: "ct-rv-scr" },
        h(
          "div",
          { class: "ct-rv-stg" },
          h("span", { class: "k" }, "Present · accessibility"),
          h("b", { class: "t" }, ...title()),
          h("i", { class: "ld" }),
          h("div", { class: "fig" }, h("i", {}), h("b", {}, "→"), h("i", {})),
          h("div", { class: "row" }, h("i", {}), h("i", {}), h("i", {}), h("i", {}), h("i", {}))
        ),
        h("span", { class: "ct-rv-launch" }, "Accessibility settings"),
        h(
          "div",
          { class: "ct-rv-dlg" },
          h("div", {}, h("b", {}, "Accessibility settings"), h("span", { class: "f" }, "Low vision reading view"), h("span", {}, "Disable animations ", h("i", {}, "Off")), h("span", {}, "Close"))
        ),
        h("div", { class: "ct-rv-toast" }, "Animations off", h("small", {}, "Q toggles"))
      );
      const blk = (tag, cls, ...kids) => h("div", { class: `ct-rv-blk ${cls}` }, h("span", { class: "tag" }, tag), ...kids);
      const page = h(
        "div",
        { class: "ct-rv-scr pg" },
        h(
          "div",
          { class: "ct-rv-page" },
          h("div", { class: "ct-rv-bar" }, h("span", {}, "Back to stage"), h("em", {}, "Color palette"), h("span", {}, h("i", { class: "lt" }, "Light"), h("i", { class: "dk" }, "Dark"), " ▾")),
          h(
            "div",
            { class: "ct-rv-doc" },
            blk("Heading", "", h("h4", {}, "Every slide is also a page")),
            blk("Summary", "", h("p", {}, SUMMARY)),
            blk("Reading", "rd", h("p", {}, READING)),
            blk("Captions", "", h("h5", {}, "Closed captions"), ...CAPS.map(c => h("p", {}, c)))
          )
        ),
        h("div", { class: "ct-rv-peak" }, "Twice the size: the lines rewrap, nothing is cut off"),
        h("div", { class: "ct-rv-zoom" }, "Zoom 200%")
      );
      const step = (n, ks, name, text) => at(n, h("div", { class: "ct-rv-k" }, h("div", {}, keys(...ks), h("b", {}, name)), h("p", {}, ...[].concat(text))));
      const el = h(
        "section",
        { class: "slide ct show ct-rv" },
        head("Present · accessibility", title(), "Three keys turn the stage into a page in your colours, size and pace."),
        h(
          "div",
          { class: "ct-rv-body" },
          h("div", { class: "ct-rv-lbl" }, "Stage · a fixed 16:9 picture"),
          h("div", { class: "ct-rv-lbl r" }, "Low vision reading view · a page"),
          h(
            "div",
            { class: "ct-rv-shot", role: "img", "aria-label": "A miniature of this slide on the fixed stage. Tab reveals an Accessibility settings button; Enter opens the settings with Low vision reading view focused." },
            stage
          ),
          h("div", { class: "ct-rv-mid", "aria-hidden": "true" }, h("span", { class: "go" }, h("b", {}, "→"), "Enter"), h("span", { class: "back" }, h("b", {}, "←"), "Back to stage")),
          h(
            "div",
            { class: "ct-rv-shot", role: "img", "aria-label": "The same slide as a reading page: Back to stage and Color palette controls, then its heading, summary, the drawing described in words, and closed captions. At the peak the page turns dark and doubles in size; the lines rewrap and nothing is cut off." },
            page
          ),
          h(
            "div",
            { class: "ct-rv-keys" },
            step(1, ["Tab"], "Settings", "A hidden Accessibility settings button appears"),
            step(2, ["Enter"], "Reading view", "Low vision reading view is already focused"),
            step(3, ["Enter"], "A page", "Heading, summary, the drawing in words, captions"),
            step(4, ["⌘/Ctrl", "+"], "Your size", "Light or Dark; browser zoom rewraps the text"),
            step(5, ["Q"], "Stillness", "Back on stage, animations off; both choices are remembered")
          )
        )
      );
      const st = steps(el, 5);
      out.push({
        id: "accessibility-reading-and-voice",
        group: "show",
        notes:
          "What: Tab, Enter, Enter opens Low vision reading view: a plain page with this slide's heading, summary, reading text (the drawing in words) and closed captions, in a Light or Dark palette, rewrapping at any browser zoom. Back to stage, Q (or Disable animations in Accessibility settings) turns animations off; the deck remembers both choices. The two screens are mock-ups of this slide.\nWhy: The stage is a fixed 16:9 picture scaled to the window; a page lets each viewer choose size, contrast and pace, and stillness serves anyone motion bothers. Kiosk voice reads the same captions aloud for those who would rather listen.\nWhen: Try Tab, Enter, Enter on this slide now, then Ctrl or ⌘ plus to zoom, Back to stage and Q. A link with ?view=reading opens the page directly.",
        el,
        enter: st.enter,
        steps: st.steps,
        onNext: st.onNext,
        onPrev: st.onPrev,
      });
    }

    // Every slide is two halves: deck.js draws it, slides.md describes it; a rename changes both and keeps the id
    {
      const ID = "anatomy-of-a-slide";
      const title = () => h("span", { class: "ct-an-t" }, h("span", { class: "o" }, "Anatomy of a slide"), h("span", { class: "n" }, "Every slide is two halves, changed together"));
      // source lines and stage parts, each highlighted on the steps listed in its data-s
      const parts = [];
      const lit = node => (parts.push(node), node);
      const ln = (s, ...kids) => lit(h("span", { class: "ct-an-ln", "data-s": s }, ...kids));
      const part = (s, cls, ...kids) => lit(h("div", { class: `ct-an-p ${cls}`, "data-s": s }, ...kids));
      const file = (name, role, ...lines) => h("div", { class: "ct-an-file" }, h("div", { class: "ct-an-tab" }, h("b", {}, name), h("span", {}, role)), h("pre", { class: "ct-an-code" }, ...lines));
      const deckFile = at(
        1,
        file(
          "deck.js",
          "draws it",
          ln("", "out.push({"),
          ln("3", "  id: ", h("b", {}, `"${ID}"`), ","),
          ln("1", "  group: ", h("b", {}, '"build"'), ","),
          ln("1", "  notes: ", h("b", {}, '"What: … Why: … When: …"'), ","),
          ln("1 3", '  el: h("section", …, h("h2", {},'),
          ln("1 3", '    "', title(), '")),'),
          ln("1", "  onNext() {…}, onPrev() {…},"),
          ln("", "});")
        )
      );
      const listFile = at(
        2,
        file(
          "slides.md",
          "describes it",
          ln("2 3", "### ", title(), " ", lit(h("b", { "data-s": "3", class: "ct-an-p" }, `{#${ID}}`))),
          ln("", "#### Summary"),
          ln("2", "One sentence: the takeaway."),
          ln("", "#### Keywords"),
          ln("2", "slide object, stable id, rename"),
          ln("", "#### Captions"),
          ln("2", "- What does it touch?")
        )
      );
      const stage = h(
        "div",
        { class: "ct-an-stage", role: "img", "aria-label": `This slide on stage: its link #${ID}, its band, heading and steps, plus speaker notes, search and captions.` },
        h(
          "div",
          { class: "ct-an-win" },
          part("3", "ct-an-url", h("span", {}, `talk/#${ID}`), h("em", {}, "kept")),
          h(
            "div",
            { class: "ct-an-scr" },
            part("1", "ct-an-kick", "Build · slides"),
            part("1 2 3", "ct-an-h", title()),
            part("1", "ct-an-bars", h("i", {}), h("i", {}), h("i", {})),
            part("1", "ct-an-dots", h("i", { class: "on" }), h("i", {}), h("i", {}), h("i", {}))
          )
        ),
        part("1", "ct-an-strip", kbd("N"), h("span", {}, "What · Why · When")),
        part("2", "ct-an-strip", kbd("/"), h("span", {}, "slide object → found")),
        part("2", "ct-an-strip", keys("C", "V"), h("span", {}, "“What does it touch?”"))
      );
      const el = h(
        "section",
        { class: "slide ct build ct-an" },
        head("Build · slides", ["Every slide is two halves, ", em("changed together")], "Press → to wire each half to the parts of this slide it powers."),
        h(
          "div",
          { class: "ct-an-body" },
          deckFile,
          stage,
          listFile,
          at(4, h("div", { class: "ct-an-commit" }, h("code", {}, "1 commit"), h("span", {}, "deck.js + slides.md"), h("b", {}, `the id stays, so #${ID} still opens it`)))
        )
      );
      const st = steps(el, 4);
      const paint = () => {
        const step = el.dataset.step;
        parts.forEach(p => p.classList.toggle("hl", p.getAttribute("data-s").split(" ").includes(step)));
      };
      paint();
      out.push({
        id: "anatomy-of-a-slide",
        group: "build",
        notes:
          "What: This slide on stage between its two halves: the deck.js object that draws it and its slides.md section that search, captions and voice read. Each step lights one half's fields and the parts of the slide they power; the peak renames the slide in both halves while its id and link stay put.\nWhy: The slide list is what agents, search and captions read; changing both halves in one commit keeps links, search and voice honest. This slide was renamed from \"Anatomy of a slide\" exactly this way.\nWhen: Every time you add, move, rename or reword a slide; keep the id when the heading changes.",
        el,
        enter(dir) {
          st.enter(CracktroDeck.reducedMotion() ? -1 : dir);
          paint();
        },
        steps: st.steps,
        onNext() {
          const moved = st.onNext();
          paint();
          return moved;
        },
        onPrev() {
          const moved = st.onPrev();
          paint();
          return moved;
        },
      });
    }

    // Change the row, not the card: a few checked rows draw every card; edit a row and only its card redraws, and a
    // measured row is held until it carries its source, window, snapshot and refresh guide
    {
      const rows = [
        { key: "G", title: "Slide map", does: "find any slide" },
        { key: "K", title: "Kiosk", does: "run a loop", now: "auto-advance; Esc stops" },
        { key: "Ctrl+3", title: "Break timer", does: "count down a break" },
      ];
      const stat = { title: "Median run", value: "5.5 min", source: "gh run list", window: "30 days", snapshot: "Dec 1", refresh: "refresh/runs.md" };
      // parts shown only at the steps in data-s (.cur), and parts lit (.hl) at the steps in data-h
      const xs = [];
      const lit = [];
      const x = (s, ...kids) => (xs.push(h("span", { class: "ct-dd-x", "data-s": s }, ...kids)), xs[xs.length - 1]);
      const ln = (n, hl, attrs, code, ...status) => (lit.push(h("div", { class: "ct-dd-ln", "data-h": hl, ...attrs }, h("span", { class: "ct-dd-n" }, n), h("span", {}, ...[].concat(code)), h("span", { class: "ct-dd-st" }, ...status))), lit[lit.length - 1]);
      const q = t => `"${t}"`;
      const does = row => (row.now ? [x("0 1", q(row.does)), x("2", h("s", {}, q(row.does)), " ", h("ins", {}, q(row.now))), x("3 4", q(row.now))] : q(row.does));
      const lines = [
        ln("", "", {}, "const rows = ["),
        ...rows.map((row, i) =>
          ln(String(i + 1), row.now ? "2" : "", { class: "ct-dd-ln row" }, [`  { key: ${q(row.key)}, title: ${q(row.title)}, does: `, does(row), " },"], x("1 3 4", "✓ → card ", h("b", {}, String(i + 1))), row.now ? x("2", h("b", {}, "✓ redrawn")) : x("2", "✓ untouched"))
        ),
        at(3, ln("4", "3 4", { class: "ct-dd-ln row" }, [`  { title: ${q(stat.title)}, value: ${q(stat.value)}, measured: true`, x("3", " },"), x("4", ",")], x("3", h("b", {}, "✗ held: no source")), x("4", "✓ → card ", h("b", {}, "4")))),
        at(4, ln("", "4", { class: "ct-dd-ln row" }, `    source: ${q(stat.source)}, window: ${q(stat.window)}, snapshot: ${q(stat.snapshot)}, refresh: ${q(stat.refresh)} },`)),
        ln("", "", {}, "];"),
        ln("", "1", {}, ["rows.map(row => ", h("b", {}, "card"), "(", h("b", {}, "check"), "(row)));"]),
      ];
      const slots = [
        ...rows.map((row, i) =>
          h(
            "div",
            { class: "ct-dd-slot", "data-h": row.now ? "2" : "" },
            h("span", { class: "ct-dd-n" }, String(i + 1)),
            h("div", { class: "ct-dd-face" }, keys(row.key), h("h3", {}, row.title), h("p", {}, row.now ? [x("0 1", row.does), x("2 3 4", row.now)] : row.does)),
            row.now ? x("2", h("em", { class: "ct-dd-stamp" }, "redrawn")) : null
          )
        ),
        h(
          "div",
          { class: "ct-dd-slot held", "data-h": "3 4" },
          h("span", { class: "ct-dd-n" }, "4"),
          x("3", h("div", { class: "ct-dd-hold" }, h("b", {}, "✗ held by check"), h("span", {}, "a measured figure needs:"), h("span", { class: "ct-dd-need" }, ["source", "window", "snapshot", "refresh guide"].map(t => h("span", {}, t))))),
          x("4", h("div", { class: "ct-dd-face" }, h("h3", {}, stat.title), h("strong", {}, stat.value), h("span", { class: "ct-dd-prov" }, `${stat.source} · ${stat.window} · ${stat.snapshot}`, h("br", {}), stat.refresh)))
        ),
      ];
      const cards = h("div", { class: "ct-dd-cards", role: "img" }, slots);
      const el = h(
        "section",
        { class: "slide ct build ct-dd" },
        head("Build · data", ["Change the row, ", em("not the card")], "Repeated content lives in a few checked rows; one template draws every card."),
        h(
          "div",
          { class: "ct-dd-body" },
          h("div", { class: "ct-dd-src" }, h("div", { class: "ct-dd-tab" }, h("b", {}, "deck.js"), h("span", {}, "Illustrative example")), h("div", { class: "ct-dd-code" }, lines)),
          cards
        )
      );
      const aria = [
        "Three empty card slots wait for three data rows: Slide map on G, Kiosk on K, Break timer on Ctrl+3.",
        "Each row passes the check and one card template draws it: three matching cards.",
        "The Kiosk row's text changes from run a loop to auto-advance; Esc stops. Only card 2 redraws; cards 1 and 3 are untouched.",
        "A fourth row, an illustrative measured median run of 5.5 minutes, has no source, so the check holds it and card 4 stays empty, listing source, window, snapshot and refresh guide.",
        "The measured row gains a source, a 30-day window, a snapshot date and a refresh guide; the check passes and card 4 draws with its provenance. All values are illustrative.",
      ];
      const st = steps(el, 4);
      const paint = () => {
        const step = el.dataset.step;
        const has = (node, key) => (node.getAttribute(key) || "").split(" ").includes(step);
        xs.forEach(node => node.classList.toggle("cur", has(node, "data-s")));
        lit.forEach(node => node.classList.toggle("hl", has(node, "data-h")));
        slots.forEach((slot, i) => {
          slot.classList.toggle("hl", has(slot, "data-h"));
          slot.classList.toggle("drawn", i < 3 ? step !== "0" : step === "4");
          slot.classList.toggle("dim", step === "2" && !has(slot, "data-h"));
          if (i === 3) slot.classList.toggle("gone", Number(step) < 3);
        });
        cards.setAttribute("aria-label", `Illustrative. ${aria[Number(step)]}`);
      };
      paint();
      out.push({
        id: "data-driven-augmentation",
        group: "build",
        notes:
          "What: An illustrative rows array draws every card through one check and one card template. The Kiosk row is edited and only its card redraws; a measured median-run row is held by the check until it carries a source, window, snapshot and refresh guide. The keys are real; the measured row and its provenance are synthetic.\nWhy: Repeated content kept as a small, checked data set stays consistent: you fix a row, never a card, and the check stops a figure that cannot say where it came from. Cracktro's own key list in the slide map (G) is drawn from rows like these.\nWhen: Use it for any catalogue, card grid or chart; measured figures also need a source, time window, snapshot and a refresh guide beside the deck.",
        el,
        enter(dir) {
          st.enter(CracktroDeck.reducedMotion() ? -1 : dir);
          paint();
        },
        steps: st.steps,
        onNext() {
          const moved = st.onNext();
          paint();
          return moved;
        },
        onPrev() {
          const moved = st.onPrev();
          paint();
          return moved;
        },
      });
    }

    // Each node carries the lines that prove it: a corner button can't say which claim it backs, so the excerpt moves
    // onto its node; a click opens it over the held slide and Esc returns to the same node and step
    {
      const { aw } = window.CracktroDeck;
      // the agent's excerpt is reused by the panel replica below (inline literal so refresh/evidence.mjs still checks it)
      const ev = { evidence: { kind: "yaml", title: "The agent can only read", file: ".github/workflows/daily-doc-updater.md", first: 8, lines: ["permissions:", "  contents: read", "  issues: read", "  pull-requests: read"], mark: [9, 10, 11], note: "Every permission is read: the agent cannot push, comment or merge on its own.", href: "https://github.com/github/gh-aw/blob/a90f313cb3b88089286d10266355fb09289c3f10/.github/workflows/daily-doc-updater.md?plain=1#L8-L11" } }.evidence;
      const last = ev.first + ev.lines.length - 1,
        sha = /\/blob\/([0-9a-f]{40})\//.exec(ev.href)[1].slice(0, 7);
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("class", "ct-flow-svg ct-ev-svg");
      svg.setAttribute("viewBox", "0 0 600 500");
      svg.setAttribute("role", "group");
      svg.setAttribute("aria-label", "Live flow: a schedule starts a read-only agent, which opens a pull request. Each node is a button that opens the workflow lines behind its claim.");
      const claim = (y, sub, text) => `<text class="sub" x="160" y="${y - 14}">${sub}</text><text x="160" y="${y + 24}">${text}</text>`;
      svg.innerHTML = `
        <path class="wire" d="M80 132 V198 M80 302 V368"/>
        <circle class="ct-ev-pk" cx="80" cy="136" r="7"/><circle class="ct-ev-pk" cx="80" cy="306" r="7"/>
        <g class="ct-ev-ask" aria-hidden="true"><path d="M598 4 L420 64 M598 4 L470 236 M598 4 L470 406"/><text x="404" y="78">?</text><text x="454" y="250">?</text><text x="454" y="420">?</text></g>
        <g class="ct-ev-tie" aria-hidden="true"><path d="M380 250 H582"/><path class="tip" d="M570 240 L586 250 L570 260"/></g>
        <circle class="ct-ev-ring" cx="80" cy="250" r="58" aria-hidden="true"/>
        ${aw.box({ x: 80, y: 80, icon: "calendar", cls: "on", evidence: { kind: "yaml", title: "It runs on a schedule", file: ".github/workflows/daily-doc-updater.md", first: 3, lines: ["on:", "  schedule:", "  - cron: daily around 10:00", "  workflow_dispatch: null"], mark: [4, 5], note: "A daily schedule starts each run; workflow_dispatch also allows a manual one.", href: "https://github.com/github/gh-aw/blob/a90f313cb3b88089286d10266355fb09289c3f10/.github/workflows/daily-doc-updater.md?plain=1#L3-L6" } })}
        ${aw.agent({ x: 80, y: 250, engine: "codex", cls: "on", evidence: ev })}
        ${aw.box({ x: 80, y: 420, icon: "pr", cls: "on", evidence: { kind: "yaml", title: "Its pull request asks for review", file: ".github/workflows/daily-doc-updater.md", first: 31, lines: ["    excluded-files:", "    - README.md", "    - docs/src/content/docs/index.mdx", "    reviewers:", "    - copilot", '    title-prefix: "[docs] "'], mark: [34, 35, 36], note: "Each pull request is titled [docs], requests a Copilot review and leaves excluded files alone.", href: "https://github.com/github/gh-aw/blob/a90f313cb3b88089286d10266355fb09289c3f10/.github/workflows/daily-doc-updater.md?plain=1#L31-L36" } })}
        ${claim(80, "WHEN", "Runs daily")}${claim(250, "WHO", "Can only read")}${claim(420, "WHAT SHIPS", "Asks for review")}
      `;
      const layer = (s, ...kids) => h("div", { class: "ct-ev-l", "data-s": String(s) }, ...kids);
      const lbl = text => h("div", { class: "ct-lbl" }, text);
      const stage = h(
        "div",
        { class: "ct-ev-stage" },
        layer(
          0,
          lbl("Slide-level evidence · deprecated"),
          h("pre", { class: "ct-code" }, "out.push({ id, el,\n  ", h("b", {}, "evidence"), ": { … },  ", h("i", {}, "// one button, top right"), "\n})"),
          h("p", { class: "ct-ev-big" }, "Three claims, one corner button.", h("br"), h("b", {}, "Which claim does it prove?"))
        ),
        layer(
          1,
          lbl("On the node it backs"),
          h(
            "pre",
            { class: "ct-code" },
            "aw.agent({ x, y, engine: \"codex\",\n  ",
            h("b", {}, "evidence"),
            ": { kind: \"yaml\",\n    file: \".github/workflows/daily-doc-updater.md\",\n    first: 8, lines: [ ",
            h("i", {}, `…${ev.lines.length} verbatim lines`),
            " ],\n    mark: [9, 10, 11],\n    href: \"…/blob/",
            h("b", {}, `${sha}…`),
            "?plain=1",
            h("b", {}, `#L${ev.first}-L${last}`),
            "\" },\n})"
          ),
          h("div", { class: "ct-ev-pills" }, h("span", {}, h("b", {}, "Bundled"), " opens with no network"), h("span", {}, h("b", {}, "Pinned"), " full commit SHA + line range"))
        ),
        layer(
          2,
          h(
            "div",
            { class: "ct-ev-panel" },
            h("div", { class: "ct-ev-bar" }, h("span", {}, "Evidence · YAML excerpt"), h("span", { class: "ct-ev-x" }, "Close · Esc")),
            h("h3", {}, ev.title),
            h("p", { class: "ct-ev-f" }, `${ev.file} · lines ${ev.first}–${last}`),
            h(
              "pre",
              { class: "ct-ev-code" },
              ev.lines.map((text, i) => {
                const n = ev.first + i,
                  on = ev.mark.includes(n);
                return h(on ? "mark" : "span", {}, h("i", {}, String(n)), h("u", {}, on ? "▶" : ""), text);
              })
            ),
            h("p", { class: "ct-ev-link" }, `View lines ${ev.first}–${last} at commit ${sha} ↗`)
          )
        ),
        layer(
          3,
          h("div", { class: "ct-ev-esc" }, kbd("Esc"), h("span", {}, "Focus lands back on ", h("b", {}, "the agent"), ".")),
          h("p", { class: "ct-ev-big" }, "Same node, same step: the flow resumes from the frame it held."),
          h("p", { class: "ct-ev-try" }, "Every node here is live. Click one.")
        )
      );
      const board = h(
        "div",
        { class: "ct-ev", role: "group" },
        h("div", { class: "ct-demo ct-ev-flow" }, h("div", { class: "ct-demo-label" }, "Live · click a node"), h("span", { class: "ct-ev-old", "aria-hidden": "true" }, "Show evidence"), h("span", { class: "ct-ev-held", "aria-hidden": "true" }, "❚❚ held"), svg),
        stage
      );
      const el = h(
        "section",
        { class: "slide ct build ct-ev-s" },
        head("Build · evidence", ["Each node carries ", em("the lines that prove it")], "Press → to move the proof from the corner onto its claim, then open it."),
        board
      );
      const aria = [
        "Three claims on a flow: runs daily, can only read, asks for review. A single deprecated Show evidence button sits in the slide's corner and cannot say which claim it proves.",
        `The proof moves onto the agent node: aw.agent takes an evidence config that bundles ${ev.lines.length} verbatim lines of daily-doc-updater.md and links lines ${ev.first} to ${last} at commit ${sha}.`,
        `Peak: clicking the agent opens the Show evidence panel over the slide. Lines ${ev.mark.join(", ")} are highlighted, the link lands on lines ${ev.first} to ${last} at commit ${sha}, and the slide behind it holds still.`,
        "Esc closes the panel; focus returns to the agent node and the flow resumes on the same step. Every node is live: click one to open its own excerpt.",
      ];
      const st = steps(el, 3);
      const paint = () => board.setAttribute("aria-label", aria[Number(el.dataset.step)]);
      paint();
      out.push({
        id: "show-evidence",
        group: "build",
        notes:
          "What: A live flow whose nodes each carry an evidence config: a few verbatim lines of gh-aw's daily-doc-updater.md bundled in the deck and pinned to a commit. The steps move the proof from a slide-level corner button onto the agent node, open its panel, then close it with Esc. Click any node, or tab to it and press Enter, to open the real panel.\nWhy: A corner button cannot say which claim it backs; on the node, each claim carries its own proof. Readers inspect the exact lines without a network request, and the slide's clock and animations hold while the panel is open, so Esc returns to the same node and step.\nWhen: Pass evidence to the aw.agent, person or aw.box that represents the source whenever a slide makes a verifiable claim; use CracktroDeck.evidence(cfg) beside the claim only when no node represents it. The slide-level evidence field is deprecated.",
        el,
        enter(dir) {
          st.enter(CracktroDeck.reducedMotion() ? -1 : dir);
          paint();
        },
        steps: st.steps,
        onNext() {
          const moved = st.onNext();
          paint();
          return moved;
        },
        onPrev() {
          const moved = st.onPrev();
          paint();
          return moved;
        },
      });
    }


    // A changed caption mutes its old recording: this slide's captions are recorded, played, then one word changes
    {
      const ID = "how-the-voice-works";
      // this slide's Captions in slides.md; the generated caption script wins when the deck has it (as in runtime.js)
      const CAPS = [
        "Last week you recorded the voice. Today you change one caption.",
        "Does the recording still say the old words?",
        "Never. It carries a fingerprint of its words; change one and a browser voice takes over.",
        "Then voice check names the clip to rebuild.",
      ];
      const FROM = "Last week",
        TO = "Yesterday";
      // captionHash from the skill's build/slides.js, kept identical in runtime.js: FNV-1a 32-bit over the joined lines
      const fnv = lines => {
        const text = lines.join("\n");
        let x = 0x811c9dc5;
        for (let i = 0; i < text.length; i++) x = Math.imul(x ^ text.charCodeAt(i), 0x01000193) >>> 0;
        return x.toString(16).padStart(8, "0");
      };
      // captions.js loads before deck.js, so the lines are known here
      const lines = (a => (Array.isArray(a) && a.length ? a.map(String) : CAPS))(window.CracktroCaptions?.scripts?.[ID] ?? window.CracktroReading?.[ID]?.captions);
      // the edit at the peak: one word in one caption; both hashes are computed from the real lines, never typed in
      const found = lines.findIndex(l => l.includes(FROM));
      const k = Math.max(0, found);
      const [cut, del, ins] = found >= 0 ? [lines[k].indexOf(FROM), FROM, TO] : [lines[k].length, "", " (edited)"];
      const was = fnv(lines),
        now = fnv(lines.map((line, i) => (i === k ? line.slice(0, cut) + ins + line.slice(cut + del.length) : line)));
      const list = h(
        "ol",
        { class: "ct-vo-lines" },
        ...lines.map((line, i) =>
          h(
            "li",
            { class: i === k ? "ed" : "" },
            h("i", {}, i % 2 ? "B" : "A"),
            i === k ? h("span", {}, line.slice(0, cut), h("del", {}, del), h("ins", {}, ins), line.slice(cut + del.length)) : h("span", {}, line)
          )
        )
      );
      const hLive = h("b", {}),
        hRec = h("b", {}),
        gLive = h("b", {}),
        gRec = h("b", {}),
        sign = h("span", { class: "ct-vo-sign" });
      const fig = h(
        "div",
        { class: "ct-vo", role: "img" },
        h(
          "div",
          { class: "ct-vo-col" },
          h("div", { class: "ct-lbl" }, "slides.md · Captions"),
          list,
          at(1, h("div", { class: "ct-vo-hash" }, h("small", {}, "caption hash"), hLive, h("span", { class: "ct-vo-tag" }, "changed")))
        ),
        at(1, h("div", { class: "ct-vo-arr" }, h("small", {}, "voice.mjs build"), "→")),
        at(
          1,
          h(
            "div",
            { class: "ct-vo-col" },
            h("div", { class: "ct-lbl" }, "voice/index.js · recorded"),
            h("pre", { class: "ct-code ct-vo-rec" }, `"${ID}":\n  [ "`, hRec, `", `, h("i", {}, "seconds"), " ]"),
            h("div", { class: "ct-vo-file" }, h("span", {}, "▶"), `voice/${ID}.webm`, h("span", { class: "ct-vo-tag" }, "stale"), h("span", { class: "ct-vo-tag ok" }, "new")),
            h("p", { class: "ct-vo-ill" }, "Illustrative: this starter ships no recording.")
          )
        ),
        at(2, h("div", { class: "ct-vo-arr" }, h("small", {}, "press V"), "→")),
        at(
          2,
          h(
            "div",
            { class: "ct-vo-col" },
            h("div", { class: "ct-lbl" }, "V · runtime.js checks"),
            h("div", { class: "ct-vo-gate" }, h("span", {}, h("small", {}, "live"), gLive), sign, h("span", {}, h("small", {}, "table"), gRec)),
            h("div", { class: "ct-vo-out rec" }, h("b", {}, "▶ The recording plays"), h("span", {}, "only while the hashes match")),
            h("div", { class: "ct-vo-out tts" }, h("b", {}, "Browser voice reads the new words"), h("span", {}, "local voices only; A and B alternate"))
          )
        )
      );
      const term = at(
        4,
        h(
          "pre",
          { class: "ct-code ct-vo-term" },
          h("i", {}, "$ "),
          "voice.mjs check   ",
          h("i", {}, `#${ID}: captions changed since its voice was generated`),
          "\n",
          h("i", {}, "$ "),
          "voice.mjs build && voice.mjs check   ",
          h("b", {}, "voice track in sync")
        )
      );
      const el = h(
        "section",
        { class: "slide ct build ct-vo-s" },
        head("Build · voice", ["A changed caption ", em("mutes"), " its old recording"], "Press → to record this slide's own captions, play them, then change one word."),
        h("div", { class: "ct-vo-body" }, fig, term)
      );
      const aria = [
        `This slide's captions in slides.md: ${lines.length} lines, alternating hosts A and B.`,
        `voice.mjs build records them as voice/${ID}.webm and stamps voice/index.js with their caption hash, ${was}. The recording is illustrative; this starter ships none.`,
        `Press V: runtime.js hashes the live captions, ${was}, finds the same hash in the table, and the recording plays.`,
        `Peak: "${FROM}" becomes "${TO}" in one caption. The live hash is now ${now}, the table still says ${was}, so the stale recording is muted and a local browser voice reads the new words.`,
        `voice.mjs check names this slide; voice.mjs build re-records it, the table says ${now}, and the recording plays again.`,
      ];
      const st = steps(el, 4);
      const paint = () => {
        const s = Number(el.dataset.step);
        const edited = s >= 3,
          stale = s === 3;
        hLive.textContent = gLive.textContent = edited ? now : was;
        hRec.textContent = gRec.textContent = s >= 4 ? now : was;
        sign.textContent = stale ? "≠" : "=";
        fig.classList.toggle("edit", edited);
        fig.classList.toggle("stale", stale);
        fig.classList.toggle("fresh", s >= 4);
        fig.setAttribute("aria-label", aria[s]);
      };
      paint();
      out.push({
        id: "how-the-voice-works",
        group: "build",
        reading: {
          blocks: [
            {
              type: "text",
              text: `The voice is built from the captions. voice.mjs build records each slide's caption lines as voice/<id>.webm and stamps voice/index.js with [caption hash, seconds]; the hash is FNV-1a over the joined lines. Press V and runtime.js hashes the slide's live captions: a match plays the recording; a mismatch, a missing clip or no track at all hands the lines to a local browser voice. On this slide, changing "${FROM}" to "${TO}" turns the hash from ${was} to ${now}, so the old recording never speaks. voice.mjs check names the stale slide; voice.mjs build re-records it. This starter ships no recording, so V always uses a local browser voice.`,
            },
            { type: "code", text: `// voice/index.js\n"${ID}": ["${was}", seconds]\n\n$ voice.mjs check\n#${ID}: captions changed since its voice was generated\n$ voice.mjs build && voice.mjs check\nvoice track in sync` },
          ],
        },
        notes:
          "What: This slide's own captions go through the voice pipeline: voice.mjs build records them as voice/<id>.webm and stamps voice/index.js with their caption hash (FNV-1a over the lines); V hashes the live captions and plays the clip only on a match. The peak changes one word, the hash changes, and the stale clip is muted while a local browser voice reads the new words; voice.mjs check then names the slide to rebuild. Hashes on screen are computed from the real lines; the recording is illustrative, since this starter ships none.\nWhy: A recording can never speak words the slide no longer says, and nothing goes silent while you rebuild: the browser voice covers any changed, missing or unrecorded slide.\nWhen: Rebuild clips with the /cracktro voice guide in the same change as any caption edit; run voice.mjs check before you publish.",
        el,
        enter(dir) {
          st.enter(CracktroDeck.reducedMotion() ? -1 : dir);
          paint();
        },
        steps: st.steps,
        onNext() {
          const moved = st.onNext();
          paint();
          return moved;
        },
        onPrev() {
          const moved = st.onPrev();
          paint();
          return moved;
        },
      });
    }

    // Design a theme: the real Projector entry from SKINS, applied to a miniature of this slide one key per step, then to every band
    {
      const P = SKINS.projector;
      // Runtime defaults a band theme here leaves unset (runtime.js DEFAULT_THEME and the :root --ui-accent)
      const BASE = { pattern: "grid", glow: 1, drift: 1 };
      const UI = "#3fb950";
      const rgb = (c, a = 1) => `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${a})`;
      const look = over => g => ({ ...BASE, ...THEME[g], ...over });
      const night = look({}),
        proj = look({ ...P.band, ...P.dark });
      // Drawn at scale k; pattern alpha is boosted so it reads at miniature size (an illustration, not a measurement)
      const pat = (t, k) => {
        const cell = Math.max(12, t.cell) * k,
          c = rgb(t.grid, 0.2);
        if (t.pattern === "dots") return `radial-gradient(circle, ${rgb(t.grid, 0.5)} 0 ${Math.max(1.4, 2.4 * k)}px, transparent ${Math.max(1.9, 3 * k)}px) 0 0 / ${cell}px ${cell}px`;
        const deg = (t.ang * 180) / Math.PI;
        return [deg, deg + 90].map(d => `repeating-linear-gradient(${d}deg, ${c} 0 1px, transparent 1px ${cell}px)`).join(", ");
      };
      const glow = t => `radial-gradient(45% 55% at 25% 30%, ${t.pal[0]}, transparent 70%), radial-gradient(45% 55% at 78% 72%, ${t.pal[1]}, transparent 70%)`;
      const vars = (g, k) => ({
        "--th-base": rgb(THEME[g].base),
        "--th-glow": glow(night(g)),
        "--th-glow-p": String(proj(g).glow),
        "--th-drift-p": proj(g).drift ? "running" : "paused",
        "--th-ui-n": UI,
        "--th-ui-p": P.tokens?.["--ui-accent"] || UI,
        "--th-ac": THEME[g].accent[0],
        "--th-wt-p": String(P.type?.weight || 400),
      });
      const layers = (g, k) => [h("div", { class: "ct-th-glow" }), h("div", { class: "ct-th-pat n", "--th-pat": pat(night(g), k) }), h("div", { class: "ct-th-pat p", "--th-pat": pat(proj(g), k) })];
      const parts = [];
      const mark = (s, node) => (parts.push([s, node]), node);
      const tag = (s, text, pos) => mark(s, h("span", { class: "ct-th-tag", style: pos }, text));

      // The entry as code, from the same data the deck runs; each line names the step that applies it
      const id = k => (/^[a-z_$][\w$]*$/i.test(k) ? k : JSON.stringify(k));
      const fmt = v => (Array.isArray(v) ? `[${v.map(fmt).join(", ")}]` : v && typeof v === "object" ? `{ ${Object.entries(v).map(([k, x]) => `${id(k)}: ${fmt(x)}`).join(", ")} }` : JSON.stringify(v));
      const STEP = { title: 5, summary: 5, band: 1, dark: 1, light: 1, bands: 1, tokens: 2, type: 2, sound: 3 };
      const ln = (s, ...kids) => mark(s, h("span", { class: "ct-th-ln" }, ...kids));
      const lines = [
        ln(0, h("b", {}, "night"), `: { title: ${JSON.stringify(SKINS.night.title)}, summary: "…" },`),
        ln(4, h("b", {}, "projector"), ": {"),
        ...Object.entries(P).map(([k, v]) => ln(STEP[k] ?? 4, "  ", h("b", {}, id(k)), `: ${fmt(v)},`)),
        ln(4, "},"),
        ...Object.keys(SKINS)
          .filter(n => n !== "night" && n !== "projector")
          .map(n => ln(-1, `${id(n)}: { … },`)),
      ];

      const mini = h(
        "div",
        { class: "ct-th-mini", role: "img", ...vars("build", 700 / 1920) },
        ...layers("build", 700 / 1920),
        h(
          "div",
          { class: "ct-th-in" },
          h("div", { class: "ct-th-k" }, "Build · themes"),
          h("div", { class: "ct-th-t" }, "One data entry ", em("restyles"), " the whole deck"),
          h("p", { class: "ct-th-b" }, "Body text at weight ", h("span", { class: "tn" }, "400"), h("span", { class: "tp" }, String(P.type?.weight)))
        ),
        h(
          "div",
          { class: "ct-th-snd" },
          "♪ ",
          h("span", { class: "tn" }, "waves as declared · echo ×1"),
          h("span", { class: "tp" }, `∿ ${P.sound.wave} · echo ×${P.sound.echo}`)
        ),
        h("div", { class: "ct-th-nav" }, h("i", {}), h("i", {}), h("i", { class: "on" }), h("i", {}), h("i", {}), h("b", {}, "→")),
        tag(1, "dark", "top: 14px; right: 16px"),
        tag(2, "type", "top: 150px; left: 300px"),
        tag(2, "tokens", "right: 22px; bottom: 62px"),
        tag(3, "sound", "left: 22px; bottom: 66px")
      );
      const BAND_IDS = ["features", "build", "move", "show"].filter(g => THEME[g] && BANDS[g]);
      const tiles = BAND_IDS.map(g => h("div", { class: "ct-th-tile", ...vars(g, 0.25) }, ...layers(g, 0.25), h("span", {}, BANDS[g][0]), h("i", {})));
      const now = h("b", {});
      const right = h(
        "div",
        { class: "ct-th-right" },
        mini,
        h("div", { class: "ct-th-cap" }, h("span", {}, h("span", { class: "tn" }, `Other bands: still ${SKINS.night.title}`), h("span", { class: "tp" }, "Every band, same entry")), h("b", {}, "slide code changed: 0 lines")),
        h("div", { class: "ct-th-strip" }, tiles)
      );
      const el = h(
        "section",
        { class: "slide ct build" },
        head("Build · themes", ["One data entry ", em("restyles"), " the whole deck"], `Press → to apply the ${P.title} entry to this slide, one key at a time.`),
        h(
          "div",
          { class: "ct-th" },
          h(
            "div",
            { class: "ct-th-left" },
            h("div", { class: "ct-th-file" }, h("div", { class: "ct-th-tab" }, h("b", {}, "deck.js"), h("span", {}, "const SKINS")), h("pre", { class: "ct-th-code" }, lines)),
            at(
              5,
              h(
                "div",
                { class: "ct-th-try" },
                kbd("T"),
                h("span", {}, "Cycle this real deck: ", h("b", {}, Object.values(SKINS).map(s => s.title).join(" → "))),
                h("small", {}, "Showing now: ", now, ". Its toast shows the title and summary.")
              )
            )
          ),
          right
        )
      );
      const aria = [
        `A miniature of this slide in the ${SKINS.night.title} skin, which overrides nothing: build band grid, drifting glows, the default green chrome, body text at weight 400. Below it, the ${BAND_IDS.length} bands in ${SKINS.night.title}.`,
        `The dark key applies: the grid becomes ${P.dark.pattern}, the glows drop to ${P.dark.glow} and hold still.`,
        `The tokens and type keys apply: the navigation chrome turns ${P.tokens["--ui-accent"]} and body text moves to weight ${P.type.weight}.`,
        `The sound key applies: the synth plays ${P.sound.wave} waves with echo ×${P.sound.echo}.`,
        `Peak: the same entry restyles every band at once: ${BAND_IDS.map(g => BANDS[g][0]).join(", ")}. No slide code changed.`,
        `Press T to cycle the real deck through ${Object.values(SKINS).map(s => s.title).join(", ")}; its toast shows each skin's title and summary.`,
      ];
      const st = steps(el, 5);
      let shown = "";
      const live = () => {
        const skin = window.CracktroDeck.deck?.()?.skin?.();
        if (skin == null || skin === shown) return;
        shown = skin;
        now.textContent = SKINS[skin]?.title || skin || "default";
      };
      const paint = () => {
        const s = Number(el.dataset.step);
        parts.forEach(([n, p]) => {
          const key = n >= 1 && n <= 4;
          p.classList.toggle("hl", n === s || (s === 4 && key));
          p.classList.toggle("done", n === s || (key && s >= n));
        });
        mini.classList.toggle("bg", s >= 1);
        mini.classList.toggle("ui", s >= 2);
        mini.classList.toggle("snd", s >= 3);
        tiles.forEach(t => (t.classList.toggle("bg", s >= 4), t.classList.toggle("ui", s >= 4)));
        right.classList.toggle("all", s >= 4);
        mini.setAttribute("aria-label", aria[s]);
      };
      paint();
      out.push({
        id: "design-a-theme",
        group: "build",
        reading: {
          blocks: [
            {
              type: "text",
              text: `A skin is one data entry in SKINS. Applied to this slide one key at a time, the ${P.title} entry's dark key turns the grid into ${P.dark.pattern} and halves and stills the glows; tokens recolour the chrome (--ui-accent ${P.tokens["--ui-accent"]}); type sets body weight ${P.type.weight}; sound switches the synth to ${P.sound.wave} waves with echo ×${P.sound.echo}. The same entry restyles every band at once without changing any slide code. T cycles ${Object.values(SKINS).map(s => s.title).join(", ")}; its toast shows the skin's title and summary.`,
            },
            { type: "code", text: `projector: {\n${Object.entries(P).map(([k, v]) => `  ${id(k)}: ${fmt(v)},`).join("\n")}\n},` },
          ],
        },
        notes:
          "What: The real Projector entry from SKINS, applied to a miniature of this slide one key at a time: dark changes the background, tokens and type the chrome and text, sound the synth. At the peak the same entry flips every band while no slide code changes; the last step invites T, which cycles the real deck.\nWhy: Rooms differ, from bright projectors to calm kiosks, and data-only skins restyle the whole deck without touching slide code or the runtime.\nWhen: Ask the /cracktro skill (its theme guide) for a new skin with a one-line brief; it checks text contrast of 7:1, muted 4:1, on every band.",
        el,
        enter(dir) {
          st.enter(CracktroDeck.reducedMotion() ? -1 : dir);
          shown = "";
          paint();
          live();
        },
        tick: live,
        steps: st.steps,
        onNext() {
          const moved = st.onNext();
          paint();
          return moved;
        },
        onPrev() {
          const moved = st.onPrev();
          paint();
          return moved;
        },
      });
    }

    // Sound is data: the three named sounds drawn on a log-pitch score beside their real SOUNDS entries, then the runtime's share in grey
    {
      const state = h("b", {});
      const X = t => 120 + t * 433.33;
      const Y = f => 440 - 100 * Math.log2(f / 160);
      const HZ = m => 440 * 2 ** ((m - 69) / 12);
      const NOTE = m => ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"][m % 12] + (Math.floor(m / 12) - 1);
      const r = n => Math.round(n * 10) / 10;
      const fmt = v => (Array.isArray(v) ? `[${v.map(fmt).join(", ")}]` : typeof v === "string" ? `"${v}"` : String(v));
      const lines = name => {
        const toks = Object.entries(SOUNDS[name][0]).map(([k, v]) => `${k}: ${fmt(v)}`);
        const out = [];
        let line = `${name}: [{ `;
        let n = 0;
        toks.forEach((t, i) => {
          const piece = t + (i < toks.length - 1 ? "," : " }],");
          if (n && (line + piece).length > 48) (out.push(line.trimEnd()), (line = "    "), (n = 0));
          line += piece + " ";
          n++;
        });
        return [...out, line.trimEnd()];
      };
      const code = (name, y0) =>
        lines(name)
          .map((l, i) => `<text class="code" x="975" y="${y0 + i * 30}">${i ? l : `<tspan class="k">${name}</tspan>${l.slice(name.length)}`}</text>`)
          .join("");
      const hl = (y0, n) => `<rect class="hl" x="963" y="${y0 - 24}" width="672" height="${n * 30 + 6}" rx="6"/>`;
      const chime = SOUNDS.chime[0];
      const chord = SOUNDS.chord[0];
      const sweep = SOUNDS.sweep[0];
      const cY = Y(HZ(chime.note));
      const cEnd = X(chime.dur ?? 1.6);
      const pd = chord.dur ?? 2;
      const sw = (dt, cls) => `<path class="${cls}" d="M${X(dt)} ${Y(sweep.hz)} L${X(dt + sweep.dur)} ${Y(sweep.to)}"/>`;
      const filter = Array.from({ length: 33 }, (_, i) => {
        const t = (pd * i) / 32;
        const f = t < pd / 2 ? 300 + (1500 * t) / (pd / 2) : 1800 - (1400 * (t - pd / 2)) / (pd / 2);
        return `${i ? "L" : "M"}${r(X(t))} ${r(Y(f))}`;
      }).join(" ");
      const ECHO = [0.27, 0.54, 0.81];
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 1640 500");
      svg.setAttribute("role", "img");
      svg.innerHTML = `
        ${[250, 500, 1000, 2000].map(f => `<path class="grid" d="M120 ${r(Y(f))} H900"/><text class="tk" x="108" y="${r(Y(f)) + 7}" text-anchor="end">${f < 1000 ? f : f / 1000 + "k"}</text>`).join("")}
        <text class="tk" x="108" y="26" text-anchor="end">Hz</text>
        <path class="ax" d="M120 40 V440 H900"/>
        ${[0, 0.5, 1, 1.5].map(t => `<text class="tk" x="${X(t)}" y="468" text-anchor="middle">${t ? t.toFixed(1) : 0}</text>`).join("")}
        <text class="tk" x="900" y="496" text-anchor="end">seconds after the call</text>
        <text class="hint" x="510" y="250" text-anchor="middle">→ adds one entry and plays it</text>
        <text class="code" x="950" y="128">sounds: {</text>
        <text class="code" x="950" y="404">},</text>
        <g class="you s1" data-at="1">
          <path class="mk" d="M120 ${cY - 9} Q${X(0.3)} ${cY - 3} ${cEnd} ${cY} Q${X(0.3)} ${cY + 3} 120 ${cY + 9} Z"/>
          <text class="lbl" x="150" y="${cY - 18}">${NOTE(chime.note)} · ${Math.round(HZ(chime.note))} Hz</text>
          <path class="lead" d="M${cEnd + 8} ${cY} L962 ${cY}"/>
          ${hl(cY + 7, 1)}${code("chime", cY + 7)}
        </g>
        <g class="you s3" data-at="3">
          ${sw(0, "ln")}
          <text class="lbl" x="${X(0.02)}" y="424">${sweep.hz} Hz · pan ${sweep.pan} →</text>
          <text class="lbl" x="${X(sweep.dur) + 12}" y="${Y(sweep.to) + 6}">${sweep.to} Hz</text>
          <path class="lead" d="M${X(sweep.dur) + 84} ${Y(sweep.to) + 2} L962 222"/>
          ${hl(226, 3)}${code("sweep", 226)}
        </g>
        <g class="you s2" data-at="2">
          ${[].concat(chord.note).map(m => `<path class="mk" d="M120 ${r(Y(HZ(m)))} L${X(pd * 0.4)} ${r(Y(HZ(m))) - 6} L${X(pd)} ${r(Y(HZ(m)))} L${X(pd * 0.4)} ${r(Y(HZ(m))) + 6} Z"/><text class="lbl sm" x="${X(pd) + 8}" y="${r(Y(HZ(m))) + 7}">${NOTE(m)}</text>`).join("")}
          <path class="lead" d="M${X(pd) + 58} 350 L962 334"/>
          ${hl(340, 2)}${code("chord", 340)}
        </g>
        <g class="rt-g" data-at="4">
          <path class="rt" d="M132 ${cY - 14} V52"/><path class="rt-a" d="M123 64 L132 48 L141 64"/>
          <text class="rt-t" x="150" y="66">+3 overtones, up to ${r((HZ(chime.note) * 8.93) / 1000)} kHz</text>
          <path class="rt" d="${filter}"/>
          <text class="rt-t" x="${X(pd / 2) + 30}" y="74">pad filter 300 → 1.8k → 400 Hz</text>
          ${ECHO.map((dt, i) => sw(dt, `rt e${i}`)).join("")}
          <text class="rt-t" x="${X(ECHO[2]) + 6}" y="422">echo every 0.27 s</text>
        </g>
        <g data-at="1"><rect class="sw-you" x="950" y="436" width="30" height="8" rx="4"/><text class="lg" x="994" y="448">the entries you wrote</text></g>
        <g data-at="4"><path class="rt" d="M950 476 H980"/><text class="lg rt-lg" x="994" y="484">the runtime adds the rest, and mute (M)</text></g>
      `;
      const aria = [
        "An empty score: pitch on a log scale from 160 Hz to 2.5 kHz against seconds after a sound is called. The declaration's sounds object is empty.",
        `chime: one bell event, note ${chime.note} (${NOTE(chime.note)}, ${Math.round(HZ(chime.note))} Hz), ringing out over ${chime.dur ?? 1.6} seconds.`,
        `chord: one pad event, notes ${[].concat(chord.note).join(", ")} (${[].concat(chord.note).map(NOTE).join(", ")}), swelling to its peak at ${Math.round(pd * 40) / 100} seconds and fading by ${pd}.`,
        `sweep: one osc event sliding from ${sweep.hz} to ${sweep.to} Hz in ${sweep.dur} seconds, panned ${sweep.pan} to the right.`,
        `Peak: in grey, what the runtime adds to those three entries: three bell overtones up to ${r((HZ(chime.note) * 8.93) / 1000)} kHz, the pad's filter sweep from 300 to 1800 to 400 Hz, and an echo every 0.27 seconds. Mute (M) and the 15-second cue window are the runtime's too.`,
      ];
      const el = h(
        "section",
        { class: "slide ct build" },
        head("Build · sound", ["Sounds are ", em("notes"), ", not audio code"], "Each → adds one entry to the synth's sounds and plays it. Press M for sound."),
        h(
          "div",
          { class: "ct-sd" },
          h("div", { class: "ct-sd-tab" }, h("span", {}, h("b", {}, "deck.js"), " · CracktroDeck.synth({ sounds })"), h("span", { class: "ct-sd-mute" }, "♪ ", state)),
          svg
        )
      );
      const st = steps(el, 4);
      const PLAY = [[], ["chime"], ["chord"], ["sweep"], ["chime", "chord", "sweep"]];
      const paint = () => {
        const s = Number(el.dataset.step);
        svg.setAttribute("class", `ct-sd-svg c${s}`);
        svg.setAttribute("aria-label", s ? aria.slice(1, Math.min(s, 3) + 1).join(" ") + (s === 4 ? ` ${aria[4]}` : "") : aria[0]);
      };
      const mute = () => {
        const s = sound.muted ? "muted, press M" : "on";
        if (state.textContent !== s) state.textContent = s;
      };
      paint();
      out.push({
        id: "sound-is-data",
        group: "build",
        reading: {
          blocks: [
            {
              type: "text",
              text: `A named sound is a list of voice events in the synth's sounds object, not audio code. chime is one bell at note ${chime.note} (${NOTE(chime.note)}, ${Math.round(HZ(chime.note))} Hz); chord is one pad on notes ${[].concat(chord.note).join(", ")} that swells and fades over ${pd} seconds; sweep is one oscillator sliding from ${sweep.hz} to ${sweep.to} Hz in ${sweep.dur} seconds, panned right. A slide plays one with sound.chime(). The runtime supplies the rest: the bell's overtones (up to ${r((HZ(chime.note) * 8.93) / 1000)} kHz), the pad's filter sweep (300 to 1800 to 400 Hz), an echo every 0.27 seconds, mute on M, and a 15-second window after each slide change or step in which named sounds may play.`,
            },
            { type: "code", text: `CracktroDeck.synth({\n  muted: true,\n  sounds: {\n${["chime", "chord", "sweep"].map(n => lines(n).map(l => `    ${l}`).join("\n")).join("\n")}\n  },\n});` },
          ],
        },
        notes:
          "What: Sound as a declaration for CracktroDeck.synth: band music and named in-slide sounds are lists of voice events. Each step adds one real entry from this deck's sounds (chime, chord, sweep), draws it on a pitch-over-time score and plays it; the peak greys in what the runtime adds: bell overtones, the pad's filter sweep, echo.\nWhy: Data is easy to prompt, review and restyle; the runtime owns the audio graph, mute, skin styling and the in-slide sound window.\nWhen: Add a named sound for a moment that deserves one; set a slide's techno level (0 to 1) for the built-in techno bed, which rolls across slides until one without it; drop to a function of the voice kit only for loops or sequencers.",
        el,
        enter(dir) {
          st.enter(CracktroDeck.reducedMotion() ? -1 : dir);
          paint();
          mute();
        },
        tick: mute,
        steps: st.steps,
        onNext() {
          if (!st.onNext()) return false;
          paint();
          sound.touch();
          PLAY[Number(el.dataset.step)].forEach(n => sound[n]?.());
          return true;
        },
        onPrev() {
          const moved = st.onPrev();
          paint();
          return moved;
        },
      });
    }

    // Preview and publish: one layout file wires the same static files through scaffold, preview and publish
    {
      // data-k lists the steps at which a layout key lights: the stage that reads it, and the loop back (4).
      const key = (k, value, on) => h("div", { class: "ct-pp-key", "data-k": on }, h("b", {}, `${k}:`), " ", value);
      const bar = (url, tag) => h("div", { class: "ct-pp-bar" }, h("span", {}, url), h("em", {}, tag));
      const stage = (n, cls, label, title, ...body) => at(n, h("div", { class: `ct-card ct-pp-st${cls}` }, h("div", { class: "ct-lbl" }, label), h("h3", {}, title), ...body));
      const el = h(
        "section",
        { class: "slide ct build" },
        head("Build · ship", ["One ", em("layout file"), " ships the deck"], "Static files, no build step: every stage reads its paths from this one file."),
        h(
          "div",
          { class: "ct-pp" },
          h(
            "div",
            { class: "ct-pp-file" },
            h("div", { class: "ct-pp-name" }, h("code", {}, ".github/cracktro.md"), h("span", {}, "written once by setup.md · example paths")),
            h("div", { class: "ct-pp-keys" }, key("deck", "docs/public/cracktro", "1 4"), key("slides", "docs/public/cracktro/slides.md", "1 4")),
            h("div", { class: "ct-pp-keys" }, key("serve", "docs/public", "2")),
            h("div", { class: "ct-pp-keys" }, key("url", "https://OWNER.github.io/REPO/cracktro/", "3"))
          ),
          h(
            "div",
            { class: "ct-pp-run" },
            stage(
              1,
              "",
              "1 · Scaffold",
              "Engine in, talk kept",
              h("pre", { class: "ct-pp-cmd" }, "node scaffold.mjs"),
              h("p", {}, h("b", {}, "↻ "), "runtime.js · fonts/"),
              h("p", {}, h("b", {}, "✓ "), "index.html · deck.js · slides.md")
            ),
            stage(
              2,
              "",
              "2 · Preview",
              "Serve the folder",
              bar("127.0.0.1:4329/cracktro/", "no build"),
              h("pre", { class: "ct-pp-cmd" }, "python3 -m http.server 4329\n  --directory ", h("b", {}, "docs/public"))
            ),
            stage(
              3,
              " peak",
              "3 · Publish",
              "Same files, live",
              bar("OWNER.github.io/REPO/cracktro/", "live"),
              h("p", {}, "The layout's ", h("b", {}, "Before publishing"), " steps"),
              h("p", {}, "Canonical + Open Graph → ", h("b", {}, "url")),
              h("p", {}, "PR: a 16:9 capture per changed slide")
            )
          ),
          at(4, h("div", { class: "ct-pp-loop" }, h("span", {}, h("b", {}, "Engine update?"), " Rerun the scaffold: runtime.js refreshes, your talk stays.")))
        )
      );
      const st = steps(el, 4);
      out.push({
        id: "preview-and-publish",
        group: "build",
        notes:
          "What: One layout file, .github/cracktro.md, wired into each stage of shipping: deck and slides tell the scaffold where to write, serve is the local preview root, url is the published address. The paths are example values.\nWhy: Every repository hosts docs differently, so the skill records the layout once instead of guessing; the deck is static files, so the preview needs no build, and the scaffold refreshes the engine without overwriting your talk.\nWhen: Rerun the scaffold to update the engine; follow the layout's Before publishing steps for each change, with a 16:9 capture of each changed slide in the pull request.",
        el,
        enter: st.enter,
        steps: st.steps,
        onNext: st.onNext,
        onPrev: st.onPrev,
      });
    }

    // Your talk replaces this tutorial; the engine stays: the live deck's band rows collapse into one blank slide,
    // the prompt types in and titles it, and the engine side shows what a scaffold rerun refreshes (CSS in .ct-miy-*).
    {
      resetIndex();
      const ID = "make-it-yours";
      const PROMPT = ["Use the cracktro skill to replace the tutorial with a talk about ", "<your topic>", "."];
      const field = h("div", { class: "ct-miy-field", "aria-hidden": "true" });
      const count = h("b", {}, "");
      const blank = h("div", { class: "ct-miy-blank", "aria-hidden": "true" }, h("span", {}, "Slide 1"), h("strong", {}, PROMPT[1]));
      const talk = h(
        "div",
        { class: "ct-miy-talk", role: "img" },
        h("div", { class: "ct-miy-lbl" }, h("span", { class: "was" }, "This tutorial · ", count), h("span", { class: "now" }, "Your talk · deck.js slides + slides.md")),
        field,
        blank,
        at(1, h("p", { class: "ct-miy-note" }, "Delete each slide with its slides.md section; keep one as a reference if you like."))
      );
      const keep = (name, text) => h("div", { class: "ct-miy-keep" }, h("code", {}, name), h("span", {}, text));
      const stays = h(
        "div",
        { class: "ct-miy-stays" },
        h("div", { class: "ct-miy-lbl" }, "Stays"),
        keep("runtime.js", "keys, map, kiosk, voice"),
        keep("SKINS · THEME", "in deck.js, beside the slides"),
        keep("cracktro skill", "writes your next slide"),
        at(3, h("p", { class: "ct-miy-note" }, h("b", {}, "↻ Rerun the scaffold:"), " runtime.js refreshes; deck.js and slides.md are never overwritten."))
      );
      const prompt = at(2, h("pre", { class: "ct-code ct-miy-prompt" }, h("span", { class: "ct-miy-type", "--n": PROMPT.join("").length }, PROMPT[0], h("b", {}, PROMPT[1]), PROMPT[2])));
      const el = h(
        "section",
        { class: "slide ct ct-title home ct-miy" },
        h("div", { class: "kicker" }, "Your turn"),
        h("h1", {}, letters("Your talk replaces this tutorial;", "l-grad"), h("br"), letters("the engine stays", "l-grad")),
        h("div", { class: "ct-miy-board" }, talk, stays),
        prompt
      );
      let n = 0;
      const aria = () =>
        [
          `A miniature of this tutorial: ${n} slides, one row per band, one tile per slide; this closing slide is outlined. Beside it, what stays: runtime.js, the SKINS and THEME data in deck.js, and the cracktro skill.`,
          "The tutorial's tiles collapse into one blank slide while runtime.js, SKINS, THEME and the skill stay. Delete each slide with its slides.md section; keep one as a reference if you like.",
          "Peak: the prompt types in, Use the cracktro skill to replace the tutorial with a talk about your topic, and the blank slide takes your topic as its title.",
          "Release: rerunning the scaffold refreshes runtime.js and never overwrites deck.js or slides.md, so your talk stays while the engine updates.",
        ][Number(el.dataset.step)];
      // Built on first entry from the running deck, so the rows follow whatever bands and slides this deck has.
      const build = () => {
        const deck = window.CracktroDeck.deck?.();
        if (!deck || field.childElementCount) return;
        const list = deck.list();
        const rows = [];
        for (const s of list) (rows.at(-1)?.group === s.group ? rows.at(-1).items : (rows.push({ group: s.group, items: [] }), rows.at(-1).items)).push(s);
        const cols = Math.max(...rows.map(r => r.items.length));
        const L = 250,
          W = 1000 - 56 - L,
          H = 300;
        const tw = Math.min(54, Math.floor(W / cols) - 8),
          rh = Math.min(50, Math.floor(H / rows.length));
        const th = Math.min(Math.round(tw * 0.5625), rh - 12);
        let k = 0;
        rows.forEach((r, y) => {
          field.append(h("span", { class: "ct-miy-row", style: { top: `${y * rh + rh / 2}px` } }, BANDS[r.group]?.[0] ?? r.group[0].toUpperCase() + r.group.slice(1)));
          r.items.forEach((s, x) => {
            const cx = L + x * (tw + 8) + tw / 2,
              cy = y * rh + rh / 2;
            field.append(h("i", { class: `ct-miy-t${s.header ? " hd" : ""}${s.id === ID ? " me" : ""}`, style: { left: `${cx - tw / 2}px`, top: `${cy - th / 2}px`, width: `${tw}px`, height: `${th}px`, "--dx": `${(W + L) / 2 - cx}px`, "--dy": `${H / 2 - cy}px`, "--k": k++ } }));
          });
        });
        n = list.length;
        count.textContent = `${n} slides in deck.js + slides.md`;
      };
      const st = steps(el, 3);
      const paint = () => talk.setAttribute("aria-label", aria());
      paint();
      out.push({
        id: "make-it-yours",
        group: "finale",
        notes:
          "What: The hand-off. A miniature of this tutorial, read live from the deck, collapses into one blank slide while runtime.js, the skins and themes, and the skill stay; the prompt then types in and titles that slide.\nWhy: The tutorial is scaffolding: the engine, skins and skill stay, and only the content is yours to write. The scaffold writes deck.js and slides.md only when they are missing, so rerunning it updates the engine without touching your talk.\nWhen: Keep a slide or two as a reference, delete the rest together with their slide list sections, and ask the skill for your first real slide with the prompt on screen.",
        el,
        enter(dir) {
          build();
          el.classList.toggle("snap", true);
          st.enter(dir);
          paint();
        },
        tick: build,
        steps: st.steps,
        onNext() {
          el.classList.toggle("snap", false);
          const moved = st.onNext();
          paint();
          return moved;
        },
        onPrev() {
          el.classList.toggle("snap", false);
          const moved = st.onPrev();
          paint();
          return moved;
        },
      });
    }
    return out;
  };

  // ---------- sound: the runtime synth (M to mute; starts muted) ----------
  // Declarative: band music (THEME[*].music) and named in-slide sounds are lists of voice events; the runtime owns
  // the audio graph, mute, skin styling and the in-slide sound window. Fields: runtime.d.ts SynthDef and SynthEvent.
  const arp = (note, vol = 0.06) => [{ voice: "bell", note, every: 0.09, vol }];
  // Named in-slide sounds; the sound-is-data slide draws and lists these entries.
  const SOUNDS = {
    chime: [{ voice: "bell", note: 84, vol: 0.09 }],
    chord: [{ voice: "pad", note: [59, 62, 66], dur: 1.6, vol: 0.05 }],
    sweep: [{ voice: "osc", type: "triangle", hz: 220, to: 880, dur: 0.5, vol: 0.06, pan: 0.6 }],
  };
  const sound = window.CracktroDeck.synth({
    muted: true,
    music: {
      intro: [...arp([60, 64, 67, 72]), { voice: "pad", note: [48, 55, 64], dur: 2.4, vol: 0.03 }],
      features: [...arp([60, 67, 72, 76], 0.045), { voice: "pad", note: [48, 55, 60, 67], dur: 2.2, vol: 0.025 }],
      move: arp([62, 65, 69, 74]),
      show: arp([57, 60, 64, 69]),
      build: arp([59, 62, 66, 71]),
      finale: [...arp([60, 64, 67, 76], 0.07), { voice: "pad", note: [48, 55, 64, 72], dur: 3, vol: 0.035 }],
    },
    sounds: SOUNDS,
  });

  // ---------- band themes ----------
  // Fields: runtime.d.ts Theme (base, pal, grid, ang, cell, accent, music, prog, pattern, glow, drift).
  // Keep body text #e6edf3 at 7:1 and muted #8b949e at 4:1 against every pal colour.
  const RADIANS_PER_DEGREE = Math.PI / 180;
  const THEME = {
    intro: {
      base: [9, 14, 12],
      pal: ["#0a3d1f", "#0a2e1a", "#06331a", "#0b3a24"],
      grid: [140, 242, 166, 0.03, 0.075],
      ang: 15 * RADIANS_PER_DEGREE,
      cell: 40,
      accent: ["#5fed83", "#0fbf3e", "#bfffd1", "#08872b"],
      music: "intro",
      prog: [0],
    },
    features: {
      base: [9, 14, 12],
      pal: ["#0a3d1f", "#0a2e1a", "#06331a", "#0b3a24"],
      grid: [140, 242, 166, 0.03, 0.075],
      ang: 15 * RADIANS_PER_DEGREE,
      cell: 36,
      accent: ["#5fed83", "#0fbf3e", "#bfffd1", "#08872b"],
      music: "features",
      prog: [0, 2, 4, 7],
    },
    move: { base: [9, 13, 24], pal: ["#0c2d6b", "#0a2350", "#102a5c", "#0b1f45"], grid: [121, 192, 255, 0.03, 0.08], ang: 0, cell: 32, accent: ["#79c0ff", "#4493f8", "#cae8ff", "#0d419d"], music: "move", prog: [0, 2, 5, 7] },
    show: {
      base: [17, 14, 8],
      pal: ["#3d2a00", "#33240a", "#2e2006", "#40300a"],
      grid: [227, 179, 65, 0.03, 0.075],
      ang: -30 * RADIANS_PER_DEGREE,
      cell: 44,
      accent: ["#e3b341", "#d29922", "#f8e3a1", "#7d4e00"],
      music: "show",
      prog: [0, 3],
    },
    build: {
      base: [15, 11, 24],
      pal: ["#3c1e70", "#2e1660", "#251049", "#341a66"],
      grid: [210, 168, 255, 0.03, 0.08],
      ang: 30 * RADIANS_PER_DEGREE,
      cell: 28,
      accent: ["#d2a8ff", "#ab7df8", "#ecdcff", "#5a32a3"],
      music: "build",
      prog: [0, 2, 4, 5, 7],
    },
    finale: {
      base: [9, 14, 12],
      pal: ["#0a3d1f", "#0a2e1a", "#06331a", "#0b3a24"],
      grid: [140, 242, 166, 0.03, 0.075],
      ang: -15 * RADIANS_PER_DEGREE,
      cell: 40,
      accent: ["#5fed83", "#0fbf3e", "#bfffd1", "#08872b"],
      music: "finale",
      prog: [0],
    },
  };

  // ---------- bands ----------
  // group -> [header title, subtitle, pinned header id]; groups without an entry (intro, finale) get no header slide.
  const BANDS = {
    features: ["Features", "Animated worlds, moving diagrams and interactive stories", "features"],
    build: ["Build with the skill", "Prompts, slides, voices, themes, sound and publishing", "build-with-the-skill"],
    move: ["Navigate", "Bands, steps, columns, search and the map", "navigate"],
    show: ["Present", "Kiosk, captions, voice and pointing tools", "present"],
  };
  // name -> { title, summary, bands?, slides? }; open with #<id>&tour=<name>
  const TOURS = {
    quick: { title: "Five-minute tour", summary: "Keys, kiosk and the skill in five stops", slides: ["title", "bands-lines-and-columns", "kiosk-captions-and-voice", "prompt-the-skill", "make-it-yours"] },
  };

  // ---------- start ----------
  const TYPE = {
    sans: '"Mona Sans", -apple-system, "Segoe UI", sans-serif',
    mono: '"Monaspace Neon", ui-monospace, Menlo, monospace',
    width: 100,
    faces: [
      { family: "Mona Sans", src: 'url("fonts/MonaSansVF.woff2") format("woff2")', weight: "200 900", stretch: "100% 125%", display: "block" },
      { family: "Monaspace Neon", src: 'url("fonts/MonaspaceNeonVF.woff") format("woff")', weight: "200 800", display: "block" },
    ],
  };
  // Data-only looks: T / Shift+T cycle them, ?skin=<name> picks one. Design new ones with the /cracktro skill (theme.md).
  const SKINS = {
    night: { title: "Night", summary: "deep canvas, drifting glows and a grid" },
    projector: {
      title: "Projector",
      summary: "quiet dots and still glows for washed-out rooms",
      dark: { pattern: "dots", glow: 0.5, drift: 0, cell: 36 },
      tokens: { "--ui-accent": "#79c0ff" },
      type: { weight: 500 },
      sound: { wave: "sine", echo: 0.4 },
    },
    retro: {
      title: "Retro",
      summary: "scanlines, monospace titles and a square-wave chiptune",
      dark: { pattern: "lines", ang: 0, cell: 16, glow: 0.8 },
      type: { display: "var(--mono)" },
      sound: { wave: "square", volume: 0.6, echo: 1.3 },
    },
  };
  window.CracktroDeck.create({
    width: W,
    height: H,
    css,
    slides,
    themes: THEME,
    bands: BANDS,
    tours: TOURS,
    last: "finale",
    sound,
    type: TYPE,
    skins: SKINS,
    // The scaffold seeds captions.js; a docs build refreshes it. Recorded voice is optional (voice/index.js).
    // Load both integrations before deck.js.
    captions: window.CracktroCaptions,
    voice: window.CracktroVoice,
  });
})();
