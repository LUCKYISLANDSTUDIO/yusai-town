(()=>{
 const c=residents.CHIAKI, indoor=newResidentChat.CHIAKI, winter=shopResidentArt.CHIAKI_WINTER;
 c.schedule=[
  {from:10,to:12,place:"manga",activity:"漫画ラウンジ案内"},
  {from:12,to:13,place:"park",activity:"公園で小鳥の撮影"},
  {from:13,to:15,place:"library",activity:"図書館の整理・案内"},
  {from:15,to:16,place:"exterior",activity:"駅前広場で駅舎の撮影"},
  {from:16,to:20,place:"manga",activity:"漫画ラウンジ案内"}
 ];
 Object.assign(c.positions,{park:[74,14],exterior:[24,14]});
 c.art={neutral:'chiaki-neutral.webp',wave:'chiaki-wave.webp',shoot:'chiaki-shoot.webp',smile:'chiaki-smile.webp'};
 const visit=(greet,shot,tip,next)=>({
  greet,topics:[["何を撮ってるの？","subject"],["撮影のコツは？","tip"],["このあとは？","next"],["撮影さんぽの楽しみは？","walk"]],
  lines:{subject:{text:shot,pose:"shoot"},tip:{text:tip,pose:"smile"},next:{text:next,pose:"neutral"},
   walk:{text:"同じ道を歩いても、ふたりが立ち止まる場所って違うんだよね。今日は何が目に留まった？",pose:"wave"}}
 });
 const walks={
  park:visit("しーっ……あのベンチの背もたれ、見える？ 小さなお客さんが来てるよ。",
   "スズメが一羽、二羽……あっ、三羽目が来た！ 今の、家族写真みたいに撮れたよ♪",
   "鳥を追いかけずに、よく止まる枝を眺めてみて。待ってると、向こうから画面に入ってくれることがあるよ。",
   "13時に2階の図書館へ戻るよ。鳥の図鑑で、さっきの子たちを調べたいんだ。"),
  exterior:visit("あっ、いいところに来た！ レンガの駅舎に、長い影が伸びてるの。ちょっと一緒に見ていく？",
   "駅舎の壁に映る、手を振る人の影だよ。おかえり、かな。それとも、いってらっしゃい、かな。",
   "まず駅舎を一枚。次は足元までカメラを下げて、影だけを一枚。同じ場所なのに、違う物語に見えるよ♪",
   "16時からは2階の漫画ラウンジだよ。さっきの影、漫画の最初のひとコマにしたいな。")
 };
 indoor.lines.secret={text:"お昼は公園入口で小鳥を、15時からは駅前広場で光と影を撮ってるよ。見かけたら声をかけてね♪",pose:"smile"};
 Object.defineProperty(shopResidentArt,"CHIAKI_WINTER",{enumerable:true,configurable:true,get:()=>walks[here]?c.art:winter});
 Object.defineProperty(newResidentChat,"CHIAKI",{enumerable:true,configurable:true,get:()=>walks[here]||indoor});
 const previous=greeting;
 greeting=function(id){return id==="CHIAKI"&&walks[here]?walks[here].greet:previous(id)};
 ROOM_CONTENT.panels.libraryGuide.body="CHIAKIは10〜12時と16〜20時に漫画ラウンジ、13〜15時に図書館で案内します。12時台はソングバード公園入口、15時台は駅前広場で撮影中です。";
 HOME_CONTENT.news.unshift({date:"2026年12月20日",title:"CHIAKIと結彩町で撮影さんぽ",detail:ROOM_CONTENT.panels.libraryGuide.body});
})();
