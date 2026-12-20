(()=>{
 const id="aobaStudio",name="青葉写真館";
 art[id]="aoba-studio.webp";
 shops[id]={name,from:9,to:23,exit:"aoba"};
 scenes.aoba.statusShop=id;
 scenes.aoba.look="古い家族写真の横に、町歩きの体験撮影の案内がある。ここで撮った一枚は店内で無料で現像できる。";
 scenes.aoba.desc="青葉写真館の前では、カメラを持っていなくても一枚撮影できます。現像受付は9時から23時まで。";
 scenes.aoba.links.unshift([id,"青葉写真館に入る",38,62]);
 scenes[id]={name,area:"結彩商店街",indoor:true,gate:id,desc:"木の床に午後の光が差し込む。",look:"右手に交換レンズの並ぶガラスケース、奥には現像受付。左の撮影室に古い蛇腹カメラがある。",links:[["aoba","店を出る",78,86]]};
 groups.find(([,list])=>list.includes("aoba"))[1].splice(2,0,id);
 residents.AOBA={name:"写真館の店主",gender:"male",art:{neutral:"aoba-owner.webp",wave:"aoba-owner.webp"},schedule:[{from:9,to:23,place:id,activity:"撮影と現像"}],positions:{[id]:[31,15]}};
 newResidentChat.AOBA={greet:"いらっしゃい。写真を撮るのは好きかい？　店の前で撮った一枚、ここで現像していくといいよ。",topics:[["町で写真を撮るには？","walk"],["愛用のカメラは？","camera"],["古い家族写真の話","family"]],lines:{
 walk:{text:"店の前なら私のカメラを貸そう。自分の一台があれば、駅前や公園でも撮れるよ。現像はいつでも無料だよ。"},
 camera:{text:"この銀色の一眼レフさ。子どもたちがシャッターの音を面白がってね。二枚目はみんな、いい顔になるんだ。"},
 family:{text:"この椅子に座って七五三を撮った子が、今度は自分の子を連れてきてね。椅子の傷まで覚えていたよ。"}
 }};
 const guide=guideList;
 guideList=function(m,rows){guide(m,rows.map(r=>r[0]===name?[name,shopStatus(id)]:r))};
 HOME_CONTENT.news.unshift({date:"2026年12月20日",title:"青葉写真館で、町の一枚を残そう",detail:"結彩商店街の青葉写真館前で無料の体験撮影。店内で現像すると、持ち物から思い出アルバムを開けます。"});
})();
