(()=>{
 const j=residents.JYURI, shop=newResidentChat.JYURI, winter=shopResidentArt.JYURI_WINTER;
 j.schedule=[
  {from:10,to:12,place:"b1",activity:"LIS SHOP案内"},
  {from:12,to:13,place:"shopping",activity:"商店街でラッピングの下見"},
  {from:13,to:15,place:"b1",activity:"LIS SHOP案内"},
  {from:15,to:16,place:"main",activity:"駅前通りで色探し"},
  {from:16,to:20,place:"b1",activity:"LIS SHOP案内"},
  {from:20,to:21,place:"coffee2",activity:"閉店後のコーヒータイム"}
 ];
 Object.assign(j.positions,{shopping:[30,14],main:[76,14],coffee2:[56,14]});
 j.art={neutral:"jyuri-neutral.webp",wave:"jyuri-wave.webp",coffee:"jyuri-coffee.webp",think:"jyuri-think.webp"};
 const outing=(greet,label,answer,next)=>({greet,
 topics:[[label,"local"],["そのマグは？","cup"],["このあとは？","next"],["贈り物の相談","gift"]],
 lines:{local:{text:answer,pose:"think"},cup:{text:"このマグ、ロゴがあなたの方を向いてるでしょう？ 乾杯するたび、向かいの人にも見えるのが好きなの♪",pose:"coffee"},
 next:{text:next,pose:"neutral"},gift:{text:"その人の朝を想像してみて。コーヒーをいれる人？ それとも、トートに本を詰めて出かける人？",pose:"wave"}}});
 const out={
 shopping:outing("あら、いいところに来たわ。ちょっと、リボンの色選びに付き合ってくれる？","何を包むの？","真っ白なマグカップよ。深い緑にしようと思ってたけど、花屋さんの前を通ったら、ひまわり色も捨てがたくて。","13時に地下のLIS SHOPへ戻るわ。リボン、両方持って帰っちゃおうかしら。"),
 main:outing("こんにちは♪ ほら、あの花壇。少し離れて見ると、きれいな縞模様になるの。","何を見つけたの？","花の黄色、葉っぱの緑、レンガの赤。トートの持ち手にこの三色を並べたら、町の景色を持ち歩けると思わない？","16時にはB1のLIS SHOPに戻るわ。忘れないうちに、今の配色をノートに描いておかなくちゃ。"),
 coffee2:outing("今日も一日お疲れさま。お隣、空いてるわよ。少しゆっくりしていかない？","今日はどんな一日？","贈り物を選ぶのに、ずいぶん悩んでいたお客さまがいたの。最後に『自分の分も』って。ふふっ、おそろいね。","21時には帰るわ。明日も10時から、B1のLIS SHOPで待ってるね。")
 };
 const oldGreeting=greeting, oldHint=residentHint;
 Object.defineProperty(shopResidentArt,"JYURI_WINTER",{enumerable:true,configurable:true,get:()=>out[here]?j.art:winter});
 Object.defineProperty(newResidentChat,"JYURI",{enumerable:true,configurable:true,get:()=>out[here]||shop});
 greeting=function(id){return id==="JYURI"&&out[here]?out[here].greet:oldGreeting(id)};
 residentHint=function(id){
 if(["b1","goodsShop","digitalShop"].includes(id)){
 const p=residentPlace("JYURI");
 if(p&&out[p.place])return " JYURIは"+scenes[p.place].name+"にいます。"+(p.to<20?p.to+"時に戻ります。":"");
 }
 return oldHint(id)
 };
 const schedule="B1のLIS SHOPでJYURIに会えるのは10〜12時、13〜15時、16〜20時。12時台は結彩商店街、15時台はメインストリート、20時台は23:47 COFFEEの1階奥にいます。";
 const panel=ROOM_CONTENT.panels.shopGuideB1;
 panel.body=schedule+panel.body.slice(panel.body.indexOf("画像は"));
 HOME_CONTENT.news.unshift({date:"2026年12月20日",title:"JYURIと歩く結彩町、閉店後のコーヒータイム",detail:schedule});
})();
