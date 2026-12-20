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
       if(!inStore(item.store))return 'お店の営業時間内にご購入ください。';if(item.store&&data.bag?.[item.id])return 'すでに購入済みです。';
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
 const spots=['aoba','exterior','main','shopping','komorebi','park','parkview'];
 const bag=el('bag'),body=el('bagBody');
 const inStore=(id='sumire')=>!el('townShell').hidden&&scenes[here]?.gate===id&&shopOpen(id);
 let busy=false;
 function show(shop=false,item=null,note=''){
   el('bagTitle').textContent=shop?(shop==='aobaStudio'?'青葉写真館｜機材':'すみれ花店'):'持ち物';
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
    line('所持金　'+state.balance.toLocaleString('ja-JP')+' LC　｜　収集　'+owned.length+' / '+items.length,'summary');
    if(note)line(note,'receipt');
    if(item){
     const record=state.bag?.[item.id];
     body.append(art(item));
     line(item.name,'item-name');
     line('レア度 '+item.rank+'　所持数 '+(record?.count||0));
     if(record)line('初回入手日　'+record.first.replaceAll('-','/'));
     line(item.desc,'description');
     if(shop){
      if(item.store&&record)line('購入済みです。');else if(!inStore(item.store))line(item.store?'青葉写真館の店内で購入できます（9〜23時）。':'すみれ花店の店内で購入できます（10〜18時）。');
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
        if(bag.open)show(msg?shop:false,item,msg||item.name+'をバッグに入れました。');
       },'primary');
      }
     }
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
     if(!shop)action('撮影・思い出アルバム',()=>photoMenu());
     if(!shop)action(inStore('aobaStudio')?'カメラ・機材を買う':'青葉写真館の商品を見る',()=>show('aobaStudio'));action(shop?'持ち物を見る':inStore()?'花を買う':'すみれ花店の商品を見る',()=>show(!shop));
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
