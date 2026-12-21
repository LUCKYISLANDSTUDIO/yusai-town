// 日本時間。各行は、住人、開始時刻、行き先、位置、行動、挨拶、話題。
(()=>{
const routes=[
 ['AOBA',8,'park',[76,13],'朝の風景撮影','おはよう。靴をぬらさないようにね。今朝は一面、朝露だよ。',
  ['何を撮ってるの？','草の先の一滴さ。ほら、逆さまの約束の木が一本、ちゃんと入ってるだろう？'],
  ['撮り方を教えて','しゃがんで、朝露の向こうに木が来るように。私の上着、膝の下に敷くといい。'],
  ['現像をお願いしたい','九時に青葉写真館を開けるよ。お互い、今朝の一枚を見せ合おう。']],
 ['AKARI',8,'exterior',[23,13],'駅前で聞き込み','おはよう。ちょうどよかった。今朝、改札の前で白い封筒を見かけなかった？',
  ['何か事件？','毎朝同じ列車で届く手紙が、今日は一通だけ足りないの。まだ事件とは限らないわ。','serious'],
  ['目撃者はいた？','駅員さんが見たのは白い封筒をくわえた犬。……そこ、もう一度聞き直したところ。','surprise'],
  ['事務所に戻るのは？','九時よ。それまでに、この小さな足跡がどこまで続いてるか確かめてくるわ。','wave']],
 ['KANA',15,'sucreOut',[23,14],'お菓子選び','お姉ちゃんには内緒だよ？ 今日、もうプリン食べたんだけどね！',
  ['何を迷ってるの？','タルトにするか、もう一度プリンか。ねえ、二個目って一個目よりおいしいと思う？','wave'],
  ['お姉ちゃんの分は？','ハートのクッキーにする！ 半分ずつなら、私もあとちょっと食べられるでしょ？'],
  ['調査は順調？','うん。三時に焼き上がるクッキーの香りは、通りの角まで届きます。四時に資料室で報告します！']],
 ['SUMIRE',18,'park',[75,13],'花壇の手入れ','あ、こんばんは。お店は閉めたけど、ここの花たちにも会って帰りたくて。',
  ['手伝ってもいい？','じゃあ、この小さな名札をお願い。花の名前がベンチからも読めるようにね。','work'],
  ['これは何の花？','春に咲く準備をしているすみれです。私と同じ名前だから、つい声をかけちゃうの。','smile'],
  ['花壇の端が空いてるね','そこは小さな子がしゃがむ場所。お花と同じ高さで見ると、ずいぶん世界が違うんですよ。','wave']],
 ['LiSA',20,'park',[76,14],'仕事帰りの散歩','こんばんは♪ 今日はもうお仕事終わったから、普通にお話ししよっか！',
  ['いつもの散歩道？','このベンチまで歩くと、受付の声からいつもの声に戻るんだ。……まだ少し丁寧かな？','wave'],
  ['今日はどうだった？','小さなお客さまに「また遊びに来ます」って、折り紙の切符をもらったの。ほら、ポケットに。','sweet'],
  ['また明日ね','はい、またのお越しを……あっ、戻っちゃった！ 明日も会おうね♪','sweet']],
 ['RUI',20,'shopping',[23,14],'閉店後の買い物','お疲れ。今日は俺が客だよ。ちょっと探し物に付き合ってくれる？',
  ['何を買うの？','焦げ茶の糸。黒い革に一針だけ茶色を混ぜると、夕方の光でそこだけ浮くんだ。','think'],
  ['誰かに作るの？','自分の財布だよ。お客さんのを優先してたら、小銭がポケットに引っ越しちまった。','smile'],
  ['明日見せて','じゃあ十一時にRUELLEで。俺がまた糸を買い忘れなければ、だけどな。','wave']],
 ['GAKU',20,'garage49',[28,14],'ぬいぐるみ選び','……いや、別にぬいぐるみを見てたわけじゃないぞ。',
  ['くまが気になる？','……同じ顔に見えるだろ。右のやつだけ、ちょっと首をかしげてるんだ。'],
  ['赤いリボン、似合うね','だよな。花を一輪、ここに挟んだらもっと似合うと思うんだ。','wave'],
  ['誰にあげるの？','……俺のだよ。朝、出かけるときに玄関で見送ってもらうんだ。','wave']],
 ['MIA',21,'coffee2',[26,14],'奥の席で作曲','あ、いいところに来た！ ちょっとだけ、このメロディー聴いてくれる？',
  ['何を書いてるの？','向こうでMr.Xがカップを置く音、ここまで届くでしょ？ 今度はその後の静けさを曲にしたいの。','think'],
  ['ノートを見せて','ここが駅の音で、この丸がミルクの泡。……あ、それは本物のコーヒーの染み！','guide'],
  ['曲の最後は？','ドアのベルを一回。誰かが帰った音にも、誰かが来た音にも聴こえるのが好きなんだ♪','wave']]
];
const away={};
for(const [id,from,place,pos,activity,hello,...lines] of routes){
 const r=residents[id],to=from+1;
 // 外出中だけ常駐先から外す。日常イベントの進行は独立。
 if(id==='AKARI'||id==='KANA'){
  const base=r.schedule[0];r.schedule=[{...base,to:from},{...base,from:to}];
 }
 r.schedule.push({from,to,place,activity});r.positions[place]=pos;
 away[id]={place,hello,lines};
}
const oldGreeting=greeting,oldResident=activeResident,commands16=renderCommands,map16=el('map').onclick,tile16=tile;
const atShop=()=>here==='garage49'&&time().h===20;
let counter=false;
activeResident=function(){
 if(!atShop()){counter=false;return oldResident()}
 return counter?'KENTA':'GAKU'
};
const outing=id=>away[id]?.place===here&&residentPlace(id)?.place===here;
greeting=function(id){return outing(id)?away[id].hello:oldGreeting(id)};
renderCommands=function(){
 commands16();
 if(eventState||fairyStory)return;
 const id=activeResident(),box=el('commands');
 if(!talking){
  if(atShop()){
   const next=id==='GAKU'?'KENTA':'GAKU';
   box.prepend(button(next==='KENTA'?'店主のKENTAに切り替える':'棚の前のGAKUに切り替える',()=>{
    if(!atShop())return;
    counter=next==='KENTA';syncNPC();
   },'cmd room-action'));
  }
  return;
 }
 if(!outing(id))return;
 box.querySelectorAll('.npc-chat').forEach(b=>b.remove());
 const anchor=box.firstChild;
 for(const [label,text,pose='neutral'] of away[id].lines){
  box.insertBefore(button(label,()=>{
   if(!talking||activeResident()!==id||!outing(id))return;
   setPose(id,pose);say(text,residentName(id));
  },'cmd npc-chat'),anchor)
 }
};
tile=function(id){
 const b=tile16(id);
 if(id==='garage49'&&time().h===20){
  const marker=b.querySelector('.npc-marker');if(marker)marker.textContent='◇ GAKU・KENTA 在席';
 }
 return b
};
const oldOffice=scenes.kandaOffice.desc,oldArchive=scenes.kandaArchive.desc;
Object.defineProperty(scenes.kandaOffice,'desc',{get:()=>time().h===8?'AKARIは駅前広場で聞き込み中。九時に戻る予定です。姉妹のイベントは回想として楽しめます。':oldOffice});
Object.defineProperty(scenes.kandaArchive,'desc',{get:()=>time().h===15?'机の上に「お菓子屋さんまで調査に行きます。四時に戻るね！　KANA」と書いたメモがある。':oldArchive});
el('map').onclick=()=>{
 map16();const m=el('modalContent');
 const panel=document.createElement('section');title(panel,'住人のお出かけ ｜ 日本時間');
 for(const [id,h,place,,activity] of routes){
  const on=time().h===h;
  const b=button((on?'● ':'')+h+'〜'+(h+1)+'時　'+residentName(id)+'　› '+scenes[place].name+'　｜　'+activity,()=>{
   if(!canEnter(place)){openModal('お出かけ案内');note(m,'現在は閉店中です。営業時間は '+hours(scenes[place].gate)+' です。');return}
   closeModal();go(place)
  },'cmd'+(on?' story-action':''));
  b.style.cssText='width:100%;text-align:left;margin:3px 0;white-space:normal;height:auto;padding:11px';
  b.disabled=!canEnter(place);panel.append(b)
 }
 note(panel,'● は今の時間に会える住人です。場所を選ぶと移動します。');
 m.prepend(panel)
};
HOME_CONTENT.news.unshift({date:'2026年12月21日',title:'結彩町の暮らし ｜ 8人のお出かけ',detail:'朝の公園から夜のカフェまで、町で会える8人に新しい会話が加わりました。「街の案内」で時間と行き先をチェック。夜8時の模型店では店主とGAKUを切り替えられます。'});
})();
