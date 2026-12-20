// こもれび通り。時刻は既存の日本時間に合わせ、閉店時刻と散歩の終了時刻は含めない。
(()=>{
const street="komorebi",area="こもれび通り";
const stores=[
 {key:"shiori",name:"栞書房",owner:"NORIKO",gender:"female",from:9,to:18,walk:18,point:[16,71],
 front:"金色のイチョウが目印。店先の荷車には、誰かが大切に読んだ本が並ぶ。",
 inside:"窓辺の椅子に木漏れ日が揺れる。カウンターには黄色い栞の赤い本。",
 hello:"いらっしゃい。今日はどんな物語に出会いたいかしら？",
 outside:"今ね、帰り道に読む本を選んでいるの。あそこのベンチで、ひと章だけ。",
 chat:[["赤い本のこと","これは私が小さい頃に書き始めた町の記録よ。最初のページはね、まだ細かったイチョウの絵なの。"],["一冊選んでほしい","背表紙の色で選んでごらんなさい。私はそれで、苦手だった詩が好きになったのよ。"]]},
 {key:"hida",name:"洋食屋ひだまり",owner:"TAKASHI",gender:"male",from:11,to:23,walk:10,point:[34,45],
 front:"太陽の看板の下に、オムライス、ハンバーグ、ナポリタンの見本が並んでいる。",
 inside:"赤いソファと丸いランプ。カウンターの奥でフライパンが軽やかに鳴る。",
 hello:"いらっしゃい。お腹、空かせてきたかい？　窓際の席が空いてるよ。",
 outside:"開店前に通りをひと回り。あの窓に日が差す頃、最初のオムライスを焼くんだ。",
 chat:[["看板料理は？","昔ながらのオムライス。最後のひと口にも卵が残るように、端まできっちり包むんだ。"],["太陽のマークの由来","昔、常連の子がケチャップで太陽を描いてくれてね。絵を覚えてるうちに、看板屋に走ったよ。"]]},
 {key:"sucre",name:"Sucre d'AI",owner:"AI",gender:"female",from:10,to:19,walk:19,point:[67,45],
 front:"赤いさくらんぼの看板。ガラス瓶の中にハートのクッキーが見える。",
 inside:"甘いバターの香り。ガラスケースには、つやつやのさくらんぼタルトが並ぶ。",
 hello:"いらっしゃい♪　焼きたてのクッキー、やっと箱に詰められるくらいに冷めたところよ。",
 outside:"お店を閉めても、袖からバターの香りがするの。ほら、風に乗って届いた？",
 chat:[["ハートのクッキー","型を抜くのは一枚おき。もう一枚にはジャムを塗って、二枚を重ねると赤いハートになるのよ。"],["贈り物の相談","甘いものが好きな方？　それならタルト。遠くの方なら、旅に強いサブレがいいわね。"]]},
 {key:"garage49",name:"HOBBY GARAGE 49",owner:"KENTA",gender:"male",from:11,to:21,walk:21,point:[79,69],
 front:"翼の付いた49の看板。山道を走るオレンジの車の上を、模型の列車が渡る。",
 inside:"天井に銀色の飛行機。作業台のライトがオレンジの49号車を照らしている。",
 hello:"おっ、いらっしゃい！　今日は見るだけ？　じゃ、まず俺の自信作を見てくれよ。",
 outside:"店じまいして、こいつの撮影場所を探してるんだ。夜の石畳だと、本物の車みたいに写るぞ！",
 chat:[["49号車を見せて","ドアの小さな取っ手、見えるか？　針金を曲げて作ったんだ。実はここが一番時間かかったんだよ。"],["模型を始めたい","まず好きな一台を選ぼうぜ。箱を開ける前から、どの色で塗るか悩んでる時間も楽しいぞ。"]]}
];
art[street]="km-komorebi.webp";
const links=[["shopping","結彩商店街へ",56,18],["main","メインストリートへ",50,87]];
scenes[street]={area:"駅前通り",name:area,indoor:false,links,desc:"左手に栞書房と洋食屋ひだまり、右手に模型店とお菓子屋さん。奥の道は結彩商店街に続きます。",look:"イチョウ、太陽、さくらんぼ、翼の49。店主の服にも看板とおそろいの印がある。"};
scenes.main.links.find(l=>l[0]==="shopping").splice(2,2,49,69);
scenes.main.links.push([street,"こもれび通りへ",81,53]);
scenes.main.desc="右手はこもれび通り。左にPARUPUNTEビル、正面には結彩商店街とソングバード公園への道があります。";
scenes.shopping.links.push([street,"こもれび通りへ",49,65]);
scenes.shopping.desc+=" こもれび通りへも歩いて行けます。";
const ids=[street];
for(const s of stores){
 const {key,name,owner,gender,from,to,walk}=s,out=key+"Out",pic="km-"+owner.toLowerCase()+".webp";
 for(const id of [out,key]){art[id]="km-"+id+".webp";ids.push(id)}
 links.push([out,name,...s.point]);
 shops[key]={name,from,to,exit:out};
 scenes[out]={area,name:name+"前",statusShop:key,indoor:false,desc:s.front+" 営業時間は"+hours(key)+"です。",look:s.front,links:[[key,"店内へ",51,58],[street,"こもれび通りへ",50,86]]};
 scenes[key]={area,name,gate:key,indoor:true,desc:s.inside,look:s.inside,links:[[out,"店を出る",76,82],[street,"こもれび通りへ",76,62]]};
 residents[owner]={name:owner,gender,art:{neutral:pic,wave:pic},schedule:[{from,to,place:key,activity:"接客"},{from:walk,to:walk+1,place:street,activity:"散歩"}],positions:{[key]:[29,15],[street]:[50,31]}};
 const topics=s.chat.map(([q],i)=>[q,"shop"+i]);topics.push(["お店と散歩の時間","hours"]);
 const lines={hours:{text:name+"の営業時間は"+hours(key)+"。"+fmtHour(walk)+"〜"+fmtHour(walk+1)+"はこもれび通りを散歩しています。",pose:"neutral"}};
 s.chat.forEach(([,text],i)=>lines["shop"+i]={text,pose:"neutral"});
 newResidentChat[owner]={get greet(){return here===street?s.outside:s.hello},topics,lines};
}
groups.push([area,ids]);
function list(m){title(m,area+"｜店舗と営業時間");guideList(m,stores.map(s=>[s.name+" ・ "+s.owner,shopStatus(s.key)]));tilegrid(m,[street,...stores.map(s=>s.key+"Out")])}
const guide=shopGuide,cmds=renderCommands,map=el("map").onclick;
shopGuide=function(){guide();list(el("modalContent"))};
el("map").onclick=()=>{map();title(el("modalContent"),"メインストリート右手");tilegrid(el("modalContent"),[street])};
renderCommands=function(){cmds();if(here===street&&!talking)el("commands").append(button("◇ 店舗と営業時間",()=>list(openModal(area)),"cmd story-action"))};
HOME_CONTENT.news.unshift({date:"2026年12月20日",title:"こもれび通りが開通しました",detail:"メインストリートの右手から、書店・洋食屋・お菓子屋・模型店へ。散歩中の店主にも出会えます。"});
})();
