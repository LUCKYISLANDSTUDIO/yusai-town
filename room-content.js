// 館内コンテンツ。作品本文や公開URLが未確認の場合は、移植準備中と表示する。
// 2Fの歴史・民俗学コンテンツはKAEDE民俗学研究所だけに掲載する。
const ROOM_CONTENT={
 routes:{
   entrance:["news","about","creators","follow","contact"],
   cafe:["news","newWorks","about","creators","follow","contact"],
   manga:["comic","journalComic","journal","libraryGuide"],
   library:["reading","journal","libraryGuide"],
   kaede:["aizu","journalKaede"],
   kaede2:["aizu","journalKaede"],
   music:["musicPlayer","musicSelection","journalMusic","entertainmentGuide"],
   gallery:["journalPhoto"],
   cinemalobby:["cinemaGuide","entertainmentGuide"],
   cinema:["cinemaGuide"],
   app:["creativeGuide","labGames","labApps"],
   gameLab:["labGames","creativeGuide"],
   appLab:["labApps","creativeGuide"],
   b1:["shopGuideB1","shopGoods","shopDigital"],
   goodsShop:["shopGoods","shopGuideB1"],
   digitalShop:["shopDigital","shopGuideB1"],
   cycle:["cycleBlog"],
   cycle2:["cycleBlog"]
 },
 panels:{
   news:{title:"NEWS｜最新のお知らせ",news:true},
   newWorks:{title:"NEW WORKS｜作品案内",intro:"LISの作品を、順次こちらから楽しめるようにしていきます。",works:[
     {title:"PARUPUNTE!!",detail:"個性豊かな仲間たちの日常系コメディ。",info:true,scene:"manga"},
     {title:"LIS MUSIC STATION",detail:"オリジナル楽曲を楽しむ音楽の部屋。",info:true,scene:"music"},
     {...LAB_WORKS.photo,scene:"appLab"}],pending:true},
   about:{title:"ABOUT US｜スタジオ紹介",intro:"自由な発想と好奇心を大切に。",body:"LUCKY ISLAND STUDIOは、福島から写真・イラスト・漫画・音楽・映像・ゲームなどの作品を生み出すクリエイティブスタジオです。"},
   creators:{title:"CREATORS｜メンバー紹介",category:"creators"},
   contact:{title:"お問い合わせ",works:[
     {title:"メールでお問い合わせ",detail:"lucky.island.studio.2023@gmail.com",url:"mailto:lucky.island.studio.2023@gmail.com",contact:"メールを作成"},
     {title:"LUCKY ISLAND STUDIO 公式LINE",detail:"LINEで友だちに追加して、トークからお問い合わせください。",url:"https://lin.ee/Q7GVP0g",contact:"LINEを開く"}]},
   follow:{title:"FOLLOW US｜公式SNS",works:[SOCIAL.studioIG,SOCIAL.creatorIG,SOCIAL.lis,
     {title:"YouTube",detail:"映像・ゲーム実況・ミュージックビデオ",url:"https://www.youtube.com/@luckyislandstudio"}]},
   comic:{title:"漫画ラウンジ｜作品案内",works:[SOCIAL.daily,SOCIAL.art,SOCIAL.town]},
   reading:{title:"図書館｜ブログ・読み物",intro:"カフェで読書を楽しむように、ご自由にお過ごしください。",category:"blog",exclude:["PARUPUNTE CYCLE","KAEDE民俗学研究所"]},
   journal:{title:"LIS PUBLISHING｜LIS JOURNALを読む",intro:"PARUPUNTEビルの中にある、LUCKY ISLAND STUDIOの出版部門からのご案内です。",works:[
     {title:"LIS JOURNAL",detail:"会津の歴史と民俗、写真、制作日記などを載せるデジタルマガジン。",url:"https://sites.google.com/view/lis-journal/lis-journal",contact:"LIS JOURNALを開く"}]},
   journalKaede:{title:"LIS JOURNAL｜会津と福島の記事",intro:"LIS JOURNALの記事を、新しい画面で開きます。",works:[
     {title:"会津知っテル？",detail:"会津知っテル？、民俗学編、福島怪異録の記事一覧。",url:"https://sites.google.com/view/lis-journal/kaede%E6%B0%91%E4%BF%97%E5%AD%A6%E7%A0%94%E7%A9%B6%E6%89%80",contact:"記事の一覧を開く"}]},
   journalComic:{title:"LIS JOURNAL｜PARUPUNTE!!の記事",intro:"LIS JOURNALの記事を、新しい画面で開きます。",works:[
     {title:"PARUPUNTE!!",detail:"PARUPUNTE!!関連作品の記事一覧。",url:"https://sites.google.com/view/lis-journal/parupunte",contact:"記事の一覧を開く"}]},
   journalMusic:{title:"LIS JOURNAL｜音楽の記事",intro:"LIS JOURNALの記事を、新しい画面で開きます。",works:[
     {title:"音楽の記事",detail:"音楽にまつわる記事の一覧。",url:"https://sites.google.com/view/lis-journal/lis-music-station",contact:"記事の一覧を開く"}]},
   journalPhoto:{title:"LIS JOURNAL｜写真と撮影の記事",intro:"LIS JOURNALの記事を、新しい画面で開きます。",works:[
     {title:"写真と撮影",detail:"写真と撮影の記事一覧。",url:"https://sites.google.com/view/lis-journal/%E5%86%99%E7%9C%9F%E3%82%AE%E3%83%A3%E3%83%A9%E3%83%AA%E3%83%BC",contact:"記事の一覧を開く"}]},
   libraryGuide:{title:"COMIC & LIBRARY｜2階の案内",intro:"漫画ラウンジ：オリジナル漫画・物語。\n図書館：LISの読み物とブログ。\n研究所：地域の歴史、文化、伝承、民俗学。",body:"CHIAKIは10:00〜13:00と15:00〜20:00に漫画ラウンジ、13:00〜15:00に図書館で案内します。"},
   aizu:{title:"KAEDE民俗学研究所｜作品・資料",intro:"— 知れば知るほど、会津は面白い。 —",works:[
     SOCIAL.aizu,
     {title:"なじょする？",detail:"福島を旅する読み物。歴史編・民俗学編で地域の文化や伝承を探ります。",url:""}],pending:true},
   musicPlayer:{title:"LIS MUSIC STATION｜音楽プレイヤー",action:"music"},
   musicSelection:{title:"MIA’s MUSIC SELECTION｜今月のおすすめ",intro:"2026.12 — 今月のおすすめ",works:[
     {title:"エリーゼのために - FOR ELISE",detail:"Y0SH1T3RUのおすすめ楽曲。音源の登録は準備中です。",url:""},
     {title:"BLACK LACQUER",detail:"Y0SH1T3RUのおすすめ楽曲。音源の登録は準備中です。",url:""},
     {title:"LIS MUSIC STATION",detail:"移植済みのオリジナル楽曲3曲を無料で楽しめます。",action:"music",info:true}]},
   cinemaGuide:{title:"LIS CINEMA｜映像の世界へ",intro:"旅の風景、撮影の記録、オリジナル映像、ミュージックビデオ、ゲーム実況、そして制作活動。",works:[
     {title:"LIS YouTube CHANNEL",detail:"LUCKY ISLAND STUDIO公式YouTubeチャンネル",url:"https://www.youtube.com/@luckyislandstudio"},
     {title:"Roadside Research",detail:"ゲーム実況シリーズ。個別動画の掲載は後日予定しています。",url:""}]},
   entertainmentGuide:{title:"MUSIC & THEATER｜3階の案内",intro:"LIS MUSIC STATION：音楽。\nLIS CINEMA：映像。",body:"MIAは10:00〜14:00と16:00〜20:00に音楽スタジオ、14:00〜16:00に映画館ロビーで案内します。"},
   creativeGuide:{title:"CREATIVE LAB｜4階の案内",intro:"好奇心が、新しい世界を創り出す。",works:[
     {title:"LIS RETRO GAME LAB",detail:"懐かしい液晶ゲームやオリジナル謎解きゲーム。",info:true,scene:"gameLab"},
     {title:"LIS APP LAB",detail:"写真撮影をもっと楽しくする便利なツール。",info:true,scene:"appLab"}],body:"KOBAは11:00〜13:00と17:00〜20:00にCREATIVE LABで案内します。"},
   labGames:{title:"LIS RETRO GAME LAB｜ゲーム一覧",intro:"スマートフォン・PCで、LISのオリジナルゲームを遊んでみよう！",category:"game"},
   labApps:{title:"LIS APP LAB｜アプリ一覧",intro:"アイデアを、便利なカタチに。",category:"app"},
   shopGuideB1:{title:"LIS SHOP｜ショップ案内",intro:"LUCKY ISLAND STUDIOのオリジナル作品を、あなたの暮らしに。",category:"shop",body:"JYURIは10:00〜20:00にLIS SHOP入口でご案内します。画像は店舗・作品のイメージです。実際の販売・決済は各公式ショップで行います。"},
   shopGoods:{title:"LIS ORIGINAL GOODS｜SUZURI",intro:"オリジナルデザインを、もっと身近に。",works:[SHOP_WORKS.suzuri],body:"Tシャツ、トートバッグ、マグカップなど。商品・在庫・料金はリンク先の公式ショップでご確認ください。"},
   shopDigital:{title:"LIS DIGITAL STORE｜STORES",intro:"LISの創作の世界を、あなたの手元に。",works:[SHOP_WORKS.stores],body:"オリジナル楽曲・写真・イラスト・デジタル作品など。購入やダウンロードは公式ショップから。"},
   cycleBlog:{title:"PARUPUNTE CYCLE｜ブログ",works:[SOCIAL.cycle]}
 }
};
