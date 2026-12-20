(()=>{
Object.assign(art,{kandaOut:"kanda-out.png",kandaOffice:"kanda-office.png",kandaArchive:"kanda-archive.png"});
Object.assign(scenes,{
 kandaOut:{name:"神田探偵事務所前",area:"結彩商店街",desc:"23:47 COFFEEのすぐそば。雨上がりの路面に、事務所の灯りが映っている。",look:"扉の向こうで、紙をめくる音がした。",links:[["coffee_out","23:47 COFFEE前へ",23,74],["kandaOffice","事務所に入る",52,55]],indoor:false},
 kandaOffice:{name:"神田探偵事務所",area:"結彩商店街",desc:"姉のAKARIが相談を受け付けている。奥の扉は調査資料室だ。",look:"机の上のメモには「会津」とだけ書かれている。",links:[["kandaOut","事務所を出る",60,87],["kandaArchive","調査資料室へ",80,43]],indoor:true},
 kandaArchive:{name:"調査資料室",area:"神田探偵事務所",desc:"妹のKANAが写真を整理している。机の上には一通の手紙。",look:"城、橋、そして古い旅館。三枚の写真のそばに、白い花を添えた封筒がある。",links:[["kandaOffice","事務所へ戻る",49,88]],indoor:true}
});
scenes.coffee_out.links.push(["kandaOut","神田探偵事務所へ",24,38]);
groups.push(["神田探偵事務所",["kandaOut","kandaOffice","kandaArchive"]]);
const guide=shopGuide;shopGuide=function(){guide();tilegrid(el("modalContent"),["kandaOut"])};
function sister(name,place,activity,art){residents[name]={name,gender:"female",art,schedule:[{from:0,to:24,place,activity}],positions:{[place]:[25,12]}}}
sister("AKARI","kandaOffice","相談受付",Object.fromEntries(["neutral","wave","serious","surprise"].map(p=>[p,"kanda-akari.jpg#"+p])));
sister("KANA","kandaArchive","写真の整理",{neutral:"kanda-kana.jpg",wave:"kanda-kana.jpg"});
newResidentChat.AKARI={greet:"神田探偵事務所へようこそ。姉のAKARIです。今日はどんなご相談かしら？",topics:[["妹さんは？","sister"],["調査中の事件は？","case"],["白い花に心当たりは？","flower"],["おすすめの寄り道は？","coffee"]],lines:{
 sister:{pose:"neutral",text:"KANAなら奥の資料室よ。昔の写真を見始めると、時間を忘れちゃうの。"},
 case:{pose:"serious",text:"会津から手紙が届いたの。差出人の名前が、どこにも書いてなくてね。"},
 flower:{pose:"surprise",text:"えっ、白い花？　……KANAにも聞いてみて。あの子、何か気づいたみたい。"},
 coffee:{pose:"wave",text:"すぐそこの23:47 COFFEEよ。帰りに寄ってみてね。"}}};
newResidentChat.KANA={greet:"やっほー、妹のKANAだよ！　ねえ、この写真、一緒に見てくれる？",topics:[["三枚の写真を見る","photo"],["手紙のことを聞く","letter"]],lines:{
 photo:{pose:"neutral",text:"お城と、橋と、旅館。別々の場所なのに、裏返すと同じ筆跡で「約束」って書いてあるの。"},
 letter:{pose:"neutral",text:"封筒のそばに白い花があるでしょ？　姉さんから伝言を預かってるよ。机の手紙を調べてみて。"}}};
function letter(){const m=openModal("白い花の手紙");title(m,"AKARIからの伝言");note(m,"「その手紙……まだ調査中なの。もう少しだけ待っていてね。」");title(m,"推理アドベンチャー『会津三縁起』");note(m,"会津を舞台に、神田姉妹が追う一つの約束。ゲーム本編は現在開発中です。")}
const cmds=renderCommands,hots=renderHotspots;
renderCommands=function(){cmds();if(here==="kandaArchive"&&!talking)el("commands").append(button("◇ 白い花の手紙を調べる",letter,"cmd story-action"))};
renderHotspots=function(){hots();if(here==="kandaArchive"){const b=button("◇ 白い花の手紙",letter,"hot");b.style.left="78%";b.style.top="72%";el("hotspots").append(b)}};
HOME_CONTENT.news.unshift({date:"2026年12月20日",title:"神田探偵事務所が開きました",detail:"23:47 COFFEEのそばでAKARIとKANAがお待ちしています。資料室で白い花の手紙を探してみてください。"});
})();
