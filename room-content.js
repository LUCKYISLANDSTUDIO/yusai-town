// 館内コンテンツ。作品本文や公開URLが未確認の場合は、移植準備中と表示する。
// 2Fの歴史・民俗学コンテンツはKAEDE民俗学研究所だけに掲載する。
const ROOM_CONTENT={
 routes:{
   entrance:["news","about","creators","follow"],
   cafe:["news","newWorks","about","creators","follow"],
   manga:["comic","libraryGuide"],
   library:["reading","libraryGuide"],
   kaede:["aizu"],
   kaede2:["aizu"],
   music:["musicPlayer","musicSelection","entertainmentGuide"],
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
   follow:{title:"FOLLOW US｜公式SNS",intro:"LISの日々の創作活動や最新情報をご紹介します。",works:[
     {title:"Instagram",detail:"写真・イラスト・制作活動",url:""},
     {title:"note",detail:"ブログ、作品紹介、読み物",url:""},
     {title:"YouTube",detail:"映像・ゲーム実況・ミュージックビデオ",url:""}],pending:true},
   comic:{title:"漫画ラウンジ｜作品案内",intro:"— 何が起こるか分からない、愉快な日常。 —",works:[
     {title:"PARUPUNTE!!",detail:"個性豊かなクリエイターが集まる秘密基地PARUPUNTE。カメラ、ガンプラ、音楽、ゲームを通して巻き起こる、笑いあり驚きありのオリジナル日常系コメディ。",url:""},
     {title:"オリジナル漫画・物語",detail:"ホームページ限定の漫画や物語を順次掲載予定です。",url:""}],pending:true},
   reading:{title:"図書館｜ブログ・読み物",intro:"カフェで読書を楽しむように、ご自由にお過ごしください。",category:"blog",exclude:["PARUPUNTE CYCLE","KAEDE民俗学研究所"],pending:true},
   libraryGuide:{title:"COMIC & LIBRARY｜2階の案内",intro:"漫画ラウンジ：オリジナル漫画・物語。\n図書館：LISの読み物とブログ。\n研究所：地域の歴史、文化、伝承、民俗学。",body:"CHIAKIは10:00〜13:00と15:00〜20:00に漫画ラウンジ、13:00〜15:00に図書館で案内します。"},
   aizu:{title:"KAEDE民俗学研究所｜作品・資料",intro:"— 知れば知るほど、会津は面白い。 —",works:[
     {title:"会津知っテル？",detail:"福島県・会津地方の歴史、文化、伝統、人物、史跡、意外なエピソードを紹介するLISオリジナル企画。",url:""},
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
   cycleBlog:{title:"PARUPUNTE CYCLE｜ブログ",works:[{title:"PARUPUNTE CYCLE",detail:"自転車のある暮らし・サイクリングの記録。ブログの掲載先は確認後に登録します。",url:""}],pending:true}
 }
};
