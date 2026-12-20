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
       if(!inStore())return 'お買い物はすみれ花店の店内で、10時から18時までです。';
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
 const bag=el('bag'),body=el('bagBody');
 const inStore=()=>!el('townShell').hidden&&scenes[here]?.gate==='sumire'&&shopOpen('sumire');
 let busy=false;
 function show(shop=false,item=null,note=''){
   el('bagTitle').textContent=shop?'すみれ花店':'持ち物';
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
    line('所持金　'+state.balance.toLocaleString('ja-JP')+' LC　｜　収集　'+owned.length+' / 4','summary');
    if(note)line(note,'receipt');
    if(item){
     const record=state.bag?.[item.id];
     body.append(art(item));
     line(item.name,'item-name');
     line('レア度 '+item.rank+'　所持数 '+(record?.count||0));
     if(record)line('初回入手日　'+record.first.replaceAll('-','/'));
     line(item.desc,'description');
     if(shop){
      if(!inStore())line('購入はすみれ花店の店内で 10:00〜18:00');
      else if(state.balance<item.price)line('あと '+(item.price-state.balance)+' LC で購入できます。');
      else{
       line('購入後の残高　'+(state.balance-item.price)+' LC');
       action(item.price+' LC で1つ購入する',async e=>{
        if(busy)return;
        busy=true;e.currentTarget.disabled=true;
        let msg;
        try{msg=navigator.locks?await navigator.locks.request(key,()=>sync(item)):sync(item)}
        catch{msg='購入できませんでした。残高をご確認ください。'}
        finally{busy=false}
        if(bag.open)show(!!msg,item,msg||item.name+'をバッグに入れました。');
       },'primary');
      }
     }
     action(shop?'商品一覧に戻る':'持ち物一覧に戻る',()=>show(shop));
     if(!shop&&inStore())action('買い物を続ける',()=>show(true));
    }else{
     if(!shop&&!owned.length)line('バッグは空です。結彩商店街のすみれ花店で、最初の一輪を選んでみませんか？');
     const grid=document.createElement('div');grid.className='bag-grid';body.append(grid);
     for(const i of shop?items:owned){
      const b=button(i.name,()=>show(shop,i),'bag-tile');
      b.prepend(art(i));const tag=document.createElement('span');
      tag.textContent=shop?i.price+' LC':'× '+state.bag[i.id].count;b.append(tag);grid.append(b);
     }
     if(!inStore())line('すみれ花店　10:00〜18:00（日本時間）','description');
     action(shop?'持ち物を見る':inStore()?'花を買う':'すみれ花店の商品を見る',()=>show(!shop));
    }
   }
   if(!bag.open)bag.showModal();
   bag.scrollTop=0;bag.querySelector('header button').focus({preventScroll:true});
 }
 function art(i){
   const a=document.createElement('div');a.className='flower-art';
   a.style.backgroundPosition=['left top','right top','left bottom','right bottom'][items.indexOf(i)];return a;
 }
 function openBag(shop){sync();show(shop)}
 document.querySelectorAll('.bag-toggle').forEach(b=>b.onclick=()=>openBag(false));
 const commands=el('commands');
 function offer(){
   if(inStore()&&!talking&&!eventState&&!commands.querySelector('.buy-flower'))
    commands.prepend(button('✿ 花を買う',()=>openBag(true),'cmd room-action buy-flower'));
 }
 new MutationObserver(offer).observe(commands,{childList:true});
 offer();
})();
