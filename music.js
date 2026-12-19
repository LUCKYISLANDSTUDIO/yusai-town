// LIS original audio from the earlier LIS MUSIC STATION archive.
// One persistent HTMLAudioElement is shared between the official homepage and town.
const MUSIC_TRACKS=[
  {title:"The Last Frame",source:"music-audio-last-frame.mp3",duration:"4:53"},
  {title:"OUT OF CONTROL1",source:"music-audio-out-of-control.mp3",duration:"4:01"},
  {title:"When You Call My Name",artist:"Y0SH1T3RU",source:"music-audio-when-you-call-my-name.mp3",duration:"6:44",art:"music-art-when-you-call-my-name.jpg"}
];
const stationAudio=el("stationAudio"),musicDock=el("musicDock");
let activeTrack=-1,musicShuffle=false,musicRepeat=0,musicPlayed=new Set(),musicHistory=[],musicPanel=null,musicRequest=0;
function musicStatus(text){el("dockStatus").textContent=text;if(musicPanel&&document.contains(musicPanel.status))musicPanel.status.textContent=text}
function syncMusicPanel(){
 if(!musicPanel||!document.contains(musicPanel.root))return;
 const track=MUSIC_TRACKS[activeTrack];
 musicPanel.current.textContent=track?track.title:"聴きたい楽曲を選んでください";
 musicPanel.status.textContent=el("dockStatus").textContent||"";
 musicPanel.toggle.textContent=activeTrack>=0&&!stationAudio.paused?"一時停止":"再生";
 musicPanel.shuffle.textContent=musicShuffle?"シャッフル ON":"シャッフル OFF";
 musicPanel.shuffle.setAttribute("aria-pressed",String(musicShuffle));
 musicPanel.repeat.textContent=["リピート OFF","全曲リピート","1曲リピート"][musicRepeat];
 for(const [i,row] of musicPanel.rows.entries()){
   row.className="music-track"+(activeTrack===i?" selected":"");
   row.setAttribute("aria-current",activeTrack===i?"true":"false");
 }
 musicPanel.art.hidden=!track?.art;
 if(track?.art)musicPanel.art.src=track.art;
}
function playCurrent(){
 if(activeTrack<0)return selectMusicTrack(0);
 const request=++musicRequest;
 musicStatus("再生準備中…");
 try{const result=stationAudio.play();if(result&&result.catch)result.catch(()=>{if(request===musicRequest){musicStatus("再生できませんでした。音源または再生ボタンを確認してください。");syncMusicPanel()}})}
 catch(e){if(request===musicRequest)musicStatus("再生できませんでした。")}
}
function selectMusicTrack(index,{record=true,resetHistory=false}={}){
 if(!Number.isInteger(index)||!MUSIC_TRACKS[index])return false;
 if(resetHistory){musicPlayed.clear();musicHistory=[]}
 if(record&&activeTrack>=0&&activeTrack!==index)musicHistory.push(activeTrack);
 const track=MUSIC_TRACKS[index];
 if(activeTrack!==index||!stationAudio.getAttribute("src")){
   activeTrack=index;stationAudio.src=track.source;
 }else if(stationAudio.ended)stationAudio.currentTime=0;
 musicPlayed.add(index);
 el("dockTrack").textContent=track.title;
 musicDock.hidden=false;document.body?.classList.add("music-dock-visible");
 syncMusicPanel();playCurrent();return true;
}
function toggleMusic(){
 if(activeTrack<0)return selectMusicTrack(0,{resetHistory:true});
 if(stationAudio.paused)playCurrent();else{musicRequest++;stationAudio.pause();musicStatus("一時停止");syncMusicPanel()}
}
function advanceMusic(manual=false){
 if(activeTrack<0)return selectMusicTrack(0,{resetHistory:true});
 if(!manual&&musicRepeat===2){stationAudio.currentTime=0;playCurrent();return true}
 let next;
 if(musicShuffle){
   let remain=MUSIC_TRACKS.map((_,i)=>i).filter(i=>!musicPlayed.has(i));
   if(!remain.length){
     if(!manual&&musicRepeat===0){musicStatus("プレイリストの再生が終了しました");syncMusicPanel();return false}
     musicPlayed=new Set([activeTrack]);remain=MUSIC_TRACKS.map((_,i)=>i).filter(i=>i!==activeTrack);
   }
   next=remain.length?remain[Math.floor(Math.random()*remain.length)]:activeTrack;
 }else{
   next=activeTrack+1;
   if(next>=MUSIC_TRACKS.length){
     if(!manual&&musicRepeat===0){musicStatus("プレイリストの再生が終了しました");syncMusicPanel();return false}
     next=0;
   }
 }
 return selectMusicTrack(next);
}
function previousMusic(){
 if(activeTrack<0)return selectMusicTrack(0,{resetHistory:true});
 if(stationAudio.currentTime>3){stationAudio.currentTime=0;playCurrent();return true}
 const prev=musicHistory.length?musicHistory.pop():(activeTrack+MUSIC_TRACKS.length-1)%MUSIC_TRACKS.length;
 return selectMusicTrack(prev,{record:false});
}
function stopMusic(){
 musicRequest++;stationAudio.pause();stationAudio.removeAttribute("src");stationAudio.load();
 activeTrack=-1;musicPlayed.clear();musicHistory=[];musicDock.hidden=true;document.body?.classList.remove("music-dock-visible");
 musicStatus("再生を終了しました");syncMusicPanel();
}
function openMusicStation(){
 const panel=openHomeModal("LIS MUSIC STATION｜音楽プレイヤー");
 const root=document.createElement("section");root.className="station-panel";
 const deck=document.createElement("div");deck.className="station-deck";
 const disc=document.createElement("div");disc.className="station-disc";disc.setAttribute("aria-hidden","true");
 const art=new Image();art.className="station-cover";art.alt="";art.hidden=true;disc.append(art);
 const textBlock=document.createElement("div");textBlock.className="station-now";
 const label=document.createElement("small");label.textContent="選択中の楽曲";
 const current=document.createElement("strong");const status=document.createElement("p");status.className="station-status";status.setAttribute("aria-live","polite");
 textBlock.append(label,current,status);deck.append(disc,textBlock);root.append(deck);
 const controls=document.createElement("div");controls.className="station-controls";
 const prev=button("前の曲",previousMusic,"tool"),toggle=button("再生",toggleMusic,"tool station-play"),next=button("次の曲",()=>advanceMusic(true),"tool"),stop=button("終了",stopMusic,"tool");
 const shuffle=button("シャッフル OFF",()=>{musicShuffle=!musicShuffle;musicPlayed=new Set(activeTrack>=0?[activeTrack]:[]);syncMusicPanel()},"tool");
 const repeat=button("リピート OFF",()=>{musicRepeat=(musicRepeat+1)%3;syncMusicPanel()},"tool");
 controls.append(prev,toggle,next,stop,shuffle,repeat);root.append(controls);
 const tracks=document.createElement("div");tracks.className="station-tracks";
 const rows=MUSIC_TRACKS.map((t,i)=>{
   const row=button("",()=>selectMusicTrack(i,{resetHistory:true}),"music-track");
   const n=document.createElement("span");n.className="music-number";n.textContent=String(i+1).padStart(2,"0");
   const name=document.createElement("span");name.className="music-title";name.textContent=t.title;
   const length=document.createElement("span");length.className="music-length";length.textContent=t.duration;
   row.append(n,name,length);tracks.append(row);return row;
 });
 root.append(tracks);
 const hint=document.createElement("p");hint.className="note";hint.textContent="曲を選ぶと再生が始まります。プレイヤーを閉じても、音楽を聴きながら街を散策できます。";root.append(hint);
 root.append(button("閉じて戻る",closeModal,"tool"));
 panel.append(root);
 musicPanel={root,current,status,toggle,repeat,shuffle,rows,art};
 syncMusicPanel();
}
function openMusicSelection(){
 const panel=openHomeModal("MIA’s MUSIC SELECTION｜今月のおすすめ");
 const data=ROOM_CONTENT.panels.musicSelection;note(panel,data.intro);
 const list=document.createElement("div");list.className="home-work-list";
 for(const work of data.works)list.append(homeWork(null,work));panel.append(list);
}
stationAudio.addEventListener("play",()=>{if(activeTrack>=0){musicStatus("再生中");syncMusicPanel()}});
stationAudio.addEventListener("playing",()=>{if(activeTrack>=0){musicStatus("再生中");syncMusicPanel()}});
stationAudio.addEventListener("pause",()=>{if(activeTrack>=0&&!stationAudio.ended){musicStatus("一時停止");syncMusicPanel()}});
stationAudio.addEventListener("ended",()=>advanceMusic(false));
stationAudio.addEventListener("error",()=>{if(activeTrack>=0){musicStatus("音源を読み込めませんでした。");syncMusicPanel()}});
el("dockPlaylist").onclick=openMusicStation;
el("dockNext").onclick=()=>advanceMusic(true);
el("dockStop").onclick=stopMusic;
