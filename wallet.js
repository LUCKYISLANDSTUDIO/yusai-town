(()=>{
 const key='yusai.luckyCoin.v1', amount=50;
 const dialog=document.getElementById('lcWallet');
 const buttons=document.querySelectorAll('.lc-button');
 const today=()=>new Date(Date.now()+9*3600000).toISOString().slice(0,10);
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
 function sync(){
   const date=today();
   checked=date;
   try{
     const raw=localStorage.getItem(key);
     let data=raw===null?{balance:0,last:''}:JSON.parse(raw);
     if(raw!==null&&(!Number.isSafeInteger(data.balance)||data.balance<0||typeof data.last!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(data.last)))throw Error();
     if(data.last<date){
       data={balance:data.balance+amount,last:date};
       if(!Number.isSafeInteger(data.balance))throw Error();
       localStorage.setItem(key,JSON.stringify(data));
       earned=date;
     }
     display(data.balance,data.last===date?'今日の訪問ボーナス 50 LC を受け取りました。':'最終受取日　'+data.last+'　端末の日付をご確認ください。');
   }catch{
     earned='';
     display(null,'お財布を読み書きできません。ブラウザの保存設定をご確認ください。');
   }
 }
 function visit(){
   if(document.hidden)return;
   if(navigator.locks)navigator.locks.request(key,sync).catch(sync);
   else sync();
 }
 for(const b of buttons)b.onclick=()=>{visit();dialog.showModal()};
 window.addEventListener('storage',e=>{if(e.key===key||e.key===null)visit()});
 window.addEventListener('pageshow',visit);
 document.addEventListener('visibilitychange',visit);
 setInterval(()=>{if(checked!==today())visit()},1000);
 visit();
})();
