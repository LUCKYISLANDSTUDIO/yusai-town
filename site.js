// 公式HPの共通部品。site-data.js の内容を画面に出し、受付中のものだけフォームを開く。
// 入力した内容は、保存も自動送信もしない。文面を組み立てて、利用者のメールやLINEへ渡すだけ。
(() => {
  const $ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, attr = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(attr)) if (v === true) e.setAttribute(k, ""); else if (v !== false && v != null) e.setAttribute(k, v); e.append(...kids.filter(k => k != null)); return e; };

  // メニュー(スマートフォン)
  const btn = document.getElementById("menuBtn"), nav = document.getElementById("menu");
  if (btn && nav) {
    const set = v => { nav.classList.toggle("open", v); btn.setAttribute("aria-expanded", v); };
    btn.addEventListener("click", () => set(!nav.classList.contains("open")));
    nav.addEventListener("click", e => { if (e.target.closest("a")) set(false); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) { set(false); btn.focus(); } });
  }
  // Googleサイトなどに埋め込まれたとき: 見出しを隠し、別の画面で開く案内を出す
  let framed = true; try { framed = self !== top; } catch {}
  if (framed && document.body.dataset.page) {
    document.documentElement.classList.add("embed");
    document.body.prepend(el("p", { class: "embedbar" }, el("a", { href: location.pathname, target: "_blank", rel: "noopener" }, "公式ホームページで開く ↗")));
    for (const a of $("a[href]")) if (!a.getAttribute("href").startsWith("#") && a.protocol !== "mailto:") { a.target = "_blank"; a.rel = "noopener"; }
  }

  const D = window.LIS_DATA; if (!D) return;       // 設定ファイルに書き間違いがあるときは、HTMLに書いてある「準備中」のまま
  const local = ["127.0.0.1", "localhost", "[::1]", ""].includes(location.hostname);          // このPCの中での確認
  const trial = local && new URLSearchParams(location.search).get("preview") === "open";       // 受付後の見え方の確認。公開中のHPでは働かない
  const OPEN = ["受付中", "相談受付中", "募集中", "参加希望受付中", "参加希望者募集中"], ALL = [...OPEN, "準備中", "受付停止中"];
  const list = v => Array.isArray(v) ? v.filter(Boolean) : [], has = t => !!(t && (String(t.内容 || "").trim() || list(t.項目).length)), done = t => has(t) && t.確認済み === true;
  const terms = D.撮影の条件 || {}, NEED = ["料金と税区分", "消費税の案内", "契約条件と事業者情報", "交通費と追加料金", "キャンセル規定", "納品", "個人情報と肖像権"];
  const com = D.コミュニティ || {}, dig = D.デジタル相談室 || {}, fixed = g => list(g.日程).some(x => x.日時 && x.会場);
  const rule = D.地域活動共通規約, joinLacks = g => [...(done(g.参加条件) ? [] : ["参加条件"]), ...(done(rule) ? [] : ["地域活動共通規約"])];
  const lacks = { 撮影: NEED.filter(k => !done(terms[k])), コミュニティ: joinLacks(com), デジタル相談室: joinLacks(dig), お問い合わせ: [] };
  const pay = D.お支払い方法 || {}, payRows = list(pay.項目).filter(x => x.対象 && (x.内容 || x.税区分の確認前)), payOK = pay.確認済み === true && payRows.length > 0; if (!payOK) lacks.撮影.push("お支払い方法");
  const priceOK = done(terms.料金と税区分);
  // サービスご利用条件。確定と制定日がそろうまで、ページの中身もリンクも出さない
  const TM = D.サービスご利用条件 || {}, tmOK = done(TM) && !!TM.制定日, tmShow = tmOK || local && has(TM), tmLink = () => el("p", { class: "tmlink" }, tmOK ? null : el("span", { class: "draft" }, "案・確認待ち"), el("a", { href: "terms.html" }, "サービスご利用条件を読む"));
  if (tmShow) {
    for (const e of $("[data-terms]")) e.replaceChildren(tmLink());
    for (const e of $("[data-terms-body]")) {
      const ch = []; for (const x of list(TM.項目)) x.見出し || !ch.length ? ch.push({ t: x.見出し || "ご案内", a: x.見出し ? [] : [x] }) : ch[ch.length - 1].a.push(x);
      const body = a => { const out = []; for (const x of a) { const row = typeof x === "object", last = out[out.length - 1]; let box = last && last.tagName === (row ? "DL" : "UL") ? last : null; if (!box) out.push(box = row ? el("dl", { class: "rules" }) : el("ul", { class: "plain" })); row ? box.append(el("dt", {}, x.対象), el("dd", {}, x.内容)) : box.append(el("li", {}, x)); } return out; };
      e.replaceChildren(...(tmOK ? [] : [el("p", {}, el("span", { class: "draft" }, "案・確認待ち"), "このPCの中でだけ見えています。")]), ...ch.flatMap(c => [el("h2", { class: "tmh" }, c.t), ...body(c.a)]),
        el("p", { class: "note" }, `制定日: ${TM.制定日 || "未定"}`, ...(TM.改定日 ? [el("br"), `改定日: ${TM.改定日}`] : [])));
    }
  }

  // 実際に使う状態。条件の確認が残っていれば開かない
  const state = (group, raw) => {
    if (trial) return group === "コミュニティ" || group === "デジタル相談室" ? "参加希望者募集中" : "受付中";
    let s = ALL.includes(raw) ? raw : "準備中";
    if (OPEN.includes(s) && lacks[group].length && !(group === "撮影" && s === "相談受付中")) s = "準備中";       // 相談だけなら、契約条件の確認前でも受け付ける
    if ((group === "コミュニティ" && !fixed(com) || group === "デジタル相談室" && !fixed(dig)) && OPEN.includes(s) && s !== "参加希望者募集中") s = "参加希望受付中";
    return s;
  };
  const shown = Object.entries(D.撮影 || {}).flatMap(([part, a]) => list(a).filter(x => x.表示 !== false).map(x => ({ ...x, part, now: state("撮影", x.状態) })));
  const openShots = shown.filter(x => OPEN.includes(x.now));
  const consult = openShots.some(x => x.now === "相談受付中");       // 契約も予約も発生しない、相談と見積もりだけの受付
  const group = {
    撮影: openShots.length ? openShots[0].now : shown.length && shown.every(x => x.now === "受付停止中") ? "受付停止中" : "準備中",
    コミュニティ: state("コミュニティ", com.状態), デジタル相談室: state("デジタル相談室", dig.状態), お問い合わせ: state("お問い合わせ", (D.お問い合わせ || {}).状態),
  };
  const tag = s => el("span", { class: "tag " + (OPEN.includes(s) ? "on" : s === "受付停止中" ? "stop" : "dev") }, s);
  for (const e of $("[data-status]")) e.replaceChildren(tag(group[e.dataset.status] || "準備中"));

  // 料金表
  const price = x => { const p = String(x.料金 || ""); if (!priceOK && (!local || !p)) return "確認中"; return /円/.test(p) ? p.replace(/〜$/, "") + "〜" + (priceOK ? `（${terms.料金と税区分.内容}）` : "") : el("span", { class: "tag plan" }, "個別見積もり"); };
  for (const box of $("[data-services]")) {
    const rows = shown.filter(x => x.part === box.dataset.services);
    box.replaceChildren(el("table", { class: "price" }, el("thead", {}, el("tr", {}, ...["サービス", "基本料金", "料金に含まれる内容", "受付状況"].map(t => el("th", { scope: "col" }, t)))),
      el("tbody", {}, ...rows.map(x => { const can = OPEN.includes(x.now); let b = null; if (can) { b = el("a", { href: "#form", class: "pick" }, x.now === "相談受付中" ? "相談する" : "依頼する"); b.addEventListener("click", () => { const s = document.getElementById("f-service"); if (s) s.value = x.名前; }); }
        return el("tr", {}, el("th", { scope: "row" }, x.名前), el("td", { "data-l": "基本料金" }, price(x)), el("td", { "data-l": "含まれる内容" }, x.内容 || "受付開始時にご案内"), el("td", { "data-l": "受付状況" }, tag(x.now), b)); }))));
  }
  // 金額の入った行は、税区分が決まるまで「税区分の確認前」の文章を出す
  const wip = () => el("span", { class: "draft" }, "案・確認待ち");
  const words = x => typeof x === "string" ? [x] : !x.税区分の確認前 ? [x.内容] : priceOK && x.内容 ? [x.内容.replace(/[\d,]+円/g, m => `${m}（${terms.料金と税区分.内容}）`)] : local && x.内容 ? [wip(), x.内容] : [x.税区分の確認前];
  const text = t => t.内容 ? [t.内容] : [el("ul", { class: "plain" }, ...list(t.項目).map(x => el("li", {}, x.対象 ? x.対象 + ": " : null, ...words(x))))];
  const table = a => el("dl", { class: "rules" }, ...a.flatMap(x => [el("dt", {}, x.対象), el("dd", {}, ...words(x))]));
  // 条件と規約。確認前の案は、このPCの中でだけ見える
  const put = (e, t, wait) => { if (done(t)) e.replaceChildren(...text(t)); else if (local && has(t)) e.replaceChildren(wip(), ...text(t)); else e.textContent = wait; };
  for (const e of $("[data-term]")) put(e, terms[e.dataset.term], "内容を確認しています。" + (consult ? "正式な受付の開始までに" : "受付開始までに") + "、このページに掲載します。");
  for (const e of $("[data-join]")) put(e, (e.dataset.join === "コミュニティ" ? com : dig).参加条件, "内容を確認しています。募集開始までに、このページに掲載します。");
  for (const e of $("[data-common]")) put(e, rule, "内容を確認しています。募集開始までに、このページに掲載します。");
  if (payRows.length && (payOK || local)) for (const e of $("[data-pay]")) e.replaceChildren(...(payOK ? [] : [wip()]), table(payRows), ...(pay.補足 ? [el("p", { class: "note" }, pay.補足)] : []));
  for (const e of $("[data-about]")) { const t = (e.dataset.about === "コミュニティ" ? com : dig).概要; if (done(t) || local && has(t)) e.replaceChildren(...(done(t) ? [] : [wip()]), table(list(t.項目))); }
  // 出張料金の表と計算。距離と金額は設定ファイルから読む。確定するまで出さない。入力した距離は、保存も送信もしない
  const TR = D.出張料金 || {}, trOK = done(TR) && !!TR.基準地点 && TR.単価 > 0 && priceOK;
  if (trOK || local && has(TR) && priceOK) {
    const tax = `（${terms.料金と税区分.内容}）`, fee = km => Math.round(Math.max(0, km - TR.無料の距離) * 2 * TR.単価), yen = n => n ? `${n.toLocaleString("ja-JP")}円${tax}` : "無料";
    for (const e of $("[data-travel-link]")) e.hidden = false;
    for (const e of $("[data-travel]")) {
      const area = el("select", { id: "t-area" }, el("option", {}, "福島県内"), el("option", {}, "福島県外")), km = el("input", { id: "t-km", type: "text", inputmode: "decimal", autocomplete: "off", maxlength: 8 }), box = el("div", { class: "field" }, el("label", { for: "t-km" }, `${TR.基準地点}から撮影場所までの片道の距離(km)`), km), out = el("div", { class: "calcout", role: "status" });
      const show = () => {
        const far = area.value === "福島県外", v = km.value.normalize("NFKC").trim(), n = /^\d+(\.\d+)?$/.test(v) ? Number(v) : NaN; box.hidden = far;
        if (far) return out.replaceChildren(el("b", {}, "福島県外の撮影は、個別にお見積もりします。"), el("a", { class: "btn", href: "#form" }, "撮影の相談フォームへ"));
        if (!v) return out.replaceChildren("片道の距離を入れると、概算の出張料金が出ます。");
        if (!(n <= 300)) return out.replaceChildren("距離は、0から300までの数字で入れてください。");
        out.replaceChildren(el("b", {}, `概算の出張料金: ${yen(fee(n))}`), el("span", {}, n > TR.無料の距離 ? `(${n}km − ${TR.無料の距離}km) × 往復2 × ${TR.単価}円` : `片道${TR.無料の距離}km以内は、出張料金がかかりません。`), el("span", {}, "高速道路料金、駐車場料金、宿泊の費用は含みません。正式な金額は、お見積もりでお知らせします。"));
      };
      area.addEventListener("change", show); km.addEventListener("input", show); show();
      e.replaceChildren(el("h3", {}, trOK ? null : wip(), "出張料金（税込）"), el("p", {}, `距離の基準地点: ${TR.基準地点}`), table(list(TR.項目)),
        el("div", { class: "two calc" }, el("div", {}, el("h4", {}, "出張料金の計算"), el("div", { class: "field" }, el("label", { for: "t-area" }, "撮影場所"), area), box, out), el("div", {}, el("h4", {}, "計算例"), el("dl", { class: "rules" }, ...list(TR.計算例).flatMap(k => [el("dt", {}, `片道${k}km`), el("dd", {}, yen(fee(k)))])))),
        el("p", { class: "note" }, TR.補足 || "")); e.hidden = false;
    }
  }
  // よくある質問。押すと回答が開く。条件の確定を待つ質問は、このPCの中でだけ見える
  for (const e of $("[data-faq]")) {
    const g = list(D.よくある質問).map(c => ({ t: c.分類, a: list(c.質問一覧).filter(x => x.質問 && x.回答 && (!x.待ち || local)) })).filter(c => c.a.length);
    if (g.length) e.replaceChildren(...g.flatMap(c => [el("h3", {}, c.t), ...c.a.map(x => el("details", {}, el("summary", {}, x.質問), el("p", {}, x.待ち ? wip() : null, x.回答)))]));
  }
  for (const e of $("[data-flow]")) e.replaceChildren(...list(D.流れの補足).filter(x => x.補足 && (!x.待ち || local)).map(x => el("p", {}, x.待ち ? wip() : null, x.補足)));
  // 日程、活動報告、ギャラリー
  for (const e of $("[data-schedule]")) { const a = list((e.dataset.schedule === "コミュニティ" ? com : dig).日程); if (a.length) e.replaceChildren(...a.map(x => el("div", { class: "item" }, el("b", {}, x.日時 || "日時は調整中"), el("span", {}, `会場: ${x.会場 || "調整中"}`), el("span", {}, x.内容 || "")))); }
  for (const e of $("[data-reports]")) { const a = list(com.活動報告); if (a.length) e.replaceChildren(...a.map(x => el("div", { class: "item" }, el("small", {}, x.日付 || ""), el("b", {}, x.題名 || ""), el("span", {}, x.内容 || "")))); }
  for (const e of $("[data-gallery]")) { const a = list(D.ギャラリー).filter(x => x.掲載許可 === true && x.画像); if (a.length) { e.className = "gallery"; e.replaceChildren(...a.map(x => el("figure", {}, el("img", { src: x.画像, alt: x.説明 || "", loading: "lazy" }), el("figcaption", {}, x.説明 || "")))); } }

  // 撮影機材。分類ごとに並べる。写真がない機種と、写真が開けないときは、仮の絵を出す。「表示」が true でない機種は、このPCの中の確認でだけ見える
  const KIND = { フルサイズ: "FULL FRAME｜フルサイズ", "APS-C": "APS-C｜DXフォーマット", コンパクト: "COMPACT｜コンパクトカメラ", そのほか: "そのほかの機材" };
  for (const e of $("[data-gear]")) {
    const a = list(D.撮影機材).filter(x => x.機種 && (x.表示 === true || local)), blank = "img/gear-blank.svg"; if (!a.length) continue;
    const isImage = x => !!x.画像 && x.イメージ === true, some = a.some(isImage), mixed = some && a.some(x => x.画像 && !isImage(x));       // 実機の写真と混ざったら、どれがイメージかを1枚ずつ示す
    const card = x => { const i = el("img", { src: x.画像 || blank, alt: x.機種 + (!x.画像 ? "(写真は準備中)" : isImage(x) ? "のイメージ" : ""), width: 640, height: 480, loading: "lazy" }); i.addEventListener("error", () => { if (i.getAttribute("src") !== blank) i.src = blank; });
      return el("article", { class: "card" }, i, el("div", {}, x.表示 === true ? null : el("span", { class: "draft" }, "非表示"), el("h4", {}, x.機種), el("p", {}, x.用途 || ""), mixed && isImage(x) ? el("small", {}, "イメージ") : null)); };
    e.replaceChildren(...Object.keys(KIND).flatMap(k => { const g = a.filter(x => (x.分類 in KIND ? x.分類 : "そのほか") === k); return g.length ? [el("h3", {}, KIND[k]), el("div", { class: "cards gear" }, ...g.map(card))] : []; }),
      ...(some ? [el("p", { class: "note" }, mixed ? "「イメージ」と付いた画像は、機種紹介用のイメージです。" : "掲載画像は機種紹介用のイメージです。")] : []), ...(a.some(x => !x.画像) ? [el("p", { class: "note" }, "機材の写真は、順次掲載します。")] : []));
  }

  // 制作環境・使用技術
  for (const e of $("[data-env]")) {
    const g = list(D.制作環境).map(c => ({ t: c.見出し, a: list(c.項目).filter(x => x.名前 && x.表示 === true) })).filter(c => c.a.length);
    if (g.length) e.replaceChildren(...g.flatMap(c => [el("h3", {}, c.t), el("div", { class: "cards env" }, ...c.a.map(x => el("article", { class: "card" }, x.画像 ? el("img", { src: x.画像, alt: "", loading: "lazy" }) : null, el("div", {}, el("span", { class: "tag " + (x.分野 === "開発中" ? "dev" : "plan") }, x.分野), el("h4", {}, x.名前), x.説明 ? el("p", {}, x.説明) : null, x.リンク ? el("a", { href: x.リンク }, x.リンクの文字 || "詳しく見る") : null))))]), el("p", { class: "note" }, "ソフトウェア名と製品名は、各社の商標または登録商標です。「開発中」のものは、完成した製品ではありません。"));
  }
  // 制作実績・活動紹介。出す項目があるカテゴリーだけを並べる。受注制作は、契約の確認と掲載許可がそろったものだけ
  for (const e of $("[data-works]")) {
    const g = list(D.制作実績).map(c => ({ ...c, 項目: list(c.項目).filter(x => x.題名 && x.表示 === true && (["自主制作", "活動"].includes(c.区分) || c.区分 === "受注制作" && x.契約の確認 === true && x.掲載許可 === true)) })).filter(c => c.項目.length); if (!g.length) continue;
    const link = x => { if (!x.リンク) return null; const out = x.リンクの文字 || "開く"; return el("a", { href: x.リンク, target: "_blank", rel: "noopener", "aria-label": `${x.題名} ${x.説明 || ""}: ${out}` }, out + " ↗"); };
    const card = x => el("article", { class: "card" }, x.画像 ? el("img", { src: x.画像, alt: "", loading: "lazy" }) : null, el("div", {}, x.進み具合 ? el("span", { class: "tag " + (["公開中", "納品済み"].includes(x.進み具合) ? "on" : /^開発/.test(x.進み具合) ? "dev" : "plan") }, x.進み具合) : null, el("h3", {}, x.題名), el("p", {}, x.説明 || ""), link(x)));
    e.replaceChildren(el("div", { class: "jump" }, el("div", { class: "in" }, ...g.map((c, i) => el("a", { href: "#w" + i }, c.カテゴリー)))),
      ...g.map((c, i) => el("section", { id: "w" + i, class: i % 2 ? "g" : null }, el("div", { class: "in" }, el("h2", {}, c.カテゴリー, el("span", { class: "kind" + (c.区分 === "受注制作" ? " order" : "") }, c.区分)), el("p", { class: "sub" }, c.説明 || ""), el("div", { class: "cards works" }, ...c.項目.map(card))))),
      ...(g.some(c => c.区分 === "受注制作") ? [] : [el("div", { class: "in" }, el("p", { class: "note", style: "margin:24px 0 48px" }, "このページでご紹介しているのは、自主制作と活動の内容です。お客様からの受注・納品実績ではありません。"))]));
  }

  // フォーム。種類: text email tel area select checks agree
  const contact = D.連絡先 || {}, NAME = ["name", "お名前", "text", { need: 1, auto: "name" }], MAIL = ["mail", "返信先のメールアドレス", "email", { need: 1, auto: "email" }];
  const AGREE = ["agree", "プライバシーポリシーへの同意", "agree", { need: 1, text: "プライバシーポリシーを読み、返信と対応のために情報を使うことに同意します", link: 1 }];
  const RULE = ["rule", "参加条件と規約への同意", "agree", { need: 1, text: "参加条件と地域活動共通規約を読み、同意します" }];
  const FORMS = {
    撮影: { title: "撮影のご依頼", fields: [["service", "希望するサービス", "select", { need: 1, opt: openShots.map(x => x.名前) }], NAME, MAIL, ["tel", "電話番号", "tel", { auto: "tel" }], ["place", "撮影したい場所(市町村、施設名)", "text", { need: 1 }], ["date", "希望する日時(第1〜第3希望)", "area", { need: 1, rows: 3 }], ["people", "撮影する人数、品数など", "text"], ["child", "18歳未満の方の撮影", "select", { need: 1, opt: ["なし", "あり(保護者の同意を得ています)", "あり(保護者の同意はこれから確認します)"] }], ["venue", "学校、施設、イベントでの撮影許可", "select", { need: 1, opt: ["該当しない", "許可を得ている", "これから確認する"] }], ["note", "ご要望、ご事情など", "area"],
      ["publish", "写真や映像をHP・SNSに載せること", "select", { need: 1, opt: ["許可しない", "作品を見てから決める"], help: "撮影への同意とは別の確認です。" }], ["shoot", "写る方全員の撮影への同意", "agree", { need: 1, text: "写る方全員の、撮影への同意を確認します" }], AGREE] },
    コミュニティ: { title: "LIS CREATORS COMMUNITY 参加希望", fields: [["name", "お名前または活動名", "text", { need: 1, auto: "nickname" }], MAIL, ["genre", "興味のある分野", "checks", { opt: ["写真", "映像", "イラスト", "漫画", "音楽", "AI", "アプリ制作", "ゲーム制作", "作品の交流", "地域貢献活動", "そのほか"] }], ["exp", "創作の経験", "select", { opt: ["これから始めたい", "趣味で活動している", "仕事にしている"] }], ["days", "参加しやすい曜日と時間", "text"], ["note", "やってみたいこと、質問など", "area"], ["age", "18歳以上", "agree", { need: 1, text: "18歳以上です" }], RULE, AGREE] },
    デジタル相談室: { title: "LIS デジタル相談室 参加希望", fields: [NAME, MAIL, ["topic", "相談したいこと", "checks", { opt: ["パソコンの基本操作", "スマートフォンの基本操作", "インターネット・メール・LINE", "写真整理・画像編集", "AIの使い方", "SNS・ブログ", "そのほか"] }], ["device", "お持ちになる機器(例: iPhone、Windowsのパソコン)", "text"], ["days", "参加しやすい曜日と時間", "text"], ["note", "困っていること", "area", { help: "パスワードや暗証番号は書かないでください。" }], RULE, AGREE] },
    お問い合わせ: { title: "お問い合わせ", fields: [["kind", "お問い合わせの種類", "select", { need: 1, opt: ["企業・団体からのご相談", "撮影についての質問", "アプリ・ゲームについて", "地域・観光の企画", "取材・掲載・作品の利用", "そのほか"] }], ["org", "会社・団体名", "text", { auto: "organization" }], NAME, MAIL, ["note", "お問い合わせの内容", "area", { need: 1 }], AGREE] },
  };
  if (consult) FORMS.撮影 = { title: "撮影のご相談・見積もり", note: "このフォームは、ご相談と見積もりの受付です。送信しても、ご契約、ご予約、お支払いは発生しません。料金と条件は、正式なお申し込みの前に、あらためてご案内します。", after: "このご相談で、ご契約、ご予約、お支払いは発生しません。当スタジオからの返信をお待ちください。",
    fields: [["kind", "ご相談の内容", "select", { need: 1, opt: ["撮影を依頼したい", "見積もりがほしい", "依頼の前に相談したい"] }], ["service", "気になるサービス", "select", { need: 1, groups: [["法人・店舗向け", "BUSINESS"], ["個人向け", "PERSONAL"], ["LIS LIFE STORY", "LIFE_STORY"]].map(([t, p]) => [t, openShots.filter(x => x.part === p).map(x => x.名前)]) }], NAME, MAIL, ["tel", "電話番号", "tel", { auto: "tel" }], ["place", "撮影したい場所(市町村、施設名)", "text"], ["date", "希望する時期", "text"], ["people", "撮影する人数、品数など", "text"],
      ["child", "18歳未満の方の撮影", "select", { opt: ["なし", "あり", "未定"], help: "実際の撮影には、保護者の同意が必要です。" }], ["venue", "学校、施設、イベントでの撮影", "select", { opt: ["該当しない", "許可を得ている", "これから確認する"], help: "実際の撮影には、施設や主催者の許可が必要です。" }], ["note", "ご相談の内容、ご要望、ご事情など", "area", { need: 1 }],
      ["nocontract", "相談だけで、契約・予約・支払いは発生しないこと", "agree", { need: 1, text: "相談だけでは、契約、予約、支払いが発生しないことを確認しました" }], AGREE] };
  const mailURL = (sub, body) => `mailto:${contact.メール}?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(body.replace(/\n/g, "\r\n"))}`;
  const copy = async (ta, say) => { let ok = false; try { await navigator.clipboard.writeText(ta.value); ok = true; } catch { ta.focus(); ta.select(); try { ok = document.execCommand("copy"); } catch {} } say.textContent = ok ? "コピーしました。" : "コピーできませんでした。上の文章を長押し、または選択してコピーしてください。"; };

  function build(box, key) {
    const F = FORMS[key], out = (D.外部フォーム || {})[key];
    if (/^https:\/\//.test(out || "")) return box.replaceChildren(el("p", {}, "下のボタンから、専用のフォームを開いてお送りください。"), el("a", { class: "btn", href: out, target: "_blank", rel: "noopener" }, "フォームを開く ↗"));
    const form = el("form", { class: "form", autocomplete: "on" }), get = [], agreed = [], USE = { 撮影: "ご相談、お見積もり、撮影についてのご連絡", コミュニティ: "参加希望へのご連絡と、活動のご案内", デジタル相談室: "参加希望へのご連絡と、開催のご案内", お問い合わせ: "お問い合わせへの返信と対応" };
    if (F.note) form.append(el("p", { class: "note", style: "margin:0 0 24px" }, F.note));
    for (const [id, label, type, o = {}] of F.fields) {
      const fid = "f-" + id, must = o.need ? el("em", {}, "必須") : null, help = o.help ? el("small", { id: fid + "-h" }, o.help) : null; let c;
      if (id === "agree") form.append(el("p", { class: "note", style: "margin:0 0 16px" }, `いただいた情報は、${USE[key]}のために使います。くわしくは、下のプライバシーポリシーをご確認ください。`));
      if (type === "agree") { c = el("input", { type: "checkbox", id: fid, required: !!o.need }); form.append(el("div", { class: "agree" }, c, el("label", { for: fid }, o.text), o.link ? el("a", { href: "privacy.html", target: "_blank", rel: "noopener" }, "プライバシーポリシー") : null)); agreed.push(() => c.checked && label); continue; }
      if (type === "checks") { const cs = o.opt.map((t, i) => [t, el("input", { type: "checkbox", id: fid + i })]); form.append(el("fieldset", {}, el("legend", {}, label), ...cs.map(([t, i]) => el("label", {}, i, t)))); get.push(() => [label, cs.filter(x => x[1].checked).map(x => x[0]).join("、")]); continue; }
      const at = { id: fid, required: !!o.need, autocomplete: o.auto, "aria-describedby": help && fid + "-h" };
      if (type === "select") c = el("select", at, el("option", { value: "" }, "選んでください"), ...(o.groups ? o.groups.filter(g => g[1].length).map(([g, a]) => el("optgroup", { label: g }, ...a.map(t => el("option", { value: t }, t)))) : o.opt.map(t => el("option", { value: t }, t))));
      else if (type === "area") c = el("textarea", { ...at, rows: o.rows || 5, maxlength: 2000 });
      else c = el("input", { ...at, type, maxlength: 200 });
      form.append(el("div", { class: "field" }, el("label", { for: fid }, label, must), c, help)); get.push(() => [label, c.value.trim()]);
    }
    if (tmShow && (key === "撮影" || key === "お問い合わせ")) form.append(tmLink());
    form.append(el("button", { class: "btn", type: "submit" }, "送る内容を確認する"), el("p", { class: "hint" }, "この時点では、まだ送信されません。入力した内容は、このホームページには保存されません。"));
    const res = el("div", { class: "result", tabindex: "-1", hidden: true }), sub = `【${F.title}】LIS公式HP`;
    form.addEventListener("submit", e => {
      e.preventDefault();
      for (const c of $("input[required]:not([type=checkbox]),textarea[required]", form)) if (!c.value.trim()) { c.value = ""; return c.reportValidity(); }
      const body = `${F.title}\n\n` + [...get.map(f => f()), ["確認したこと", agreed.map(f => f()).filter(Boolean).join("、")]].filter(x => x[1]).map(([k, v]) => `■ ${k.replace(/\(.*?\)/g, "")}\n${v}`).join("\n\n") + "\n";
      let url = mailURL(sub, body); const long = url.length > (/Windows/.test(navigator.userAgent) ? 1900 : 6000);       // Windowsは長い住所でメールが開かないことがある
      if (long) url = mailURL(sub, "(コピーした内容を、ここに貼り付けてください)\n");
      const ta = el("textarea", { readonly: true, rows: 12, "aria-label": "送る内容" }), say = el("p", { role: "status" }), cp = el("button", { type: "button", class: "btn" }, long ? "1. 内容をコピーする" : "内容をコピーする"), back = el("button", { type: "button", class: "btn l" }, "入力に戻る"); ta.value = body;
      cp.addEventListener("click", () => copy(ta, say)); back.addEventListener("click", () => { res.hidden = true; form.hidden = false; form.querySelector("input,select").focus(); });
      res.replaceChildren(el("h3", {}, "まだ送信されていません"), el("p", {}, long ? "内容が長いため、先に「内容をコピーする」を押し、開いたメールに貼り付けて送信してください。" : "内容を確認し、メールかLINEで送ってください。メールは、開いた画面で送信ボタンを押すと届きます。"), ta,
        el("div", { class: "btns" }, long ? cp : null, el("a", { class: "btn", href: url }, long ? "2. メールアプリを開く" : "メールアプリで送る"), long ? null : cp, el("a", { class: "btn", href: contact.LINE, target: "_blank", rel: "noopener" }, "LINEを開く(コピーして貼り付け)"), back), say,
        el("p", { class: "hint" }, `メールアプリが開かないときは、内容をコピーして ${contact.メール} へお送りください。`), key === "お問い合わせ" ? null : el("p", { class: "hint" }, F.after || "送信だけでは、ご予約やご参加は確定しません。当スタジオからの返信をもって、次のご案内をします。"));
      form.hidden = true; res.hidden = false; res.focus(); res.scrollIntoView({ block: "start" });
    });
    box.replaceChildren(form, res);
  }
  for (const box of $("[data-form]")) { const k = box.dataset.form; if (FORMS[k] && OPEN.includes(group[k])) build(box, k); else if (group[k] === "受付停止中") box.replaceChildren(el("p", { class: "note" }, "現在、受付を停止しています。再開するときは、このページでお知らせします。")); }

  // このPCの中での確認のときだけ、残っている確認事項を出す
  if (local && document.body.dataset.page) {
    const k = { photo: "撮影", community: "コミュニティ", digital: "デジタル相談室" }[document.body.dataset.page], left = k ? lacks[k] : [];
    document.body.append(el("div", { class: "localbar" }, trial ? "このPCだけの表示: 受付を開始した後の見え方です。" : "このPCだけの表示" + (left.length ? `: 確認待ち ${left.join("、")}` : ": 確認待ちはありません") + "。", el("a", { href: trial ? location.pathname : "?preview=open" }, trial ? "今の状態に戻す" : "受付後の見え方を試す")));
  }
})();
