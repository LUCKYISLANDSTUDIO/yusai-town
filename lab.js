// Launch original, self-contained LIS projects without modifying their code.
// The same player can be reached from the homepage or the separate 4F rooms.
const labViewer=el("labViewer"),labFrame=el("labFrame");
let labActive=null,labPreviousFocus=null,labPreviousOverflow="",labInertBefore=[];
function openLabWork(id){
 if(!Object.prototype.hasOwnProperty.call(LAB_WORKS,id))return false;
 const work=LAB_WORKS[id];
 if(labActive)closeLabWork();
 labPreviousFocus=el("overlay").classList.contains("open")?returnFocus:document.activeElement;
 closeModal();
 labActive=id;
 el("labViewerTitle").textContent=work.title;
 el("labNewTab").href=work.path;
 labFrame.title=work.title+"｜"+(work.kind==="game"?"ゲーム":"アプリ");
 labViewer.hidden=false;
 labInertBefore=[el("officialHome"),el("townShell"),el("musicDock"),el("overlay")].map(node=>[node,node.inert]);
 for(const [node] of labInertBefore)node.inert=true;
 if(document.body){labPreviousOverflow=document.body.style.overflow;document.body.style.overflow="hidden"}
 labFrame.src=work.path;
 el("labClose").focus();
 return true;
}
function closeLabWork(){
 if(!labActive)return false;
 labFrame.src="about:blank"; // unload the game, so its timers and sound stop
 labViewer.hidden=true;labActive=null;
 for(const [node,was] of labInertBefore)node.inert=!!was;
 labInertBefore=[];
 if(document.body)document.body.style.overflow=labPreviousOverflow||"";
 if(labPreviousFocus&&document.contains(labPreviousFocus))labPreviousFocus.focus();
 else (el("officialHome").hidden?el("returnHome"):el("homeMenu")).focus();
 return true;
}
el("labClose").onclick=closeLabWork;
document.addEventListener("keydown",e=>{if(labActive&&e.key==="Escape"){e.preventDefault();closeLabWork()}});
