(()=>{
 const id='Y0SH1T3RU', portrait='yusai-portrait19.webp';
 const visits={
  aobaStudio:['あっ、見つかった。今日はレンズの掃除だけのはずだったんだけどね。','そのカメラ、買うの？','買わないよ。……ちょっと持ってみるだけ。あ、手に馴染むなぁ。困ったなぁ。','一枚撮るなら？','店主さんの手かな。何台も直してきた指先に、ここの歴史が写りそうでしょ。'],
  garage49:['しーっ。KOBAには、ここで僕を見かけたこと、内緒ね。','またプラモ？','「もう買わない」って言ったのは昨日の僕。今日の僕は、この箱絵に出会っちゃったからね。','最初に作るのは？','足から。机の上でちゃんと立った瞬間、もうこいつには性格がある気がするんだ。'],
  coffee:['こっち、空いてるよ。コーヒーが冷める前に、ちょっとだけ聞いてくれる？','何を書いてるの？','物語の最初の一行。「いつもの席に、明日の僕が座っていた。」……君なら声をかける？','声をかけてみる！','じゃあ、最初のセリフは君に決まり。……あれ、僕、もう二杯目を頼んでる？'],
  park:['おっと、そこ、ちょっとだけ止まって！ ……今、木漏れ日が君の肩に乗ってる。','どんな写真になった？','ほら、肩のところに小さな光。まるで誰かが一緒に散歩してるみたいだね。','写真に題名をつけるなら？','「ふたりぶんの足音」かな。ここには僕たちしかいないのに、もうひとつ聞こえた気がしてさ。'],
  app:['わっ、びっくりした！ まだ誰にも見せてない画面なんだ。ちょっとだけ、見る？','何を作ってるの？','通り過ぎた人が、ふと戻ってきたくなる町。……って、その町で君に会っちゃった。','次のアイデアは？','誰も押しそうにないボタンをひとつ置きたい。押したら？ ……僕がびっくりする。今みたいにね。']
 };
 const places=Object.keys(visits);
 // One of 50 equally likely slots per JST date. A stable local seed keeps reloads deterministic.
 let seed='yusai';
 try{
  const k='yusai.encounter19.seed';
  if(!localStorage.getItem(k))localStorage.setItem(k,String(crypto.getRandomValues(new Uint32Array(1))[0]));
  seed=localStorage.getItem(k)||seed;
 }catch{} // Storage disabled: use a common daily result.
 let day='',place,selected=false;
 function present(){
  const t=time(),today=[t.year,t.month,t.day].join('-');
  if(today!==day){
   day=today;selected=false;
   let x=2166136261;
   for(const ch of seed+'/'+day)x=Math.imul(x^ch.charCodeAt(0),16777619);
   x=Math.imul(x^(x>>>16),0x7feb352d);x=Math.imul(x^(x>>>15),0x846ca68b);
   place=places[((x^(x>>>16))>>>0)%50];
  }
  return here===place&&canEnter(here)
 }
 residents[id]={name:id,gender:'male',schedule:[],art:{neutral:portrait,wave:portrait,laugh:portrait,think:portrait},positions:Object.fromEntries(places.map(p=>[p,[74,16]]))};
 newResidentChat[id]={
  get greet(){return visits[here]?.[0]||'やあ、また会えたね。'},
  get topics(){const v=visits[here];return [[v[1],'first'],[v[3],'second'],['また会える？','casual']]},
  get lines(){const v=visits[here];return {first:{text:v[2],pose:'laugh'},second:{text:v[4],pose:'think'},casual:[{text:'僕も次はどこに寄るか分からないんだ。だから、今日ここで会えたのが嬉しいよ。',pose:'wave'},{text:'次に会えたら、君がこの町で見つけたものも教えてね。',pose:'neutral'}]}}
 };
 const resident=activeResident,draw=renderCommands,move=go,end=endTalk,update=syncNPC,show=setPose;
 activeResident=function(){return selected&&present()?id:resident()};
 go=function(dest){if(!riding&&scenes[dest]&&canEnter(dest))selected=false;return move(dest)};
 endTalk=function(){
  if(!selected)return end();
  selected=false;talking=false;clock();renderCommands();
  say('「じゃあ、またね！」Y0SH1T3RUは笑って手を振った。','案内')
 };
 let last='';
 syncNPC=function(){
  const visible=present(),key=day+visible;
  if(last!==key){last=key;renderCommands()}
  return update()
 };
 renderCommands=function(){
  draw();
  if(talking||eventState||fairyStory||riding||!present())return;
  el('commands').prepend(button('✦ Y0SH1T3RUと話す',()=>{
   if(talking||eventState||fairyStory||riding||!present())return;
   selected=true;syncNPC();startTalk()
  },'cmd fairy-action encounter19'))
 };
 setPose=function(who,key){
  show(who,key);
  if(who!==id)return;
  const frame=({neutral:0,wave:1,laugh:2,think:3})[key]??1;
  el("npc").style.setProperty("--face-x",(-100*frame)+"%");
 };
 const css=document.createElement('style');
 css.textContent=`
 .cmd.encounter19{background:linear-gradient(110deg,#403025,#232f35);border-color:#e6be80;color:#ffe3ac;font-weight:bold}
 .scene .npc.npc-y0sh1t3ru{width:30%;height:auto;bottom:auto;aspect-ratio:4/5;border:3px solid #f5dfb0;border-radius:7%;box-shadow:0 5px 22px #09101ccc;transform:translateX(-50%) rotate(2deg);background:#322b27}
 .scene .npc.npc-y0sh1t3ru img{position:absolute;left:var(--face-x);top:0;width:400%;height:auto;max-height:none;max-width:none;filter:none!important}
 `;
 document.head.append(css);
 HOME_CONTENT.news.unshift({date:'2026年12月21日',title:'今日は会えるかな？ ｜ Y0SH1T3RU',detail:'結彩町のどこかに、たまに本人が顔を出します。金色の「✦ Y0SH1T3RUと話す」を見つけたら、声をかけてみてね。'});
})();
