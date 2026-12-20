// TAIGAの町歩きと、場所ごとに変わる三択クイズ
(()=>{
 const stops=[
 [10,11,"exterior","駅前で待ち合わせ","おはよう、TAIGAだよ！ まずは肩慣らし。後ろの駅舎、何でできてる？",["石","レンガ","丸太"],1,"赤茶色のレンガだよ。ひとつだけ色が違うと、隠しスイッチに見えない？","11時からビル4階のレトロゲーム開発室にいるよ。"],
 [11,13,"gameLab","レトロゲームに挑戦","やっほー！ 銀さんとナナさんがおやつをキャッチするゲーム、初級で動かすのはどっちの子？",["銀さん","ナナさん","ふたり同時"],1,"初級のGAME Aはナナさん。4列で練習してから銀さんの5列に挑戦だ！","13時にソングバード公園の入口でひと休みするよ。"],
 [13,15,"park","公園でひと休み","ここで一問！ この公園のシンボルになってる大きな桜、みんな何て呼んでる？",["約束の木","時計の木","秘密の木"],0,"約束の木だよ。ここで待ち合わせたら、遠くからでもすぐ見つけられそうだよね。","15時にPARUPUNTEビル4階のレトロゲーム開発室へ戻るよ。"],
 [15,19,"gameLab","ゲームの記録に挑戦","よっ、TAIGAだよ！ ここにあるゲームの中で、CHIAKIがカメラを構えてるのはどれ？",["TOWER JUMP","PARUPUNTE ESCAPE","CAMERA PANIC"],2,"『CAMERA PANIC』だよ。さっき、シャッターを押す瞬間に自分まで片目をつぶってた！","19時には結彩駅1階のコンコースにいるよ。"],
 [19,20,"concourse","駅で帰り支度","お疲れ！ 帰る前に最後の一問。この駅の2階で町の昔の写真を見られる場所は？",["シアター","ギャラリー","図書館"],1,"2階のギャラリーだよ。TOMOHIROが古い写真の中から、街灯を見つけたんだって！","20時には帰るよ。また明日、10時に駅前広場で会おう！"]
 ];
 residents.TAIGA={name:"TAIGA",gender:"male",art:{neutral:"taiga.webp",wave:"taiga.webp"},
 schedule:stops.map(([from,to,place,activity])=>({from,to,place,activity})),
 positions:{exterior:[24,13],gameLab:[51,13],park:[74,13],concourse:[24,13]}};
 Object.defineProperty(newResidentChat,"TAIGA",{enumerable:true,configurable:true,get(){
 const [,,,,greet,choices,correct,answer,next]=stops.find(([a,b,p])=>p===here&&inShift(time().h,a,b))||stops[0];
 const line=text=>({text,pose:"neutral"});
 const topics=choices.map((label,i)=>[label,"choice"+i]);
 const lines={next:line(next),repeat:line(greet)};
 topics.forEach(([,key],i)=>{lines[key]=line(i===correct?"正解！ "+answer:"惜しい！ もう一回選んでみて。"+greet)});
 topics.push(["問題をもう一度","repeat"],["このあとは？","next"]);
 return {greet,topics,lines}
 }});
 HOME_CONTENT.news.unshift({date:"2026年12月20日",title:"TAIGAの結彩町クイズに挑戦！",detail:"10〜11時は駅前広場、11〜13時と15〜19時はビル4階のLIS RETRO GAME LAB、13〜15時はソングバード公園入口、19〜20時は結彩駅1階コンコースへ。時間に合わせて問題が変わります。"});
})();
