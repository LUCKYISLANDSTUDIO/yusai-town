// ホームページの作品情報。公開URLは確認後に url に設定する。
// 未設定の作品は「移植準備中」として表示する。街の営業時間とは独立。
const HOME_CONTENT = {
  categories: [
    { id:"game", title:"GAME", jp:"オリジナルゲーム", image:"lab-art-game-lab.png", scene:"gameLab", works:Object.values(LAB_WORKS).filter(work=>work.kind==="game")},
    { id:"video", title:"YouTube", jp:"映像・ゲーム実況", image:"backgrounds/cinema.webp", scene:"cinema", works:[
      {title:"LIS YouTube CHANNEL",detail:"オリジナル映像・ミュージックビデオ・ゲーム実況",url:"https://www.youtube.com/@luckyislandstudio"}]},
    { id:"music", title:"MUSIC", jp:"オリジナル楽曲", image:"backgrounds/music.webp", scene:"music", works:[
      {title:"LIS MUSIC STATION",detail:"オリジナル楽曲3曲｜街を探索しながら聴く",action:"music",info:true},
      {title:"MIA’s MUSIC SELECTION",detail:"2026年12月のおすすめ楽曲",action:"selection",info:true}]},
    { id:"comic", title:"COMIC", jp:"漫画・物語", image:"backgrounds/manga.webp", scene:"manga", works:[
      SOCIAL.daily,SOCIAL.art,SOCIAL.town]},
    { id:"blog", title:"BLOG", jp:"公式ブログ・マガジン", image:"backgrounds/library.webp", scene:"library", works:[
      SOCIAL.lis,SOCIAL.author,SOCIAL.daily,SOCIAL.art,SOCIAL.town,{...SOCIAL.cycle,scene:"cycle"},
      {title:"KAEDE民俗学研究所",detail:"歴史・文化・民俗学の作品は研究所で紹介",info:true,scene:"kaede"}]},
    { id:"app", title:"APP", jp:"カメラ・便利ツール", image:"lab-art-photo-navi.png", scene:"appLab", works:[LAB_WORKS.photo]},
    { id:"shop", title:"SHOP", jp:"公式ショップ", image:"backgrounds/b1.webp", scene:"b1", works:[SHOP_WORKS.suzuri,SHOP_WORKS.stores,
      {title:"Y0SH1T3RUのLINEスタンプ",detail:"LINEで使えるスタンプを、新着順にご覧いただけます。",cover:"gin-nana-line.png",shop:"line",contact:"LINEスタンプ一覧を見る",url:"https://line.me/S/shop/sticker/author/6378909/new?lang=ja&utm_source=gnsh_staut"}]},
    { id:"creators", title:"CREATORS", jp:"クリエイター紹介", image:"backgrounds/cafe.webp", scene:"entrance", works:[
      SOCIAL.studioIG,SOCIAL.creatorIG,
      {title:"LUCKY ISLAND STUDIO",detail:"福島から、写真・イラスト・漫画・音楽・映像などの作品を制作するクリエイティブスタジオ。",info:true},
      {title:"Y0SH1T3RU",detail:"企画・制作",info:true},
      {title:"LiSA・CHIAKI・MIA・KOBA・JYURI",detail:"PARUPUNTEの仲間たち",info:true}]}
  ],
  news:[
    {date:"2026年12月20日",title:"街でGAKUに話しかけてみよう",detail:"朝10時はすみれ花店の前、正午から夕方5時まではPARUPUNTE CYCLEの店内、夕方5時から夜8時まではメインストリートにいます。"},
    {date:"2026年12月20日",title:"4Fにレトロゲームが2本仲間入り！",detail:"CHIAKIの『CAMERA PANIC』とY0SH1T3RUの『TOWER JUMP』が登場。トップの「GAME」からはいつでも遊べます。"},
    {date:"2026年12月20日",title:"公式ブログとInstagramのご案内",detail:"BLOGからnoteの連載を、ページ下部のFOLLOW USからスタジオとY0SH1T3RUの近況をご覧いただけます。"},
    {date:"2026年12月20日",title:"結彩町へようこそ！",detail:"まずは駅から街を歩いてみませんか？　すぐに遊びたい方は「作品・サービス」からゲームや撮影アプリを直接開けます。"},
    {date:"2027年1月1日〜31日",title:"冬のソングバード公園で「約束の木と光の歌」",detail:"正午と夕方5時から、それぞれ1時間だけ。約束の木のそばで、そっと耳をすませてみてください。"}
  ],
  info:{
    about:{title:"スタジオ紹介",body:"LUCKY ISLAND STUDIOは、自由な発想と好奇心を大切に、福島から写真・イラスト・漫画・音楽・映像・ゲームなどを制作するクリエイティブスタジオです。"},
    contact:{title:"お問い合わせ",body:"メールまたは公式LINEでお問い合わせください。"}
  }
};
