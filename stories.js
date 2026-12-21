// 結彩町・日常イベント集。各話は左から交互に発話。行末の指定は左、右の表情。
(()=>{
const pairs=[
 ["entrance",10,12,"LiSA","JYURI",[
  ["ribbon1","私の分は？",[
   ["ねえJYURI、受付にお菓子の箱が届いてるよ。","tablet"],["開けてみて。リボン、私が結んだの。","tablet","wave"],
   ["ハートのクッキー！ ……あれ、ひとつしかないよ？","sweet"],["うん。昨日、最後の一枚を私にくれた人の分。","sweet","neutral"],
   ["あれは半分こしたかったのに、丸ごと食べちゃうんだもん。","neutral","think"],["……今日は先に割っておくわね。","sweet","wave"]]],
  ["ribbon2","ほどけない結び目",[
   ["お返しの箱、うまく結べなくて。ちょっと手、貸して？","wave"],["ここを指で押さえるの。……ずいぶん小さな箱ね。","neutral","think"],
   ["中身、当ててみて。","sweet"],["指輪？　え、私、心の準備が……。","sweet","think"],
   ["昨日のクッキーの、あなたの半分。","sweet","neutral"],["それ、今ここで私に包装させてるの？","sweet","wave"]]],
  ["ribbon3","ふたりの休憩札",[
   ["今日の差し入れ、ちゃんと二枚あるよ！","sweet"],["でも私が地下に戻ったら、またひとりで食べるんでしょ？","neutral","think"],
   ["だから受付の当番表、見て。","tablet"],["『十一時、JYURIと二人で味見。所要時間、三分』","tablet","think"],
   ["三分じゃ短いかな？","neutral"],["短いわ。昨日の続きも話すんだから。","sweet","coffee"]]]
 ]],
 ["aoba",12,14,"CHIAKI","TOMOHIRO",[
  ["photo1","一歩も動かずに",[
   ["写真対決しようよ！ ここから一歩も動かずに、町でいちばん遠いものを撮るの。","wave"],["よし、向こうの山のてっぺん。そっちは？","neutral","shoot"],
   ["はい、七十年前の駅前。","smile","wave"],["それ、ショーウィンドウの古写真じゃん！","smile"],
   ["時間だって遠いでしょ？","shoot"],["参った。……でも、そのガラス、もう少し右を見て。","smile","shoot"]]],
  ["photo2","三日月を重ねて",[
   ["あっ、古写真の街灯と、ガラスに映った今の街灯！","shoot"],["根元の三日月、同じだろ？ あとちょっとで重なるんだ。","smile","shoot"],
   ["私の位置からだと、ぴったりだよ。","shoot"],["え、どこ？ ……あっ、動いちゃった。","smile","wave"],
   ["一歩動いたから、私の二勝目ね！","wave"],["いいよ、負けで。それより今の一枚、撮れた？","smile","shoot"]]],
  ["photo3","写りこんだ優勝者",[
   ["現像してもらったよ。三日月の真ん中、拡大してみて。","smile"],["……俺？ すごい顔でしゃがんでる。","neutral","wave"],
   ["その隣で、私も同じ顔してる。","smile"],["七十年前の二人も、こっち見て笑ってるな。","smile","shoot"],
   ["タイトルは『引き分け』にしよっか。","wave"],["賛成。次の七十年、ここに飾ってもらおうぜ。","smile","wave"]]]
 ]],
 ["coffee",20,2,"MIA","MRX",[
  ["night1","注文は、三拍子",[
   ["今の、もう一回お願いできますか？","think","coffee"],["おかわりかい？ まだ一口も飲んでいないよ。","think","think"],
   ["カップを置いて、スプーンが二回。コト、チン、チンって。","guide","coffee"],["こうかな。コト、チン、チン。","neutral","coffee"],
   ["それ！ ずっと探してた曲の出だし！","wave"],["では私は、食器担当ということで。","wave","serious"]]],
  ["night2","足りない一音",[
   ["あの三拍子、録音してきたんです。でも、お店で聴くのと違って。","think"],["窓際の席で聴いてごらん。","think","wave"],
   ["コト、チン、チン……あっ、低い音がする。","guide","coffee"],["駅を出た列車が、橋を渡る音だよ。","neutral","serious"],
   ["もう一度録りたいな。次の列車は？","think"],["今のが最終だ。明日も同じ席を空けておこう。","wave","coffee"]]],
  ["night3","23時47分のクレジット",[
   ["完成しました！ 曲名は『窓際の指定席』です。","wave"],["ほう。作曲、MIA。低音、最終列車。……私は？","neutral","think"],
   ["最後まで聴いてください。","guide"],["……『では私は、食器担当ということで』。これ、私の声じゃないか。","neutral","serious"],
   ["ここ、残してもいいですか？","think"],["条件がひとつ。次の曲では、ミルも弾かせてくれ。","wave","coffee"]]]
 ]],

 ["sumire",11,12,"GAKU","SUMIRE",[
  ["flower2","意外な花言葉",[
   ["この白い花、花言葉は？"],["どの本で調べるかで、少し違うんですよ。","neutral","product"],
   ["じゃあ、SUMIREさんの辞書だと？"],["『明日も寄ってね』です。","neutral","smile"],
   ["……それ、一本ください。","wave","smile"],["はい。明日の分は、取っておきますね。","wave","product"]]],
  ["flower3","不器用な優しさ",[
   ["その下の棚、ちょっと空けてもいい？"],["えっ、そこ、昨日からぐらぐらしてて……。"],
   ["うん。だから今日は、これを持ってきた。"],["木の板？　ぴったり！　いつ測ったんですか？","neutral","smile"],
   ["昨日、花を選んでるふりして。"],["ふふっ。じゃあ今日は、本当に選んでいってくださいね。私のおごりです。","wave","product"]]]
 ]],
 ["kandaOffice",0,24,"AKARI","KANA",[
  ["sisters1","姉妹喧嘩",[
   ["KANA、私の机、また片づけたでしょ。","serious"],["うん。書類は日付順、写真は場所ごと。完璧！"],
   ["あの山、左から順に事件の時系列だったのよ。","serious"],["……じゃあ、一番上の出前のチラシは？"],
   ["今日のお昼。最優先案件よ。","neutral"],["了解。仲直りのしるしに、あたしも同じの頼むね。","wave"]]],
  ["sisters2","消えたプリン",[
   ["冷蔵庫から私のプリンが消えたわ。","serious"],["名探偵さん、まずは最後に見た時刻をどうぞ。"],
   ["昨夜の十一時。報告書を書きながら……。"],["その報告書、最後のページ読んでみて。"],
   ["『追記。次はカラメル多めを買うこと』……私の字だわ。","surprise"],["事件解決！　で、今朝から疑われてた妹に何個買ってくれる？","wave"]]],
  ["sisters3","新しい依頼",[
   ["今朝の郵便、これで全部？"],["あと一通。宛名が『あの日、橋の上にいた人へ』だって。"],
   ["……どうしてうちに？","surprise"],["裏に小さく、うちの住所が書いてあるの。ほら、この消印。"],
   ["会津……。KANA、あの橋の写真を出して。","serious"],["うん。資料室に来て。写真の裏も見てほしいんだ。","serious"]]]
 ]],
 ["cycle2",15,17,"MAKOTO","TAIGA",[
  ["bike1","パンク修理",[
   ["穴、見つかったぞ。水の中で泡が出てるだろ？","wrench"],["ほんとだ！　……反対側からも出てるよ？"],
   ["一度に二か所か。段差に乗り上げた？","arms"],["なんで分かったの！？　昨日、駅前でガツンって。"],
   ["タイヤは正直なんだよ。さ、今度は自分で貼ってみな。","wave"],["よーし。今日から俺も、泡の読める男になる！"]]],
  ["bike2","魔改造計画",[
   ["で、今日は何を付けたいんだ？","arms"],["ペダルをこぐと、風が顔に当たる扇風機！"],
   ["……ちょっと表を一周してこい。"],["ただいま！　今日、向かい風すごいね。"],
   ["で、扇風機は？","arms"],["……今度は向かい風を止めるやつ、作れる？","wave"]]],
  ["bike3","試乗の悲劇",[
   ["試乗どうだった？　例のキュッて音、まだするか？","wrench"],["うん。しかも降りて押してても鳴るんだ。"],
   ["自転車、そこに置いて。三歩だけ歩いてみて。","arms"],["キュッ、キュッ、キュッ……あれ！？"],
   ["犯人は右のスニーカーだな。","wave"],["二時間も付き合わせてごめん……。靴屋さん、紹介して。"]]]
 ]]
];
for(const [scene,from,to,left,right,list] of pairs){
 for(const [id,title,script] of list)townEvents.push({id,title,scene,from,to,left,right,lines:script.map(([text,a="neutral",b="neutral"],i)=>[i%2?right:left,text,a,b])});
}
const key="yusai.stories.v1",order=new Map();
try{for(const id of JSON.parse(localStorage.getItem(key)||"[]")){
 const e=townEvents.find(x=>x.id===id);if(e){order.set(e.scene,id);eventSeen.add(id)}
}}catch{}
availableEvent=function(place=here,h=time().h){
 const pool=townEvents.filter(e=>e.scene===place&&inShift(h,e.from,e.to));
 if(!pool.length||!canEnter(place,h))return null;
 return pool[(pool.findIndex(e=>e.id===order.get(place))+1)%pool.length];
};
const finish=finishEvent;
finishEvent=function(done=false,quiet=false){
 if(done&&eventState){
  const e=eventState.event;order.set(e.scene,e.id);
  eventSeen.delete(e.id);eventSeen.add(e.id);
  try{localStorage.setItem(key,JSON.stringify([...eventSeen]))}catch{}
 }
 finish(done,quiet);
};
showEventLine=function(){
 if(!eventState)return;
 const {event:e,index:i}=eventState,[who,text,a,b]=e.lines[i];
 el("eventTitle").textContent="日常イベント｜"+e.title;
 el("eventProgress").textContent=(i+1)+" / "+e.lines.length;
 function cast(side,img,id,pose){
  const box=el(side),pic=el(img),art=residents[id].art;
  box.className="event-person "+(side==="eventLeft"?"gaku":"sumire")+" npc-"+id.toLowerCase()+((who===id||who==="案内")?" speaking":"");
  box.querySelector("span").textContent=pic.alt=residents[id].name||id;
  box.querySelector("span").style.color=residents[id].gender==="female"?"#ffd1e3":"#bce4ff";
  const path=art[pose]||art.neutral;
  if(pic.getAttribute("src")!==path)pic.src=path;
 }
 cast("eventLeft","eventGaku",e.left||"GAKU",a);
 cast("eventRight","eventSumire",e.right||"SUMIRE",b);
 say(text,residents[who]?.name||who);renderCommands();
};
HOME_CONTENT.news.unshift({date:"2026年12月21日",title:"住人ふたりの日常、新たに9話。全6組・18話",detail:"10〜12時はビル1F受付でLiSAとJYURI、12〜14時は青葉写真館前でCHIAKIとTOMOHIRO、20〜翌2時は23:47 COFFEEでMIAとMr.Xに会えます。すみれ花店は11〜12時、サイクルの作業スペースは15〜17時、神田探偵事務所は終日。ダイレクト移動の◇が目印。各組3話、最後まで見ると次の話へ進みます。"});
})();
