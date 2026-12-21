(()=>{
 const key='yusai.luckyCoin.v1', amount=50;
 const dialog=document.getElementById('lcWallet');
 const buttons=document.querySelectorAll('.lc-button');
 const today=()=>new Date(Date.now()+9*3600000).toISOString().slice(0,10);
 let state=null;
 let earned='', checked='';
 function display(balance,message){
   const label=balance===null?'お財布':balance.toLocaleString('ja-JP')+' LC';
   for(const b of buttons){
     b.querySelector('span').textContent=label;
     b.querySelector('small').textContent=earned===today()?'本日 +50 LC':'';
     b.setAttribute('aria-label',balance===null?'お財布を確認':'お財布　'+label);
   }
   dialog.querySelector('output').textContent=balance===null?'保存できません':label;
   dialog.querySelector('#lcStatus').textContent=message;
 }
 function sync(item){
   const date=today();
   checked=date;
   try{
     const raw=localStorage.getItem(key);
     let data=raw===null?{balance:0,last:''}:JSON.parse(raw);
     if(raw!==null&&(!Number.isSafeInteger(data.balance)||data.balance<0||typeof data.last!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(data.last)))throw Error();
     if(data.last<date){
       data={...data,balance:data.balance+amount,last:date};
       if(!Number.isSafeInteger(data.balance))throw Error();
       localStorage.setItem(key,JSON.stringify(data));
       earned=date;
     }
     state=data;
     if(item){
       if(!inStore(item.store))return 'お店の営業時間内にご購入ください。';if(item.store==="aobaStudio"&&data.bag?.[item.id])return 'すでに購入済みです。';
       if(data.balance<item.price)return '残高が足りません。';
       const old=data.bag?.[item.id];
       const next={...data,balance:data.balance-item.price,bag:{...data.bag,[item.id]:{count:(old?.count||0)+1,first:old?.first||date}}};
       localStorage.setItem(key,JSON.stringify(next));
       state=data=next;
     }
     display(data.balance,data.last===date?'今日の訪問ボーナス 50 LC を受け取りました。':'最終受取日　'+data.last+'　端末の日付をご確認ください。');
   }catch{
     state=null;earned='';
     display(null,'お財布を読み書きできません。ブラウザの保存設定をご確認ください。');
     return '保存できませんでした。ブラウザの設定をご確認ください。';
   }
 }
 function visit(){
   if(document.hidden)return;
   if(navigator.locks)navigator.locks.request(key,()=>sync()).catch(()=>sync());
   else sync();
 }
 for(const b of buttons)b.onclick=()=>{visit();dialog.showModal()};
 window.addEventListener('storage',e=>{if(e.key===key||e.key===null)visit()});
 window.addEventListener('pageshow',visit);
 document.addEventListener('visibilitychange',visit);
 setInterval(()=>{if(checked!==today())visit()},1000);
 visit();
 const items=[
  {id:'sun',name:'一輪のひまわり',price:50,rank:'★',desc:'青いリボンを結んだ一輪。花びらの先まで、夏の光が残っている。'},
  {id:'luck',name:'四つ葉のクローバー',price:100,rank:'★★',desc:'ハートの形の葉っぱが四枚。すみれ花店の小さな幸運のお守り。'},
  {id:'rose',name:'季節の花束',price:150,rank:'★★',desc:'淡いピンクのバラに、小さな紫と白の花を添えた花束。'},
  {id:'pot',name:'観葉植物',price:300,rank:'★★★',desc:'素焼きの鉢で育ったモンステラ。窓辺に置くと葉の隙間から光がこぼれる。'}
 ];
 const gear=[
 ['strap','カメラストラップ',50,'使うほどに柔らかくなる革のストラップ。','M6 17V9a6 6 0 0 1 12 0v8M4 17h4v4H4zM16 17h4v4h-4z'],
 ['film','フィルム',50,'金色の缶に収めた記念のフィルム。撮影回数に制限はありません。','M3 5h10v15H3zM5 5V3h6v2M13 8h8v10h-8M16 10h.5M19 10h.5M16 16h.5M19 16h.5'],
 ['case','カメラバッグ',150,'仕切りを外せる帆布のバッグ。','M3 7h18v13H3zM8 7V4h8v3M3 12h18M10 11h4v4h-4z'],
 ['stand','三脚',200,'夜景撮影に持ち出したい小型の三脚。','M8 3h8v4H8zM12 7v14M4 21l8-14 8 14M16 5l5 4'],
 ['lens','単焦点レンズ',300,'光をたっぷり取り込む明るい50mm。','M5 4h14v16H5zM5 8h14M5 15h14M8 10v3M12 10v3M16 10v3'],
 ['slr','フィルム一眼レフ',500,'町の撮影スポットが解放されます。温かいセピア仕上げ。フィルム代込み。'],
 ['dslr','デジタル一眼レフ',800,'町の撮影スポットが解放されます。景色をそのまま残せるカラー仕上げ。']
 ].map(([id,name,price,desc,path])=>({id,name,price,desc,path,store:'aobaStudio',rank:'★'.repeat(price>=500?3:price>=150?2:1)}));
 items.push(...gear);
 const shops14={shiori:'栞書房',hida:'洋食屋ひだまり',sucre:"Sucre d’AI",garage49:'HOBBY GARAGE 49',cycle:'PARUPUNTE CYCLE',ruelle:'RUELLE',coffee:'23:47 COFFEE',aobaStudio:'青葉写真館',sumire:'すみれ花店'};
 const atlas={lens:'c5',slr:'c3',dslr:'c4',case:'c7',stand:'c8',strap:'c6'};
 const extra=[
 ['shiori','ginkgo','イチョウの装丁本',100,'d0','金の葉が光る、結彩町の小さな物語。'],
 ['shiori','map','結彩町の古地図',150,'c0','駅ができる前の川筋が、細い藍色で残っている。'],
 ['shiori','novel','推理小説『月夜の鍵』',50,'c1','鍵はひとつ。開いた扉は三つ。'],
 ['shiori','old','郷土史の古書',200,'c2','ページの間に昔の路面電車の切符が挟まっている。'],
 ['hida','omelet','特製オムライス',50,'d1','ふわとろ卵に、仕上げは赤いケチャップ。'],
 ['hida','steak','洋食屋のハンバーグ',75,'b6','じっくり煮込んだデミグラスソース。'],
 ['hida','pasta','鉄板ナポリタン',50,'b7','玉ねぎを甘く炒めた懐かしい味。'],
 ['hida','shrimp','海老フライ',75,'b8','揚げたての衣にレモンをきゅっと。'],
 ['sucre','tart','さくらんぼタルト',50,'d2','お店のマークと同じ、真っ赤なさくらんぼ。'],
 ['sucre','cookie','ハートクッキー',25,'b3','ハートの窓からジャムがのぞく。'],
 ['sucre','cake','いちごショート',50,'b4','生クリームの上に大粒のいちご。'],
 ['sucre','pudding','自家製プリン',25,'b5','ちょっぴりほろ苦いカラメル。'],
 ['garage49','car','オレンジの49号車',300,'d3','KENTAが細部まで仕上げた一台。'],
 ['garage49','robot','ロボットプラモ',150,'a4','青と白のオリジナル機。小さな部品から組み立てよう。'],
 ['garage49','bear','くまのぬいぐるみ',50,'a3','赤い蝶ネクタイが自慢のふわふわのくま。'],
 ['garage49','bunny','うさぎチャーム',50,'a5','小さな耳が揺れる、バッグのおとも。'],
 ['cycle','tool','整備用レンチ',50,'a0','手になじむ赤いグリップ。'],
 ['cycle','ring','チェーンリング',150,'a1','銀色に輝く自転車のパーツ。'],
 ['cycle','helmet','サイクルヘルメット',100,'a2','さわやかな青緑のヘルメット。'],
 ['ruelle','shoes','レトロスニーカー',100,'a6','赤と白の街歩き用スニーカー。'],
 ['ruelle','jacket','革ジャケット',250,'a7','着るほど体になじむ一着。'],
 ['ruelle','watch','アンティーク懐中時計',150,'a8','真鍮の蓋の奥から小さな針の音がする。'],
 ['coffee','black','ブレンドコーヒー',25,'b0','お店の灯りのように温かい深煎り。'],
 ['coffee','latte','カフェラテ',50,'b1','ミルクで白いハートを描いた一杯。'],
 ['coffee','matcha','抹茶ラテ',50,'b2','氷の向こうで抹茶とミルクが重なる。']
 ];
 for(const [store,id,name,price,cell,desc] of extra){
   atlas[id]=cell;items.push({store,id,name,price,desc,rank:'★'.repeat(price>=150?3:price>=75?2:1),meal:['coffee','hida','sucre'].includes(store)});
 }
 const replies={
 Y0SH1T3RU:['また積みプラが増える……いや、これは今夜組むよ！','うわっ、これで明日の朝、約束の木を撮りに行こう！','ありがとう！ 制作の合間にひと息つくよ。','ありがとう！ これ、次の作品のヒントになりそうだ。'],
 KOBA:['おおっ！ 今ちょうど腹減ってたんだよ！','甘いもんは別腹だよな。もうひとつ食えそうだ！','助かる！ ちょうど休憩にしようと思ってたんだ。','俺に？ 照れるなあ。ありがとな！'],
 LiSA:['わぁ！ お仕事が終わったらいただくね♪','わぁ！ 受付に飾ってもいい？ ありがとう♪','ひと息つけそう。ありがとう♪','私に選んでくれたの？ 大事にするね。'],
 CHIAKI:['えっ、嬉しい！ 食べる前に写真撮っていい？','窓辺の光にぴったり！ 花びらまで撮りたいな。','差し入れありがとう！ ちょっと休憩しようっと。','ありがとう！ 今日の一枚に残しておくね。'],
 JYURI:['ふふっ、私の好みを分かってるじゃない♡','お店が華やぐわ。いちばん目立つところに飾るね。','ありがとう。ゆっくり味わうわね。','私に？ ふふっ、嬉しいわ。'],
 MIA:['この香り、大好き！ 曲の続きを思いつきそう♪','わあ、カフェで過ごす時間って幸せだね！','ありがとう！ 次の曲を聴きながらいただくね。','私に？ ふふっ、なんだか元気が出るね！'],
 GAKU:['……俺に？ いいのか？ ……ありがとう。大事にするよ。','きれいだな。帰りに花瓶も探してみるよ。','ありがとう。いただきます。','選んでくれたんだな。ありがとな。'],
 MAKOTO:['この握り心地！ すぐ試してもいいか？','おっ、いいパーツだ！ 次の整備が楽しみだな。','作業の後にいただくよ！','サンキュー！ 作業場に持っていくよ。'],
 KAEDE:['えっ、この資料どこで見つけたの？ 早速、調べてみます！','今夜は読書で夜更かししちゃいそう。','本を閉じて少し休みますね。ありがとう。','ありがとう。旅の記録に書いておきますね。'],
 SUMIRE:['あら、これ……うちのお花じゃない？ ふふっ、ありがとう♡','可愛い！ お店の小窓に飾ろうかしら。','お茶の時間にぴったりね。ありがとう。','私のために？ 優しいのね。'],
 RUI:['いいセンスしてるな。明日はこれで決まりだ。','この細工、いいなあ。コーデの主役にしよう。','気が利くね。いただくよ。','ありがとう。店に来る楽しみが増えたよ。'],
 MRX:['ほう……いい香りだ。今夜は私が淹れてもらう番か。','この音、昔の店を思い出すよ。大切にしよう。','ありがたくいただこう。','これはどうも。次に会うのが楽しみだ。'],
 TOMOHIRO:['このカメラで町の朝を撮ってみたかったんだ！','これ、探してたんだ！ 次の撮影に持っていくよ。','撮影帰りにうれしいな！','ありがとう！ 次に会ったら写真を見せるよ。'],
 TAIGA:['最高！ さっそく履いて駅前まで走ってくる！','うわっ、かっこいい！ 机のど真ん中に飾るよ！','やった、いただきます！','おっ、ありがと！ また町で会おうな！'],
 AKARI:['この香りで頭が冴えそう。もう一度、資料を見てみるわ。','今夜中に謎を解いてみせるわ。楽しみ！','休憩にちょうどいいわ。ありがとう。','ありがとう。事務所に持って帰るわね。'],
 KANA:['やったぁ！ お姉ちゃんにも一口あげようっと！','可愛いっ！ ずっとそばに置いておくね。','わーい、いただきます！','覚えててくれたの？ ありがとね！']
 };
 const sweets='tart cookie cake pudding', flowers='sun rose', cute='bear bunny', coffee='black latte', camera='slr dslr';
 const likes={
  Y0SH1T3RU:['robot',camera],KOBA:['omelet steak pasta shrimp',sweets],LiSA:[sweets,flowers],CHIAKI:[sweets,flowers],JYURI:[sweets,flowers],
  MIA:['black','latte matcha'],GAKU:['bear',flowers],MAKOTO:['tool','ring helmet'],KAEDE:['map old','novel ginkgo'],SUMIRE:[flowers+' luck pot',cute],
  RUI:['jacket shoes','watch bunny'],MRX:[coffee,'watch'],TOMOHIRO:[camera,'strap film case stand lens'],TAIGA:['shoes','robot car'],AKARI:[coffee,'novel'],KANA:[sweets,cute]
 };
 function fav(who,i){return likes[who].findIndex(ids=>ids.split(' ').includes(i.id))}
 function label14(who){return who==='MRX'?'Mr.X':who}
 function panel14(title,i){
   el('bagTitle').textContent=title;body.replaceChildren();
   if(i)body.append(art(i));
   if(!bag.open)bag.showModal();
   bag.scrollTop=body.scrollTop=0;bag.querySelector('header button').focus({preventScroll:true});
 }
 function msg14(text,cls='description'){const p=document.createElement('p');p.textContent=text;p.className=cls;body.append(p)}
 function act14(label,fn,style=''){body.append(button(label,fn,'bag-action '+style))}
 // 進行度は画面に表示しない。LC・持ち物と一緒に一度で保存。
 const voices={
 Y0SH1T3RU:['また来てくれたんだ！','机、半分空けといたよ。','まだ誰にも見せてないんだけど、見てくれる？','君の意見、いちばんに聞きたくてさ。','次の一枚も、君と一緒に撮りたいんだ。','最初の一枚','一日かけて撮った写真、結局いちばん好きなのは準備中の一枚なんだ。','机の端、君が置いていったものが写ってる。これ、君にも一枚。'],
 KOBA:['よっ、また会ったな！','隣、空けてあるぞ。','ちょうど二人分あるんだ。','腹減ってなくても寄ってけよ。','一緒に食べる相手がいると、うまさが違うんだよな。','大盛りの秘密','ここの大盛り、昔は一人でぺろっと食えたんだ。','今日は皿を二枚もらった。ほら、でっかい方がお前の分な。'],
 LiSA:['あっ、今日も会えた♪','ちょっとおしゃべりしよっか！','来てくれる気がしてたんだ。','今日は敬語、お休みしていい？','あなたの顔を見ると、私まで帰ってきた気分になるの。','裏返しの名札','受付の名札、裏に小さな星が描いてあるの。','緊張したときに見るお守り。あなたの分も描いたよ♪'],
 CHIAKI:['あっ、見つけた！','一緒に撮りに行かない？','今日の一枚、先に見せるね。','最近、あなたの目線でも景色を探すんだ。','あなたと歩いた道、光まで覚えてるよ。','余白の理由','この写真、右側だけぽっかり空いてるでしょ？','そこ、あなたが立つところ。今度はタイマーで一緒に撮ろう！'],
 JYURI:['ふふっ、また会ったわね。','今日はどんな一日だった？','お茶をいれようと思ってたの。','あなたの前では、少し肩の力が抜けるわ。','何も話さない時間まで楽しいの、あなたといると。','結び目','私ね、蝶結びを一回で決められた日は、いいことがあるの。','今日は一回で結べたわ。ほらね、あなたが来た。'],
 MIA:['あっ、来てくれたんだ♪','さっきの曲、一緒に聴こっか。','新しいフレーズが浮かんだよ。','足音だけでわかっちゃった。','君が来ると、この町の音がちゃんと音楽になるの。','休符の向こう','新曲に、四拍だけ何も弾かないところを作ったよ。','そこで手をたたいてみて。ほら、これでふたりの曲だよ♪'],
 GAKU:['……よう。また会ったな。','少し、歩くか？','話したいことがあったんだ。','……お前には言ってもいいかな。','うまく言えないけどさ。お前がいると、ほっとする。','小さな椅子','余った板で、小さな椅子を作ったんだ。……笑うなよ。','くまが座るのにぴったりだろ？ 今度、作り方を教えるよ。'],
 MAKOTO:['よっ、調子どう？','いい道、見つけたぞ。','今度の休み、一緒に走ろうぜ。','お前のペース、もうわかるよ。','どこまで行っても、帰り道は一緒がいいな。','寄り道の地図','最短ルートの地図に、赤い線を一本足してみた。','遠回りだけど、ここだけ坂の向こうに町がぜんぶ見えるんだ。'],
 KAEDE:['またお会いできましたね。','一緒に調べてみませんか？','あなたに読んでほしい一節があるの。','今日は研究の話、少しお休みしましょ。','いつか、この町の記録に二人のことも書きたいな。','名前のない道','古地図の余白に細い道を見つけたの。名前はなかったわ。','誰かとまた歩きたい道だったから、私の地図には印をつけたの。'],
 SUMIRE:['今日もいい日ですね。','一緒に花を見ませんか？','あなたに見せたい花があるんです。','足音で顔を上げる癖がついちゃった。','あなたと迎える季節が、毎年楽しみになりました。','最初のつぼみ','種をまいたとき、何色が咲くか当てっこしたくなったんです。','つぼみが開くまで、私の答えはこの封筒の中。あなたは何色だと思う？'],
 RUI:['お、顔なじみだな。','ちょっと聞いてくれるか？','お前ならどうするか、考えてた。','遠慮はいらないよ、いつもどおりで。','何年たっても、こうして笑ってたいもんだ。','左のポケット','この上着、左のポケットだけ少し深いんだ。','手紙を折らずに入れたくてね。ほら、これがお前の分。'],
 MRX:['いらっしゃい。今夜も会えたね。','いつもの席だよ。','ちょうど湯が沸いたところだ。','君が来ると、つい昔話が長くなる。','君と過ごす一杯の時間が、私には大切でね。','一客のカップ','戸棚の奥に、ずっと使わずにいた一客があってね。','特別な日を待つより、友人が来た日に使うほうがいいと思ったんだ。'],
 TOMOHIRO:['よっ、元気か？','面白い場所を見つけたんだ。','ちょっと一枚、選んでくれよ。','お前が選ぶ写真、だいたいわかってきたぞ。','何十年か先も同じ場所で撮ろうな。','二枚の裏書き','同じ街灯を撮った二枚、裏に日付を書いてみた。','三枚目の日付は空欄だ。一緒に撮りに行く日までな。'],
 TAIGA:['やっほー！','一緒に見に行こうよ！','今日、いいことあったんだ！','失敗した話も聞いてくれる？','君が笑ってくれたら、何度だって挑戦できそう！','ゴールの先','やっと自己ベストが出たんだ！ でも止まるの忘れちゃって。','気づいたら君に報告しに走ってた。そこまで測ればよかったな！'],
 AKARI:['また会いましたね。','少し話せるかしら？','あなたの推理も聞かせて。','あなたには隠し事ができないわね。','背中を預けられる人がいるって、心強いわ。','最後の一行','報告書の最後の一行だけ、まだ空いているの。','「協力者」の欄よ。あなたの名前、私の隣に書いていい？'],
 KANA:['あっ、また会えた！','今日は何してたの？','ねえねえ、聞いて！','内緒の話、ひとつ増やそっか。','うれしいことがあるとね、真っ先に君を探しちゃう。','秘密の暗号','手帳に丸が二つ並んでるの、何の日かわかる？','一緒におやつを食べたい日！ 来週もいっぱい丸をつけちゃった。']
 };
 const thresholds=[0,30,80,150,300,500];
 const level17=v=>thresholds.filter(t=>v>=t).length-1;
 const special17={
 'GAKU:bear':'……もらったぬいぐるみ、玄関に飾ったよ。帰ってきたとき、なんか嬉しくてさ。',
 'KOBA:omelet':'あのオムライス、最後のひと口まで卵がふわふわだったぞ！',
 'MIA:latte':'あのラテのハート、曲のノートに描いちゃった♪',
 'Y0SH1T3RU:robot':'あのプラモ、ちゃんと組んだよ！ 今、机の上でポーズ決めてる。'
 };
 function bond17(data,id){
   const saved=data.bonds17?.[id];
   if(saved)return {...saved};
   const last=data.gifts14?.find(x=>x.who===id);
   return {points:0,lastGift:last?.id,giftDay:last?.date}
 }
 function save17(data,id,b){
   data.bonds17={...data.bonds17,[id]:b};
   localStorage.setItem(key,JSON.stringify(data));state=data
 }
 function gain17(b,n){b.points=Math.min(500,b.points+n)}
 function note17(id,b){
   const i=items.find(x=>x.id===b.lastGift);
   if(!i||!b.giftDay||b.giftDay>=today())return '';
   return special17[id+':'+i.id]||('この前の「'+i.name+'」、'+(i.meal?'おいしかったよ。':'大切にしてるよ。')+'ありがとう！')
 }
 function locked17(fn){return navigator.locks?navigator.locks.request(key,fn):fn()}
 async function chat17(id){
   let line;
   try{line=await locked17(()=>{
     sync();if(!state)return '';
     const b=bond17(state,id),day=today();
     if(b.chatDay>=day)return '';
     const memory=note17(id,b);
     b.chatDay=day;gain17(b,1);
     const text=memory&&b.thanked!==b.giftDay?memory:voices[id][level17(b.points)-1];
     if(memory)b.thanked=b.giftDay;
     save17({...state},id,b);
     return text
   })}catch{return}
   if(line&&talking&&activeResident()===id&&!eventState&&!fairyStory&&el('message').textContent===greeting(id))say(line,residentName(id))
 }
 const originalTalk=startTalk;
 startTalk=function(){
   const before=talking;originalTalk();
   const id=activeResident();
   if(!before&&talking&&voices[id]&&!eventState&&!fairyStory)chat17(id)
 };
 el('npc').onclick=startTalk;
 function letter17(id){
   const v=voices[id];panel14(label14(id)+' からの手紙');
   msg14(v[5],'item-name');msg14('「'+v[6]+'」');
   act14('続きを読む',()=>{
    panel14(v[5]);msg14('「'+v[6]+v[7]+'」','item-name');msg14('— '+label14(id));
    act14('手紙をしまう',async e=>{
     const btn=e.currentTarget;btn.disabled=true;
     try{await locked17(()=>{
      sync();if(!state)throw Error();
      const b=bond17(state,id);if(b.letter||b.points<80)return;
      b.letter=today();gain17(b,5);save17({...state},id,b)
     });if(bag.open)mail17()}catch{btn.disabled=false;msg14('保存できませんでした。もう一度お試しください。')}
    },'primary')
   },'primary')
 }
 function mailbox17(){return Object.keys(voices).filter(id=>bond17(state,id).points>=80)}
 function mail17(){
   panel14('住人からの手紙');for(const id of mailbox17())act14((bond17(state,id).letter?'':'新着　')+label14(id)+' ｜ '+voices[id][5],()=>letter17(id));
   act14('持ち物に戻る',()=>show())
 }

 const sent17='今日はもう贈りました。差し入れを含め、同じ人には日本時間で1日1回です。';
 function choose14(i){
   panel14('贈る相手を選ぶ');
   msg14(i.name+'　｜　♡ は大好きな品。町のどこにいても届けられます。','summary');
   msg14('差し入れと合わせて、ひとりに1日1回まで。');
   const grid=document.createElement('div');grid.className='bag-grid';body.append(grid);
   for(const who of Object.keys(likes)){
     const love=fav(who,i)>=0;
     const sent=bond17(state,who).giftDay>=today();
     const pick=button((love?'♡ ':'')+label14(who)+(sent?'・済':''),()=>confirm14(i,who),'bag-action '+(love&&!sent?'primary':''));
     if(sent){pick.disabled=true;pick.style.opacity='.55'}
     grid.append(pick)
   }
   act14('戻る',()=>show(i.meal?i.store:false,i))
 }
 // 店内での食事は決済後に再生。演出中は保存データを変更しない。
 const recipes18={
  black:['最初のひと口は、そのままで。冷めると、少しだけ甘くなるよ。','深い苦みのあとに、ほんのりと木の実の香りが残る。'],
  latte:['今夜は少し、ミルクを多めにしておきましたよ。','白いハートがゆっくりほどける。甘い泡の向こうに、コーヒーの香り。'],
  matcha:['氷をひと回し。この緑と白が混ざるところが、私は好きでね。','氷がからんと鳴った。ひんやりしたミルクのあとから、お茶のほろ苦さが追いかけてくる。'],
  omelet:['熱いうちに食べてくれよ。今日は卵の焼き加減が最高なんだ！','スプーンを入れると卵がふわっと開いた。中から、甘酸っぱいチキンライスの湯気が立つ。'],
  steak:['ソースが残ったら、隅のじゃがいもですくってみな。','ナイフを入れたとたん、肉汁とデミグラスが混ざり合った。最後のひと口は、じゃがいもで。'],
  pasta:['耳でも味わってくれ。鉄板がまだ歌ってるぞ。','端の麺が少しだけカリッとしている。玉ねぎの甘さに、ケチャップの香ばしい匂い。'],
  shrimp:['衣の音、聞こえるかい？ レモンは二本目に取っとくといいぞ。','サクッと軽い音。ぷりっとした海老に、レモンの香りが弾けた。'],
  tart:['今日はね、ちょっと大きなさくらんぼを乗せておいたの。ふふっ♪','赤い実がぷちっと弾ける。カスタードの甘さと、ほろほろのタルトが重なった。'],
  cookie:['窓のところだけ、ジャムをもうひとさじ。ハートが透けて見えるでしょ？','さくり。バターの香りの中から、少し酸っぱいジャムが顔を出した。'],
  cake:['てっぺんのいちご、先に食べる派？ 私はね、最後まで取っておくの。','クリームがすっと溶けた。スポンジの間にも、もう一枚いちごが隠れていた。'],
  pudding:['底のカラメルまで、ひとさじですくってみてね。','スプーンの上でぷるんと揺れた。やさしい卵の甘さを、焦がした砂糖がきゅっと引き締める。']
 };
 const tables18={
  hida:['TAKASHI','neutral','KOBA','neutral','おっ！ うまそうなの食ってんなぁ！ 俺、隣いい？','同じの頼もうっと。……あのさ、ひと口くれって顔、してた？','二つの皿が空になるまで、KOBAの話は途切れなかった。'],
  sucre:['AI','neutral','CHIAKI','smile','わぁ、窓からの光がきれい！ ここ、一緒に座っていい？','お皿の影、さくらんぼみたい。あっ、写真はいいや。今は一緒に食べよ♪','お皿を下げたあとも、ふたりで窓辺の影を探して笑った。'],
  coffee:['MRX','coffee','MIA','wave','ねえ、隣いい？ 窓際の席、雨の日も晴れの日も音が違うんだ。','ほら、スプーンとカップで三拍子。……ふふ、Mr.Xまでリズムに乗ってる♪','MIAが小さく口ずさんだメロディーが、帰り道まで耳に残った。']
 };
 let audio18,output18,quiet18=false;
 try{quiet18=localStorage.getItem('yusai.meal.mute')==='1'}catch{}
 function prepare18(){
  if(quiet18)return;
  try{
   const Engine=window.AudioContext||window.webkitAudioContext;if(!Engine)return;
   if(!audio18){audio18=new Engine();output18=audio18.createGain();output18.connect(audio18.destination)}
   output18.gain.value=1;audio18.resume().catch(()=>{})
  }catch{}
 }
 function sound18(kind){
  if(quiet18||!output18)return;
  try{
   const c=audio18;
   function play(hz,delay,len,vol,noise=false){
    const t=c.currentTime+delay,g=c.createGain();let src;
    if(noise){
     const buf=c.createBuffer(1,Math.ceil(c.sampleRate*len),c.sampleRate),v=buf.getChannelData(0);
     for(let j=0;j<v.length;j++)v[j]=(Math.random()*2-1)*(.42+.58*Math.random());
     src=c.createBufferSource();src.buffer=buf;const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=hz;src.connect(f);f.connect(g)
    }else{src=c.createOscillator();src.frequency.value=hz;src.connect(g)}
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.006);
    g.gain.exponentialRampToValueAtTime(.0001,t+len);g.connect(output18);src.start(t);src.stop(t+len+.01)
   }
   if(kind==='hida'){play(3300,0,1.5,.15,true);for(let n=0;n<10;n++)play(2100+n*170,n*.067,.066,.09,true)}
   if(kind==='coffee'){play(260,0,.16,.09);play(1230,.04,.23,.042);play(1845,.16,.28,.02)}
   if(kind==='sucre'){play(830,0,.34,.033);play(1245,.11,.48,.026);play(1660,.22,.44,.016)}
   if(kind==='ice'){play(1470,0,.31,.034);play(1970,.075,.36,.027)}
   if(kind==='bite')play(1560,0,.18,.08,true);
   if(kind==='sip')play(660,0,.38,.07,true);
   if(kind==='door'){play(880,0,.4,.035);play(1109,.095,.5,.03)}
  }catch{}
 }
 function mute18(){
  const caption=()=>quiet18?'効果音 OFF':'効果音 ON';
  const b=button(caption(),()=>{
   quiet18=!quiet18;
   try{localStorage.setItem('yusai.meal.mute',quiet18?'1':'0')}catch{}
   if(output18)output18.gain.value=quiet18?0:1;
   if(!quiet18){prepare18();sound18('ice')}
   b.textContent=caption()
  },'meal-mute');body.append(b)
 }
 function dine18(i,preview=false){
  const [host,hpose,friend,fpose,ask,reply,together]=tables18[i.store];
  const [intro,taste]=recipes18[i.id],cafe=i.store==='coffee',ice=i.id==='matcha',night=time().h>=17||time().h<6;
  const visit=!preview&&Math.random()<.30;
  function part(tag,cls,parent,txt=''){
   const n=document.createElement(tag);n.className=cls;n.textContent=txt;parent.append(n);return n
  }
  function frame(speaker,pose,text,step){
   panel14(preview?'試し見 ｜ '+i.name:i.name);
   const stage=part('div','table18 '+i.store+(night?' night':''),body);
   const bg=part('img','back18',stage);bg.alt='';bg.src=getArt(i.store);
   part('div','wood18',stage);
   const dish=art(i);dish.className+=' plate18';stage.append(dish);
   if(ice||i.store==='sucre'){
    for(let n=0;n<3;n++)part('span','shine18 s'+n,stage,'✦')
   }else for(let n=0;n<3;n++)part('span','steam18 s'+n,stage);
   part('span','place18',stage,shops14[i.store]);
   const card=part('div','card18',body);
   if(speaker){
    const portrait=part('div','face18',card),img=part('img','',portrait);
    const pics=residents[speaker].art;img.alt='';img.src=pics[pose]||pics.neutral
   }
   const copy=part('div','copy18',card);part('strong','',copy,speaker?label14(speaker):step);
   part('div','',copy,text);
  }
  function finish(shared){
   frame(null,null,shared?together:taste,'ごちそうさま');
   msg14(preview?'見本です。LCは使っていません。':'お支払い済み　'+i.price+' LC　｜　残高 '+state.balance+' LC','summary');
   act14('メニューに戻る',()=>show(i.store),'primary');act14('閉じる',()=>bag.close())
  }
  function invite(){
   sound18('door');frame(friend,fpose,ask);
   act14('どうぞ、一緒に！',()=>{
    frame(friend,fpose,reply);act14('一緒にごちそうさま',()=>finish(true),'primary')
   },'primary');
   act14('今日はひとりで',()=>finish(false))
  }
  frame(host,hpose,intro);sound18(ice?'ice':i.store);
  act14(cafe?'ひと口飲む':'いただきます',()=>{
   sound18(cafe?'sip':'bite');
   if(!visit)return finish(false);
   frame(null,null,taste,'おいしいひととき');act14('誰かが席に近づいてきた',invite,'primary')
  },'primary');
  mute18();
  act14(preview?'商品に戻る':'演出をスキップ',()=>preview?show(i.store,i):finish(false))
 }

 function confirm14(i,who){
   panel14(who?label14(who)+' への贈り物':'店内でいただく',i);
   msg14(i.name,'item-name');
   if(who){
     const b=bond17(state,who);
     if(b.giftDay>=today()){msg14(sent17);act14('戻る',()=>show(i.meal?i.store:false,i));return}
     if(b.lastGift===i.id)msg14('前回と同じ品です。今回はふたりの距離に変化はありません。','receipt')
   }
   msg14(i.meal?'お支払い '+i.price+' LC　｜　注文後 '+(state.balance-i.price)+' LC':'持ち物から1つ渡します。残り '+((state.bag?.[i.id]?.count||1)-1)+' 個','summary');
   if(['slr','dslr'].includes(i.id))msg14('渡すとこのカメラは再購入するまで使えません。撮った写真は残ります。');
   if(i.meal&&!who)mute18();
   act14(who?(i.meal?'注文して差し入れする':'プレゼントを渡す'):'注文を確定する',e=>give14(i,who,e.currentTarget),'primary');
   act14('やめる',()=>show(i.meal?i.store:false,i));
 }
 async function give14(i,who,btn){
   if(busy||!btn.isConnected||btn.disabled)return;
   busy=true;btn.disabled=true;
   if(i.meal&&!who)prepare18();
   function run(){
     if(who==="Y0SH1T3RU"&&(!talking||activeResident()!==who))return "また会えたときに渡そう。";
     sync();if(!state)return '保存できません。';
     const data={...state,bag:{...state.bag}};
     if(i.meal){
       if(!inStore(i.store))return '営業時間内にご注文ください。';
       if(data.balance<i.price)return '残高が足りません。';
       data.balance-=i.price;
     }else{
       const old=data.bag[i.id];if(!who||!old?.count)return '持ち物をご確認ください。';
       if(old.count===1)delete data.bag[i.id];else data.bag[i.id]={...old,count:old.count-1};
     }
     if(who){
       const b=bond17(data,who),day=today();
       if(b.giftDay>=day)return sent17;
       gain17(b,b.lastGift===i.id?0:fav(who,i)>=0?3:1);
       b.giftDay=day;b.lastGift=i.id;
       data.gifts14=[{who,id:i.id,date:day,voice:voices[who][level17(b.points)-1]||''},...(data.gifts14||[])].slice(0,20);
       save17(data,who,b)
     }else{localStorage.setItem(key,JSON.stringify(data));state=data}
     display(data.balance,'本日の訪問ボーナスは受け取り済みです。');
   }
   let error;
   try{error=navigator.locks?await navigator.locks.request(key,run):run()}catch{error='保存できませんでした。'}finally{busy=false}
   if(!bag.open)return;
   if(error){show(false,null,error);return}
   if(i.meal&&!who){dine18(i);return}
   panel14(label14(who),i);
   answer14(who,i,state.gifts14[0]);
   if(who&&bond17(state,who).points>=80&&!bond17(state,who).letter)act14('手紙が届いています',mail17);
   msg14('残高　'+state.balance+' LC','summary');
   if(i.meal)act14('メニューに戻る',()=>show(i.store));
   act14('町に戻る',()=>bag.close(),'primary');
 }
 function answer14(who,i,r){
   const f=fav(who,i);if(r?.voice)msg14(r.voice);
   msg14((f>=0?'♥ 大好き！　':'')+i.name,'receipt');
   msg14('「'+replies[who][f<0?(i.meal?2:3):f]+'」','item-name')
 }
 function log14(){
   panel14('贈り物の記録');msg14('最近の20件　｜　名前を選ぶと返事を読み返せます。');
   for(const r of state.gifts14){
     const i=items.find(t=>t.id===r.id);if(!i||!likes[r.who])continue;
     act14(r.date.slice(5)+'　'+label14(r.who)+'　'+i.name,()=>{panel14(label14(r.who),i);answer14(r.who,i,r);
     const follow=note17(r.who,{lastGift:i.id,giftDay:r.date});
     if(follow)msg14('後日のお便り　「'+follow+'」','receipt');
     act14('記録に戻る',log14)})
   }
   act14('持ち物に戻る',()=>show())
 }
 function hand14(who){
   sync();if(!state)return show();
   panel14(label14(who)+' に渡す');
   if(bond17(state,who).giftDay>=today()){msg14(sent17);act14('閉じる',()=>bag.close());return}
   const choices=items.filter(i=>state.bag?.[i.id]);
   msg14(choices.length?'♡ は大好きな品。渡す品を選んでください。':'バッグは空です。お店で贈り物を選んでみましょう。');
   for(const i of choices)act14((fav(who,i)>=0?'♡ ':'')+i.name+' × '+state.bag[i.id].count,()=>confirm14(i,who));
   act14('閉じる',()=>bag.close())
 }

 const spots=['aoba','exterior','main','shopping','komorebi','park','parkview'];
 const bag=el('bag'),body=el('bagBody');
 const inStore=(id='sumire')=>!el('townShell').hidden&&scenes[here]?.gate===id&&shopOpen(id);
 let busy=false;
 function show(shop=false,item=null,note=''){
   el('bagTitle').textContent=shop?shops14[shop===true?'sumire':shop]:'持ち物';
   body.replaceChildren();
   function line(str,cls=''){
    const p=document.createElement('p');p.textContent=str;p.className=cls;body.append(p);
   }
   function action(label,fn,cls=''){
    const b=button(label,fn,'bag-action '+cls);body.append(b);return b;
   }
   if(!state)line('お財布を読み込めません。保存設定をご確認ください。');
   else{
    const owned=items.filter(i=>state.bag?.[i.id]);
    line('所持金　'+state.balance.toLocaleString('ja-JP')+' LC　｜　収集　'+owned.length+' / '+items.filter(x=>!x.meal).length,'summary');
    if(note)line(note,'receipt');
    if(item){
     const record=state.bag?.[item.id];
     body.append(art(item));
     line(item.name,'item-name');
     if(item.meal)line('店内限定　'+item.price+' LC');else line('レア度 '+item.rank+'　所持数 '+(record?.count||0));
     if(record)line('初回入手日　'+record.first.replaceAll('-','/'));
     line(item.desc,'description');
     if(shop){
      if(item.store==="aobaStudio"&&record)line('購入済みです。');else if(!inStore(item.store))line(shops14[item.store||'sumire']+'の営業時間内に店内でお求めください。');
      else if(state.balance<item.price)line('あと '+(item.price-state.balance)+' LC で購入できます。');
      else if(item.meal){
       action(item.store==='coffee'?'店内で飲む':'店内で食べる',()=>confirm14(item,null));
       action('住人に差し入れする',()=>choose14(item),'primary')
      }else{
       line('購入後の残高　'+(state.balance-item.price)+' LC');
       action(item.price+' LC で1つ購入する',async e=>{
        if(busy)return;
        busy=true;e.currentTarget.disabled=true;
        let msg;
        try{msg=navigator.locks?await navigator.locks.request(key,()=>sync(item)):sync(item)}
        catch{msg='購入できませんでした。残高をご確認ください。'}
        finally{busy=false}
        if(bag.open)show(msg?shop:false,item,msg||item.name+'をバッグに入れました。');
       },'primary');
      }
     }
     if(shop&&item.meal){
       action('飲食演出を試し見（無料）',()=>{prepare18();dine18(item,true)});
       line('見本は相席なし。注文時の効果音は切り替えられます。','description');mute18()
     }
     if(!shop&&record)action('プレゼントする',()=>choose14(item),'primary');
     action(shop?'商品一覧に戻る':'持ち物一覧に戻る',()=>show(shop));
     if(!shop&&inStore(item.store))action('買い物を続ける',()=>show(item.store||true));
    }else{
     if(!shop&&!owned.length)line('バッグは空です。結彩商店街のすみれ花店で、最初の一輪を選んでみませんか？');
     const grid=document.createElement('div');grid.className='bag-grid';body.append(grid);
     for(const i of shop?items.filter(x=>(x.store||true)===shop):owned){
      const b=button(i.name,()=>show(shop,i),'bag-tile');
      b.prepend(art(i));const tag=document.createElement('span');
      tag.textContent=shop?i.price+' LC':'× '+state.bag[i.id].count;b.append(tag);grid.append(b);
     }
     if(!shop&&mailbox17().length)action((mailbox17().some(id=>!bond17(state,id).letter)?'新着 ｜ ':'')+'住人からの手紙',mail17,'primary');
     if(!shop&&state.gifts14?.length)action('贈り物の記録',log14);
     if(!shop)action('撮影・思い出アルバム',()=>photoMenu());
     if(shop)action('持ち物を見る',()=>show());else{
       action('お店と商品を見る',()=>{panel14('町のお店');msg14('購入は各店舗の営業時間内にどうぞ。');for(const [id,name] of Object.entries(shops14))act14(name+'　'+hours(id),()=>show(id==='sumire'?true:id));act14('持ち物に戻る',()=>show())});
     }
    }
   }
   if(!bag.open)bag.showModal();
   bag.scrollTop=0;bag.querySelector('header button').focus({preventScroll:true});
 }
 function photoMenu(message=''){
   sync();if(!state){show();return}
   el('bagTitle').textContent='結彩町の思い出アルバム';
   body.replaceChildren();
   const line=(txt,cls='description')=>{const p=document.createElement('p');p.className=cls;p.textContent=txt;body.append(p)};
   const action=(label,fn)=>body.append(button(label,fn,'bag-action'));
   const photos=state.photos||{},count=Object.values(photos).filter(v=>!v.printed).length;
   if(message)line(message,'receipt');
   line('現像済み '+(Object.keys(photos).length-count)+' / '+spots.length+'　｜　未現像 '+count,'summary');
   if(count){
    if(inStore('aobaStudio'))action('未現像の写真をすべて現像する（無料）',()=>processPhoto('print'));
    else line('結彩商店街の青葉写真館で無料現像できます（9〜23時）。');
   }
   if(spots.includes(here)&&!photos[here]){
    const place=here;
    if(place==='aoba')action('店主のカメラで体験撮影（無料）',()=>processPhoto(place,'loan'));
    for(const id of ['slr','dslr'])if(state.bag?.[id])action((id==='slr'?'セピア':'カラー')+'で撮影',()=>processPhoto(place,id));
   }
   line('町の背景を各地点1枚ずつ記録します。青葉写真館前では無料体験、ほかの6か所は一眼レフを購入すると撮影できます。');
   for(const place of spots){
    const p=photos[place],name=scenes[place].name;
    if(!p?.printed){line(name+'　'+(p?'現像待ち':'未撮影'));continue}
    const img=document.createElement('img');img.src=getArt(place);img.alt=name;
    img.style.cssText='width:100%;display:block;border:6px solid ivory;border-radius:3px;'+(p.mode==='slr'?'filter:sepia(.8)':'');
    body.append(img);line(name+'　'+p.date+'　'+(p.mode==='slr'?'セピア':'カラー'),'receipt');
   }
   action('持ち物に戻る',()=>show());
   if(!bag.open)bag.showModal();bag.scrollTop=0;
 }
 async function processPhoto(place,mode){
   if(busy)return;busy=true;
   const run=()=>{
    if(sync()||!state)return '保存設定をご確認ください。';
    const photos={...state.photos};
    if(place==='print'){
     if(!inStore('aobaStudio'))return '現像は青葉写真館の営業時間内にどうぞ。';
     for(const p of Object.values(photos))p.printed=true;
    }else{
     if(place!==here||!spots.includes(place)||photos[place])return '撮影場所と記録を確認してください。';
     if(mode==='loan'?place!=='aoba':!state.bag?.[mode])return 'カメラが必要です。';
     photos[place]={date:today(),mode,printed:false};
    }
    localStorage.setItem(key,JSON.stringify({...state,photos}));
    return place==='print'?'現像ができました。大切な一枚になりましたね。':'撮影しました。青葉写真館で現像しましょう。';
   };
   let msg;try{msg=navigator.locks?await navigator.locks.request(key,run):run()}catch{msg='保存できませんでした。'}finally{busy=false}
   if(bag.open)photoMenu(msg);
 }
 function art(i){
   if(atlas[i.id]){
    const cell=atlas[i.id],n='abcd'.indexOf(cell[0])*9+Number(cell[1]);
    const a=document.createElement('div');a.className='flower-art';
    a.style.backgroundImage='url("gifts14.webp")';a.style.backgroundSize='600% 600%';
    a.style.backgroundPosition=(n%6*20)+'% '+(Math.floor(n/6)*20)+'%';return a;
   }
   if(i.store){
    const icon=document.createElement('div');
    icon.style.cssText='background:radial-gradient(#355c51,#132b29);color:#f7d397;padding:18px;text-align:center;border-radius:10px;margin:0 auto 8px';
    icon.innerHTML='<svg aria-hidden="true" width="74" height="66" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"><path d="'+(i.path||'M2 7h5l2-3h6l2 3h5v13H2z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M18 10h1')+'"/>'+(i.id==='slr'?'<path d="M2 10h5M17 10h5"/>':'')+'</svg>';
    return icon;
   }
   const a=document.createElement('div');a.className='flower-art';
   a.style.backgroundPosition=['left top','right top','left bottom','right bottom'][items.indexOf(i)];return a;
 }
 function openBag(shop){sync();show(shop)}
 document.querySelectorAll('.bag-toggle').forEach(b=>b.onclick=()=>openBag(false));
 const commands=el('commands');
 function offer(){
   if(!eventState&&!fairyStory&&!el('townShell').hidden){
    const store=scenes[here]?.gate,who=activeResident();
    if(!talking&&shops14[store]&&store!=='sumire'&&store!=='aobaStudio'&&inStore(store)&&!commands.querySelector('.shop14'))
     commands.prepend(button(['coffee','sucre','hida'].includes(store)?'メニュー・差し入れ':'商品を見る',()=>openBag(store),'cmd room-action shop14'));
    if(talking&&likes[who]&&!commands.querySelector('.give14'))commands.prepend(button('プレゼントを渡す',()=>hand14(who),'cmd room-action give14'));
   }
   if(!talking&&!eventState&&!fairyStory&&!commands.querySelector('.photo-offer')){
    if(inStore('aobaStudio'))commands.prepend(button('カメラ・機材を買う',()=>openBag('aobaStudio'),'cmd room-action photo-offer'),button('現像・アルバム',()=>photoMenu(),'cmd room-action photo-offer'));
    else if(spots.includes(here))commands.append(button('撮影・アルバム',()=>photoMenu(),'cmd room-action photo-offer'));
   }
   if(inStore()&&!talking&&!eventState&&!commands.querySelector('.buy-flower'))
    commands.prepend(button('✿ 花を買う',()=>openBag(true),'cmd room-action buy-flower'));
 }
 new MutationObserver(offer).observe(commands,{childList:true});
 offer();
})();
