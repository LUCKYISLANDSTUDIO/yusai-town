(()=>{
 const turns=[
 [10,12,'cycle','接客','12時から奥の作業スペースだよ。預かってる一台を仕上げるんだ。'],
 [12,14,'cycle2','自転車の整備','14時にメインストリートへ出るよ。試走してくる！'],
 [14,15,'main','試走','15時には店の奥に戻るよ。もう一度だけ、変速の具合を確かめたいんだ。'],
 [15,17,'cycle2','試走後の調整','17時からは店の手前にいるよ。仕上がった自転車を渡すの、楽しみなんだ。'],
 [17,19,'cycle','自転車の引き渡し','19時に店を閉めたら結彩商店街へ。焼きたてのパンに間に合うかな。'],
 [19,20,'shopping','買い物','20時には帰るよ。明日は10時にPARUPUNTE CYCLEで会おう！']
 ];
 residents.MAKOTO={name:'MAKOTO',gender:'male',
 art:{neutral:'makoto-neutral.webp',wave:'makoto-wave.webp',arms:'makoto-arms.webp',wrench:'makoto-wrench.webp'},
 schedule:turns.map(([from,to,place,activity,next])=>({from,to,place,activity,next})),
 positions:{cycle:[24,12],cycle2:[53,11],main:[77,12],shopping:[30,12]}};
 const talk={
 cycle:['いらっしゃい！ PARUPUNTE CYCLEのMAKOTOだよ。今日はどこまで走る？','花を運ぶなら？','さっきから前かごと花束のことばっかり考えてるんだ。……誰に頼まれたかは内緒だよ。','arms'],
 cycle2:['おっ、いいところに来た！ ちょっと耳を貸して。カチッて音、聞こえた？','何の音？','ギアが切り替わる音。さっきまでカチ、カチ……って迷ってたのが、今は一発。気持ちいいだろ？','wrench'],
 main:['よっ！ いま試走の帰り。どこかで小さな音がするんだよなぁ。','音の正体は？','段差を越えるたびにチャリン。……あっ、俺のポケットの小銭だ。降りて押してみても鳴るわけだ！','arms'],
 shopping:['おつかれ！ 今日はもう店じまい。あれ、いい匂いしない？','何を買うの？','あんパンをひとつ。……坂を上ると腹が減るから、坂のぶんでもうひとつ！','wave']
 };
 Object.defineProperty(newResidentChat,'MAKOTO',{enumerable:true,get(){
 const [greet,label,text,pose]=talk[here]||talk.cycle;
 return {greet,topics:[[label,'local'],['その工具は？','tool'],['このあとは？','plan'],['雑談する','casual']],lines:{
 local:{text,pose},tool:{text:'このレンチ、柄の端に小さな傷があるだろ？ 初めて自分の自転車を直した日に落としたんだ。今でもこいつが一番手になじむよ。',pose:'wrench'},
 plan:{text:residentPlace('MAKOTO')?.next||'また店で会おう！',pose:'neutral'},
 casual:[{text:'工具を探してるときって、なんで最初に右手を見ないんだろうな。……ほら、持ってた。',pose:'arms'},{text:'坂道のてっぺんで振り返ってみなよ。結彩駅の屋根まで見えるんだぜ！',pose:'wave'}]}};
 }});
 HOME_CONTENT.news.unshift({date:'2026年12月20日',title:'PARUPUNTE CYCLEでMAKOTOに会おう',detail:'10〜12時と17〜19時は店内、12〜14時と15〜17時は奥の作業スペースへ。14時台はメインストリート、19時台は結彩商店街を歩いています。'});
})();
