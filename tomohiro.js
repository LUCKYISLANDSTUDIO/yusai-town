(()=>{
 const jacket={neutral:"tomohiro-jacket.webp"};
 const walk={neutral:"tomohiro-wave.webp",wave:"tomohiro-wave.webp",shoot:"tomohiro-shoot.webp"};
 const shifts=[
 [10,12,"cafe","撮影の打ち合わせ","おはよう！ 今日はこの町の、昔と今を一枚ずつ並べてみようと思ってさ。","何を撮るの？","青葉写真館の古い写真に、今も残ってる街灯が写ってるんだ。同じ場所を探す手がかりになりそうだろ？","12時から青葉写真館の前にいるよ。古い写真の続きを探しに行こうぜ。"],
 [12,14,"aoba","写真館前で街並みを撮影","よう！ ちょうどいいところに来たな。ガラスに映った通り、見える？","何を撮ってるの？","ショーウィンドウの中に昔の通り、ガラスの上に今の通り。ほら、街灯が一本に重なった！","14時になったら結彩駅の2階ギャラリーへ行くよ。あの街灯、別の写真にも写ってるかな。"],
 [14,16,"gallery","駅のギャラリーで古写真を調査","よっ！ この写真、駅前にまだ時計がなかった頃の一枚だって。","何か見つけた？","ほら、街灯の根元に小さな三日月の飾り。写真館の前で見つけたやつと同じだ。忘れないように、ノートの絵を撮っとこう。","16時からPARUPUNTEビル3階のシアターにいるよ。写真を映像にする順番、考えたいんだ。"],
 [16,18,"cinema","シアターで映像の構成を検討","おっ、隣、空いてるよ。最初の一枚、昔の町と今の町、どっちがいいと思う？","TOMOHIROなら？","今の町から始めるかな。街灯だけ同じ位置に残して、周りが昔の景色に変わっていくんだ。","18時には1階のカフェに戻るよ。写真をテーブルに並べてみるんだ。"],
 [18,20,"cafe","今日の写真選び","お疲れ！ ちょっと見てよ。朝は一枚ずつ選ぶだけのつもりだったのに、テーブルがいっぱいだ。","どの写真に決めた？","最後の一枚は街灯の明かりにしたよ。昔も今も、ここを通る人の帰り道を照らしてるんだな。","20時には帰るよ。また明日、10時にここのカフェで会おう！"]
 ];
 residents.TOMOHIRO={name:"TOMOHIRO",gender:"male",get art(){return here==="aoba"||here==="gallery"?walk:jacket},
 schedule:shifts.map(([from,to,place,activity])=>({from,to,place,activity})),
 positions:{cafe:[26,12],aoba:[72,12],gallery:[24,12],cinema:[74,12]}};
 Object.defineProperty(newResidentChat,"TOMOHIRO",{enumerable:true,configurable:true,get(){
 const [,,,,greet,label,text,next]=shifts.find(([a,b,p])=>p===here&&inShift(time().h,a,b))||shifts[0];
 const outside=residents.TOMOHIRO.art===walk;
 return {greet,topics:[[label,"local"],["写真のコツは？","tip"],["このあとは？","next"]],lines:{
 local:{text,pose:outside?"shoot":"neutral"},
 tip:{text:here==="aoba"?"ガラスの前で半歩だけ横に動いてみて。映り込む景色がすっとずれるよ。":here==="gallery"?"古い写真と見比べるなら、建物の角と道の曲がり目を探すんだ。撮った人がどこに立ってたか、だんだん見えてくるよ。":"写真を二枚並べてみるんだ。同じ場所で誰かを待ってる写真と、誰もいない写真。順番を変えると、出会いにも別れにも見えるだろ？",pose:outside?"shoot":"neutral"},
 next:{text:next,pose:"neutral"}}}
 }});
 HOME_CONTENT.news.unshift({date:"2026年12月20日",title:"TOMOHIROと探す、古い写真の街灯",detail:"10〜12時と18〜20時はビル1階のカフェ、12〜14時は青葉写真館前、14〜16時は結彩駅2階ギャラリー、16〜18時はビル3階のシアターで会えます。"});
})();
