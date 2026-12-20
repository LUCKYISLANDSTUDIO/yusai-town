// KAEDEの町歩き。既存の住人・会話システムの日本時間を使用。
(()=>{
 const k=residents.KAEDE, lab=newResidentChat.KAEDE, winter=shopResidentArt.KAEDE_WINTER;
 k.schedule=[
  {from:10,to:13,place:"kaede",activity:"研究所の案内"},
  {from:13,to:15,place:"sumire2",activity:"花にまつわる聞き取り"},
  {from:15,to:16,place:"shopping",activity:"商店街の看板を撮影"},
  {from:16,to:17,place:"kaede2",activity:"資料整理"},
  {from:17,to:18,place:"kaede",activity:"研究所の案内"},
  {from:18,to:19,place:"coffee2",activity:"調査ノートの整理"},
  {from:19,to:20,place:"kaede",activity:"研究所の案内"}
 ];
 Object.assign(k.positions,{sumire2:[74,18],shopping:[32,14],coffee2:[55,18]});
 const visit=(greet,topic,answer,entry,next)=>({
  greet,topics:[[topic,"local"],["調査ノートを見せて","read"],["このあとは？","next"]],
  lines:{local:{text:answer,pose:"explain"},read:{text:entry,pose:"read"},next:{text:next,pose:"neutral"}}
 });
 const walks={
  sumire2:visit("こんにちは！ この花、あなたの家では何て呼んでいました？",
   "花の名前を調べてるの？","ええ。図鑑の名前と、おばあちゃんが教えてくれた呼び名。両方を一緒に書き残したいんです。",
   "「ひまわり。背くらべの花」……小さい頃、毎朝ひまわりと背くらべしていた方のお話です。かわいいでしょう？",
   "15時からは商店街へ。ずっと気になっていた看板を撮りに行きます。"),
  shopping:visit("あ、こんにちは！ ちょっと上を見てください。あの看板、文字が二重に見えませんか？",
   "看板のどこを見てるの？","塗り直した文字の下に、昔の屋号がうっすら残っているんです。日が斜めに当たると、ほら！",
   "「午後三時、看板に古い文字。次はお店の人に読み方を聞くこと」……写真だけじゃ、読み方までは分かりませんからね。",
   "16時に2階の資料室へ戻ります。昔の写真にも、この看板が写っているかもしれません。"),
  coffee2:visit("こんばんは。ここの奥の席、ノートを広げるのにちょうどいいんですよ。少しお話ししませんか？",
   "今日は何を書いてるの？","町で聞いた音をメモしているんです。ドアのベル、豆をひく音……ここにいると、つい手が止まっちゃいますね。",
   "「カップを置く音が二つ。少し間があって、笑い声」……どんな話をしてたのか、想像が膨らみませんか？",
   "19時には研究所へ戻ります。その前に、もう一杯だけ……。")
 };
 Object.defineProperty(shopResidentArt,"KAEDE_WINTER",{configurable:true,enumerable:true,get:()=>walks[here]?k.art:winter});
 Object.defineProperty(newResidentChat,"KAEDE",{configurable:true,enumerable:true,get:()=>walks[here]||lab});
 HOME_CONTENT.news.unshift({date:"2026年12月20日",title:"町歩き中のKAEDEに会おう",detail:"13〜15時はすみれ花店の1階奥、15〜16時は結彩商店街、18〜19時は23:47 COFFEEの1階奥へ。話しかけると調査ノートを見せてくれます。"});
})();
