// アクセス解析(Google アナリティクス 4)。測定IDが空のときは、何も読み込まず、何も送らない。
// 送るのは、ページの場所、作品名、リンク先のサービス名だけ。入力した文字、会話、お財布、持ち物は送らない。
(() => {
  const ID = "G-ES9F9VNDNH", HOST = "luckyislandstudio.github.io", OFF = "lis.analytics.off", me = document.currentScript;
  const get = (s, k) => { try { return window[s].getItem(k); } catch { return null; } }, q = new URLSearchParams(location.search), embed = parent !== self;
  let up = null; try { if (embed && typeof parent.lisTrack === "function") up = parent.lisTrack; } catch {}
  if (q.get("ga") === "test") try { sessionStorage.setItem("lis.ga.test", "1"); } catch {}
  const test = location.hostname !== HOST && get("sessionStorage", "lis.ga.test") === "1";   // 公開前の確認用。?ga=test を付けて開いたときだけ
  const on = /^G-[A-Z0-9]+$/.test(ID) && (location.hostname === HOST || test) && get("localStorage", OFF) !== "1";
  window.lisAnalytics = { set(v) { try { v ? localStorage.removeItem(OFF) : localStorage.setItem(OFF, "1"); return true; } catch { return false; } }, get enabled() { return get("localStorage", OFF) !== "1"; } };
  let track = () => {};
  if (up) track = up;                       // 結彩町の中で開いたゲームは、町のページから1回だけ送る
  else if (on) {
    // 今のGoogleのタグは、ページ側の細かい設定(config)を使わない。そのため、住所から utm_ 以外の文字を取り除いてから読み込む
    const keep = new URLSearchParams([...q].filter(([k]) => /^utm_[a-z_]+$/.test(k))).toString(); if (location.search !== (keep ? "?" + keep : "")) try { history.replaceState(history.state, "", location.pathname + (keep ? "?" + keep : "") + location.hash); } catch {}
    const L = window.dataLayer = window.dataLayer || [], gtag = function () { L.push(arguments); }, deny = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" }; let loaded = false;
    const load = () => {
      if (loaded) return; loaded = true; gtag("consent", "default", { ...deny, analytics_storage: "granted" });
      gtag("consent", "default", { ...deny, analytics_storage: "denied", region: "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH".split(" ") });
      gtag("js", new Date()); gtag("config", ID); const s = document.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID; document.head.append(s);
    };
    if (!embed) load();                     // ほかのサイトに埋め込まれているときは、町を使い始めるまで読み込まない(閲覧の二重計測を防ぐ)
    track = (name, content) => { load(); gtag("event", name, { ...(content ? { content_name: String(content).slice(0, 100) } : {}), ...(test ? { debug_mode: true } : {}) }); };
  }
  window.lisTrack = track; if (!up && !on) return;

  // ゲームとアプリ: そのページが開いたときに1回
  if (me && me.dataset.game) track("game_start", me.dataset.game); if (me && me.dataset.app) track("app_start", me.dataset.app); if (up) return;

  // 外へのリンク。リンク先のサービス名だけを送る
  const OUT = [[/(^|\.)stores\.jp$/, "store_click", "STORES"], [/(^|\.)suzuri\.jp$/, "shop_click", "SUZURI"], [/(^|\.)line\.me$/, "shop_click", "LINEスタンプ"], [/(^|\.)instagram\.com$/, "sns_click", "Instagram"], [/(^|\.)youtube\.com$/, "sns_click", "YouTube"], [/(^|\.)note\.com$/, "sns_click", "note"], [/^lin\.ee$/, "sns_click", "公式LINE"]];
  const out = e => { if (e.type === "auxclick" && e.button !== 1) return; const a = e.target.closest && e.target.closest("a[href]"); if (!a) return; if (a.protocol === "mailto:") return track("contact_click", "メール"); const r = OUT.find(r => r[0].test(a.hostname)); if (r) track(r[1], r[2]); };
  document.addEventListener("click", out, true); document.addEventListener("auxclick", out, true);

  // 結彩町に入った回数: 公式ホームの表示から、町の画面へ切り替わったとき
  const town = document.getElementById("townShell"); if (town) { let was = !town.hidden; new MutationObserver(() => { const now = !town.hidden; if (now && !was) track("town_enter"); was = now; }).observe(town, { attributes: true, attributeFilter: ["hidden"] }); }
  // 音楽: 曲が鳴り始めたとき。一時停止からの再開は数えない
  const au = document.getElementById("stationAudio"), name = document.getElementById("dockTrack"); if (au) { let fresh = true; for (const t of ["emptied", "ended"]) au.addEventListener(t, () => { fresh = true; }); au.addEventListener("playing", () => { if (fresh) { fresh = false; track("music_play", name && name.textContent); } }); }
})();
