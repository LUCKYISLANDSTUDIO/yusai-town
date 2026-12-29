// Home navigation, independent of the town simulation.
const home = document.getElementById("officialHome");
const townShell = document.getElementById("townShell");
const homeEl = id => document.getElementById(id);
function homeClock(){
  const {h,m}=time();const [label,period]=periods(h);
  homeEl("homeHero").className="home-hero "+period;
  homeEl("homePeriod").textContent=label;
  homeEl("homeTime").textContent=String(h).padStart(2,"0")+":"+m;
  homeEl("homeClockLabel").textContent=clockCaption();
  homeEl("fairyNews").hidden=!fairySeason();
}
function homeTop(){window.scrollTo(0,0)}
function openHomeModal(title){
  const prior=homeEl("overlay").classList.contains("open")?returnFocus:null;
  const panel=openModal(title);
  if(prior&&document.contains(prior))returnFocus=prior;
  return panel;
}
function showHome(){
  if(riding)return false;
  closeModal();home.hidden=false;townShell.hidden=true;go("platform");homeClock();homeTop();homeEl("visitTown").focus({preventScroll:true});return true;
}
function enterTown(id="platform"){
  if(riding||!canEnter(id))return false;
  closeModal();home.hidden=true;townShell.hidden=false;
  const ok=go(id);homeTop();
  if(!ok){home.hidden=false;townShell.hidden=true;return false}
  homeEl("returnHome").focus({preventScroll:true});return true;
}
function browseHome(){
  closeModal();homeEl("contentsTitle").focus({preventScroll:true});
  homeEl("contents").scrollIntoView({block:"start",behavior:"auto"});
}
function launchVenue(id){
  const scene=scenes[id]; if(!scene)return;
  if(canEnter(id)){enterTown(id);return}
  const content=openHomeModal(scene.name);
  note(content,scene.gate?shops[scene.gate].name+" は営業時間外です。営業時間 "+hours(scene.gate):"現在は入場できません。");
  content.append(button("ホームページに戻る",closeModal,"tool"));
}
function homeWork(category,work){
  const row=document.createElement("article");row.className="home-work";
  const title=document.createElement("strong");title.textContent=work.title;
  const desc=document.createElement("p");desc.textContent=work.detail;row.append(title);
  let cover=null,link=null;
  if(work.url){
    try{
      const url=new URL(work.url,location.href);
      if(!["https:","http:"].includes(url.protocol)&&!(work.contact&&url.protocol==="mailto:")||work.shop&&url.protocol!=="https:")throw new Error("invalid url");
      link=document.createElement("a");link.href=url.href;link.target="_blank";link.rel="noopener noreferrer";
      if(work.shop)link.className="shop-official-link";
      const label=document.createElement("span");const service=work.contact|| (url.hostname==="note.com"?"noteで読む":url.hostname==="sites.google.com"?"LIS JOURNALで読む":url.hostname==="www.instagram.com"?"Instagramを見る":"");
      if(service&&!work.contact)link.setAttribute("aria-label",work.title+"を"+service);
      label.textContent=service?service+" ↗":work.shop?"公式ショップを開く ↗":"作品を開く ↗";link.append(label);
    }catch{}
  }
  if(work.cover){
    cover=new Image();cover.src=work.cover;cover.alt="";cover.loading="lazy";cover.decoding="async";cover.className=work.shop?"shop-work-cover":"lab-work-cover";
    if(work.shop&&link){const label=link.children[0];link.replaceChildren();link.append(cover,label);row.append(link)}
    else row.append(cover);
  }
  row.append(desc);
  if(link){if(!work.shop||!cover)row.append(link)}
  else if(work.url||!work.info){const st=document.createElement("small");st.textContent=work.url?"リンク確認中":work.shop?"公式ショップURL登録待ち":"移植準備中";row.append(st)}
  if(work.action==="lab")row.append(button(work.kind==="game"?"ゲームを遊ぶ":"アプリを使う",()=>openLabWork(work.id),"cmd lab-launch"));
  if(work.action==="music")row.append(button("音楽を聴く",openMusicStation,"cmd"));
  if(work.action==="selection")row.append(button("今月のおすすめを見る",openMusicSelection,"cmd"));
  if(work.scene)row.append(button(work.shop?"店内を見る":"街の施設を見る",()=>launchVenue(work.scene),"cmd"));
  return row;
}
function homeCategory(id){
  const category=HOME_CONTENT.categories.find(x=>x.id===id);if(!category)return;
  const panel=openHomeModal(category.title+"｜"+category.jp);
  const list=document.createElement("div");list.className="home-work-list";
  // 「会津知っテル？」・歴史作品はKAEDE研究所への案内として扱う。
  for(const work of category.works)list.append(homeWork(category,work));
  panel.append(list);
  if(category.scene)panel.append(button("現在の街の施設を見る",()=>launchVenue(category.scene),"tool"));
  if(category.works.some(w=>!w.shop&&!w.info&&!w.url&&!w.action))note(panel,"作品への直接リンクは各施設の移植時に順次追加します。");
}
function homeInfo(id){
  if(id==="creators"){homeCategory(id);return}
  const info=HOME_CONTENT.info[id];if(!info)return;
  const panel=openHomeModal(info.title);note(panel,info.body);
  if(id==="contact"){
    const list=document.createElement("div");list.className="home-work-list";
    for(const w of ROOM_CONTENT.panels.contact.works)list.append(homeWork(null,w));
    panel.append(list);
  }
}
function homeMenu(){
  const panel=openHomeModal("メニュー");const grid=document.createElement("div");grid.className="home-menu-grid";
  grid.append(button("結彩町を訪れる",()=>enterTown(),"cmd"),button("コンテンツ一覧",browseHome,"cmd"));
  for(const cat of HOME_CONTENT.categories)grid.append(button(cat.title+" ｜ "+cat.jp,()=>homeCategory(cat.id),"cmd"));
  grid.append(button("スタジオ紹介",()=>homeInfo("about"),"cmd"),button("最新情報",()=>{closeModal();homeEl("newsTitle").focus({preventScroll:true});homeEl("newsTitle").scrollIntoView({block:"center"})},"cmd"));
  grid.append(button("お問い合わせ",()=>homeInfo("contact"),"cmd"));
  panel.append(grid);
}
function homeSearch(){
  const panel=openHomeModal("コンテンツを検索");
  const input=document.createElement("input");input.className="home-find";input.type="search";input.placeholder="作品名・カテゴリー";input.setAttribute("aria-label","検索語");
  const results=document.createElement("div");results.className="home-work-list";panel.append(input,results);
  function render(){
    results.replaceChildren();
    const query=input.value.trim().toLocaleLowerCase("ja");
    for(const cat of HOME_CONTENT.categories){
      for(const item of cat.works){
        if((cat.title+" "+cat.jp+" "+item.title+" "+item.detail).toLocaleLowerCase("ja").includes(query)){results.append(homeWork(cat,item))}
      }
    }
    if(!results.children.length)note(results,"一致する作品はありません。");
  }
  input.addEventListener("input",render);render();
  // 既存モーダルのキーボード操作に検索入力も含める。
  input.focus();
}
for(const c of HOME_CONTENT.categories){
  const card=button("",()=>homeCategory(c.id),"home-card");card.type="button";
  const im=new Image();im.src=c.image;im.alt="";im.loading="lazy";im.decoding="async";
  const copy=document.createElement("span");copy.className="home-card-copy";
  const en=document.createElement("strong"),jp=document.createElement("small");en.textContent=c.title;jp.textContent=c.jp;copy.append(en,jp);card.append(im,copy);homeEl("homeCards").append(card);
}
homeEl("homeNews").className="home-news-list";
for(const item of HOME_CONTENT.news){
  if(item.date==="2027年1月1日〜31日" && Date.now()>=Date.parse("2027-01-01T00:00:00+09:00"))continue;
  const a=document.createElement("article");a.className="home-news-entry";
  const date=document.createElement("time");date.textContent=item.date;
  const title=document.createElement("strong");title.textContent=item.title;
  const detail=document.createElement("p");detail.textContent=item.detail;a.append(date,title,detail);homeEl("homeNews").append(a);
}
homeEl("visitTown").onclick=()=>enterTown();
homeEl("fairyVisit").onclick=()=>enterTown("park");
homeEl("browseContents").onclick=browseHome;
homeEl("homeMenu").onclick=homeMenu;
homeEl("homeSearch").onclick=homeSearch;
homeEl("returnHome").onclick=showHome;
for(const node of document.querySelectorAll("[data-info]"))node.onclick=()=>homeInfo(node.dataset.info);
// Input and anchors need inclusion in the existing modal's focus loop.
// Handle Tab first, prevent the original button-only handler from overriding.
document.addEventListener("keydown",e=>{
  if(e.key!=="Tab"||!homeEl("overlay").classList.contains("open"))return;
  const focusables=[...homeEl("overlay").querySelectorAll("button:not(:disabled), input:not(:disabled), a[href], select:not(:disabled), textarea:not(:disabled)")];
  if(!focusables.length)return;
  const first=focusables[0],last=focusables.at(-1);
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  e.stopImmediatePropagation();
},true);
homeClock();setInterval(homeClock,1000);

// Local-only preview controls. Never override the calendar on public HTTP(S).
if(typeof location!=="undefined"&&location.protocol==="file:"){
  for(const id of ["previewHome","previewTownBtn","fairyHomeBtn","fairyTownBtn"])homeEl(id).hidden=false;
  function updatePreviewButtons(){
    for(const id of ["previewHomeBtn","previewTownBtn"])homeEl(id).textContent=localPreview?"実際の日本時間に戻す":"11:00で確認";
    for(const id of ["fairyHomeBtn","fairyTownBtn"])homeEl(id).textContent=fairyPreview?"実際の日本時間に戻す":"1月イベントを確認";
    if(fairyStory)finishFairyStory(false,true);
    closeModal();lastAccessSignature="";npcVisible=undefined;talking=false;clock();homeClock();
  }
  function toggleLocalPreview(){if(riding)return;localPreview=!localPreview;fairyPreview=false;updatePreviewButtons()}
  function toggleFairyPreview(){if(riding)return;fairyPreview=!fairyPreview;localPreview=false;updatePreviewButtons();if(fairyPreview)enterTown(FAIRY_EVENT.place)}
  homeEl("previewHomeBtn").onclick=toggleLocalPreview;
  homeEl("previewTownBtn").onclick=toggleLocalPreview;
  homeEl("fairyHomeBtn").onclick=toggleFairyPreview;
  homeEl("fairyTownBtn").onclick=toggleFairyPreview;
}

for(const [item,brand,service] of [[SOCIAL.lis,"LIS","LIS JOURNAL"],[SOCIAL.studioIG,"LIS","Instagram"],[SOCIAL.creatorIG,"Y0SH1T3RU","Instagram"]]){
 const link=document.createElement("a"),name=document.createElement("span");
 link.href=item.url;link.target="_blank";link.rel="noopener noreferrer";
 name.textContent=brand;link.append(name,service+" ↗");homeEl("socialLinks").append(link);
}
