// 11時台はすみれ花店の日常イベント「花を買う理由」に登場。
residents.GAKU={
 name:"GAKU",gender:"male",art:eventGakuArt,
 schedule:[
  {from:10,to:11,place:"sumire_out",activity:"店先で花を選んでいる"},
  {from:12,to:17,place:"cycle",activity:"自転車を見ている"},
  {from:17,to:20,place:"main",activity:"駅前通りを散歩"}
 ],
 positions:{sumire_out:[76,13],cycle:[24,13],main:[77,13]}
};
newResidentChat.GAKU={
 get greet(){return here==="sumire_out"?"おはよう。……ねえ、花を一輪だけ買うのって、変じゃないよね？":here==="cycle"?"やあ、GAKUです。ちょっと聞いていい？　花束って、自転車でどうやって運ぶ？":"こんばんは。駅まで歩くなら、ちょっと一緒に行かない？"},
 topics:[["花の話","flower"],["自転車の話","bike"],["どこに行くの？","plan"],["雑談する","casual"]],
 lines:{
  get flower(){return {text:eventSeen.has("flower")?"見てたの？ ……あのあと、お店の外に出てから、やっと深呼吸できたよ。":here==="sumire_out"?"11時になったら店に入るよ。渡すときの言葉、もう一度だけ練習させて。":"花を選ぶときってさ、相手が笑った顔を思い浮かべるんだ。……誰の顔かは、内緒。",pose:"neutral"}},
  bike:{text:"前かごに入れたら風で花びらが散るかな。……よし、今日は押して帰ろう。",pose:"wave"},
  get plan(){return {text:here==="sumire_out"?"このあと、すみれ花店に行くよ。……目の前なのに、なかなか足が動かなくてさ。":here==="cycle"?"夕方5時まではここにいるよ。それからメインストリートを歩くんだ。":"8時まではこの通りにいるよ。街灯が一つずつ点くところ、好きなんだ。",pose:"wave"}},
  casual:[{text:"背が高いと便利だろって？　花屋の軒先に吊ってある鉢、あれ、ちょうどおでこの高さなんだよ。",pose:"neutral"},{text:"高い棚のものを取るのは任せて。……お礼？　じゃあ、好きな花を一つ教えてよ。",pose:"wave"}]
 }
};
