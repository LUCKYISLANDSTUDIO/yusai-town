const art={
  "gallery": "backgrounds/gallery.webp",
  "exterior": "backgrounds/exterior.webp",
  "platform": "backgrounds/platform.webp",
  "aerial": "backgrounds/aerial.webp",
  "concourse": "backgrounds/concourse.webp",
  "main": "backgrounds/main.webp",
  "parupunte": "backgrounds/parupunte.webp",
  "entrance": "backgrounds/entrance.webp",
  "shopping": "backgrounds/shopping.webp",
  "aoba": "backgrounds/aoba.webp",
  "parkview": "backgrounds/parkview.webp",
  "park": "backgrounds/park.webp",
  "cafe": "backgrounds/cafe.webp",
  "kaede": "backgrounds/kaede.webp",
  "kaede2": "backgrounds/kaede2.webp",
  "music": "backgrounds/music.webp",
  "cinemalobby": "backgrounds/cinemalobby.webp",
  "cinema": "backgrounds/cinema.webp",
  "app": "backgrounds/app.webp",
  "gameLab": "lab-art-game-lab.png",
  "appLab": "lab-art-photo-navi.png",
  "manga": "backgrounds/manga.webp",
  "library": "backgrounds/library.webp",
  "b1": "backgrounds/b1.webp",
  "goodsShop": "shop-art-suzuri.png",
  "digitalShop": "shop-art-stores.png",
  "cycle": "backgrounds/cycle.webp",
  "cycle2": "backgrounds/cycle2.webp",
  "ruelle_collage": "backgrounds/ruelle_collage.webp",
  "sumire_out": "backgrounds/sumire_out.webp",
  "sumire": "backgrounds/sumire.webp",
  "sumire2": "backgrounds/sumire2.webp",
  "sumire_up": "backgrounds/sumire_up.webp",
  "coffee_out": "backgrounds/coffee_out.webp",
  "coffee": "backgrounds/coffee.webp",
  "coffee2": "backgrounds/coffee2.webp",
  "coffee_up": "backgrounds/coffee_up.webp"
};
const scenes={
 "platform": {
  "name": "駅ホーム",
  "area": "結彩駅",
  "desc": "結彩町に到着しました。改札へ向かい、街の探索を始めましょう。",
  "look": "木造の屋根とレンガの駅舎。駅名標には町のシンボル、鳥のマークが描かれています。",
  "links": [
   [
    "concourse",
    "改札・コンコースへ",
    57,
    46
   ]
  ]
 },
 "concourse": {
  "name": "1F コンコース",
  "area": "結彩駅",
  "desc": "結彩駅の玄関ホールです。駅前広場へ出るか、2階のギャラリーへ向かえます。",
  "look": "観光案内所、切符売り場、カフェが並んでいます。階段とエレベーターで2階へ移動できます。",
  "links": [
   [
    "platform",
    "駅ホームへ",
    50,
    53
   ],
   [
    "gallery",
    "2F ギャラリーへ",
    82,
    42
   ],
   [
    "exterior",
    "駅前広場へ",
    50,
    85
   ]
  ]
 },
 "gallery": {
  "name": "2F ギャラリー",
  "area": "結彩駅",
  "desc": "町の風景や歴史が展示されています。展望デッキから結彩町を眺めることもできます。",
  "look": "壁には結彩町の懐かしい写真や風景画が展示されています。",
  "links": [
   [
    "concourse",
    "1F コンコースへ",
    68,
    76
   ],
   [
    "aerial",
    "展望デッキへ",
    39,
    45
   ]
  ]
 },
 "exterior": {
  "name": "駅前広場",
  "area": "結彩駅",
  "desc": "結彩町の街に出ました。駅前通りを進んで、街を探索しましょう。",
  "look": "レンガ造りの駅舎と花壇が出迎えてくれます。広場の先にはメインストリートが続いています。",
  "links": [
   [
    "concourse",
    "駅に入る",
    50,
    58
   ],
   [
    "main",
    "メインストリートへ",
    50,
    84
   ],
   [
    "aerial",
    "街の展望を見る",
    81,
    38
   ]
  ]
 },
 "aerial": {
  "name": "展望デッキ",
  "area": "結彩駅",
  "desc": "駅から結彩町の街並みを見渡せます。",
  "look": "駅前広場から遠くの山々まで見渡せます。桜が彩る駅前通りの先には、公園や商店街が広がります。",
  "links": [
   [
    "gallery",
    "2F ギャラリーへ",
    48,
    74
   ],
   [
    "exterior",
    "駅前広場へ",
    50,
    35
   ]
  ]
 },
 "main": {
  "name": "メインストリート",
  "area": "駅前通り",
  "desc": "結彩町のメインストリート。PARUPUNTEビル、商店街、公園へと道が続いています。",
  "look": "花壇と街灯が並ぶ通り。遠くに大きな桜の木が見えます。",
  "links": [
   [
    "exterior",
    "結彩駅へ戻る",
    44,
    88
   ],
   [
    "parupunte",
    "PARUPUNTEビルへ",
    24,
    55
   ],
   [
    "shopping",
    "結彩商店街へ",
    46,
    61
   ],
   [
    "park",
    "ソングバード公園へ",
    50,
    35
   ]
  ]
 },
 "parupunte": {
  "name": "PARUPUNTEビル前",
  "area": "CREATORS CAFE PARUPUNTE",
  "desc": "レンガの外壁と緑の扉が目印のクリエイターズカフェ。",
  "look": "カフェの隣にはPARUPUNTE CYCLEが併設されています。入口からエレベーターホールへ進めます。",
  "links": [
   [
    "entrance",
    "エントランスへ",
    59,
    74
   ],
   [
    "main",
    "メインストリートへ",
    30,
    90
   ],
   [
    "cycle",
    "PARUPUNTE CYCLEへ",
    78,
    70
   ]
  ],
  "statusShop": "building"
 },
 "entrance": {
  "name": "1F エントランス・受付",
  "area": "CREATORS CAFE PARUPUNTE",
  "desc": "CREATORS CAFE PARUPUNTEへようこそ。LiSAの受付、館内案内や掲示板をご利用ください。",
  "look": "真鍮のエレベーターとLUCKY ISLAND STUDIOのエンブレム。営業時間内は館内の各階へ移動できます。",
  "links": [
   [
    "parupunte",
    "ビルの外へ",
    38,
    89
   ],
   [
    "cafe",
    "1F カフェへ",
    27,
    62
   ]
  ],
  "indoor": true,
  "floor": "1F",
  "statusShop": "building"
 },
 "shopping": {
  "name": "結彩商店街",
  "area": "結彩商店街",
  "desc": "個性豊かなお店が並ぶ商店街。お店や公園へ向かいましょう。",
  "look": "RUELLE、青葉写真館、つくし書房、こもれびベーカリー、SUMIREの花屋。路地の奥には23:47 COFFEEの案内も見えます。",
  "links": [
   [
    "ruelle_out",
    "RUELLEへ",
    19,
    50
   ],
   [
    "aoba",
    "青葉写真館へ",
    51,
    42
   ],
   [
    "sumire_out",
    "SUMIREへ",
    85,
    47
   ],
   [
    "coffee_out",
    "23:47 COFFEEへ",
    13,
    75
   ],
   [
    "park",
    "公園へ",
    79,
    70
   ],
   [
    "main",
    "メインストリートへ",
    49,
    90
   ]
  ]
 },
 "aoba": {
  "name": "青葉写真館前",
  "area": "結彩商店街",
  "desc": "懐かしい雰囲気の写真館。店先にはさまざまな記念写真が飾られています。",
  "look": "記念写真、肖像写真、出張撮影。歴史を感じさせるショーウィンドウです。店内は準備中です。",
  "links": [
   [
    "shopping",
    "商店街へ戻る",
    47,
    89
   ]
  ]
 },
 "park": {
  "name": "ソングバード公園入口",
  "area": "結彩ソングバード公園",
  "desc": "結彩町のシンボル、約束の木が迎えてくれます。ひと休みして街の風景を楽しみましょう。",
  "look": "大きな桜の木を中心に、ベンチと花壇、東屋が広がっています。",
  "links": [
   [
    "parkview",
    "公園の全景を見る",
    37,
    49
   ],
   [
    "shopping",
    "結彩商店街へ",
    18,
    82
   ],
   [
    "main",
    "メインストリートへ",
    43,
    88
   ]
  ]
 },
 "parkview": {
  "name": "ソングバード公園・全景",
  "area": "結彩ソングバード公園",
  "desc": "約束の木を中心に広がる美しい公園の全景です。",
  "look": "街を見守るように立つ約束の木。周囲には小道や花壇が整備されています。",
  "links": [
   [
    "park",
    "公園入口に戻る",
    50,
    80
   ]
  ]
 },
 "cafe": {
  "name": "1F カフェ",
  "area": "CREATORS CAFE PARUPUNTE",
  "desc": "クリエイターたちが集う小さなカフェ。新しい作品を探したり、ゆっくりおくつろぎください。",
  "look": "コーヒーカウンターのそばに、お知らせ、新作案内、スタジオ紹介とクリエイター紹介が並んでいます。",
  "links": [
   [
    "entrance",
    "受付へ戻る",
    66,
    80
   ]
  ],
  "indoor": true,
  "gate": "building",
  "outside": "entrance",
  "floor": "1F"
 },
 "kaede": {
  "name": "2F KAEDE民俗学研究所",
  "area": "CREATORS CAFE PARUPUNTE",
  "desc": "民俗・伝承・地域史を調べる研究室です。",
  "look": "古い地図と書籍、調査資料が並んでいます。「会津知っテル？」や「なじょする？」の紹介をご覧いただけます。",
  "links": [
   [
    "kaede2",
    "資料室側へ",
    72,
    48
   ],
   [
    "library",
    "図書館へ戻る",
    22,
    82
   ]
  ],
  "indoor": true,
  "gate": "building",
  "outside": "entrance",
  "floor": "2F"
 },
 "kaede2": {
  "name": "2F KAEDE 資料室側",
  "area": "CREATORS CAFE PARUPUNTE",
  "desc": "研究所のもう一方の風景。資料や調査道具が並びます。",
  "look": "階段はPARUPUNTE CYCLEへつながっています。",
  "links": [
   [
    "kaede",
    "研究室へ戻る",
    70,
    56
   ],
   [
    "cycle2",
    "階段でCYCLEへ",
    14,
    48
   ]
  ],
  "indoor": true,
  "gate": "building",
  "outside": "entrance",
  "floor": "2F"
 },
 "music": {
  "name": "3F LIS MUSIC STATION",
  "area": "CREATORS CAFE PARUPUNTE",
  "desc": "音楽と映像が織りなす、もう一つの世界へ。MIAの案内でオリジナル楽曲を楽しめます。",
  "look": "レコード、楽器、録音ブース。LIS MUSIC STATIONで音楽を聴いたり、MIAのおすすめを探したりできます。",
  "links": [
   [
    "cinemalobby",
    "映画館ロビーへ",
    84,
    52
   ],
   [
    "entrance",
    "受付へ戻る",
    30,
    85
   ]
  ],
  "indoor": true,
  "gate": "building",
  "outside": "entrance",
  "floor": "3F"
 },
 "cinemalobby": {
  "name": "3F LIS CINEMA ロビー",
  "area": "CREATORS CAFE PARUPUNTE",
  "desc": "黄金色の照明と赤い絨毯の映画館ロビー。映像の世界へようこそ。",
  "look": "上映作品の案内と公式YouTubeチャンネルへの入口があります。",
  "links": [
   [
    "cinema",
    "上映室入口へ",
    58,
    56
   ],
   [
    "music",
    "MUSIC & THEATERへ",
    23,
    87
   ]
  ],
  "indoor": true,
  "gate": "building",
  "outside": "entrance",
  "floor": "3F"
 },
 "cinema": {
  "name": "3F LIS CINEMA シアター",
  "area": "CREATORS CAFE PARUPUNTE",
  "desc": "LISの映像作品をご紹介する小さなシアター。",
  "look": "公式YouTubeチャンネルの紹介をご覧いただけます。個別の上映動画は今後登録予定です。",
  "links": [
   [
    "cinemalobby",
    "ロビーへ戻る",
    35,
    86
   ]
  ],
  "indoor": true,
  "gate": "building",
  "outside": "entrance",
  "floor": "3F"
 },
 "app": {
  "name": "4F CREATIVE LAB",
  "area": "CREATORS CAFE PARUPUNTE",
  "desc": "好奇心が、新しい世界を創り出す。KOBAの案内でゲーム開発室やアプリ開発室へ。",
  "look": "実験や創作のための研究フロア。LIS RETRO GAME LABとLIS APP LABの案内があります。",
  "links": [
   [
    "gameLab",
    "ゲーム開発室へ",
    25,
    55
   ],
   [
    "appLab",
    "アプリ開発室へ",
    72,
    55
   ],
   [
    "entrance",
    "受付へ戻る",
    50,
    88
   ]
  ],
  "indoor": true,
  "gate": "building",
  "outside": "entrance",
  "floor": "4F"
 },
 "manga": {
  "name": "2F 漫画ラウンジ",
  "area": "CREATORS CAFE PARUPUNTE",
  "desc": "物語と知識が出会う場所。PARUPUNTE!!など、オリジナル漫画をご紹介します。",
  "look": "ソファや本棚が並ぶ漫画ラウンジ。CHIAKIが作品をご案内します。",
  "links": [
   [
    "library",
    "図書館へ",
    70,
    55
   ],
   [
    "entrance",
    "1F 受付へ戻る",
    28,
    85
   ]
  ],
  "indoor": true,
  "gate": "building",
  "outside": "entrance",
  "floor": "2F"
 },
 "library": {
  "name": "2F 図書館",
  "area": "CREATORS CAFE PARUPUNTE",
  "desc": "物語や創作の読み物を楽しむ図書館です。奥にはKAEDE民俗学研究所があります。",
  "look": "窓の外の風景を眺めながら、漫画や創作ブログを探せます。歴史・文化の資料はKAEDE民俗学研究所へ。",
  "links": [
   [
    "manga",
    "漫画ラウンジへ",
    28,
    76
   ],
   [
    "kaede",
    "KAEDE民俗学研究所へ",
    72,
    55
   ]
  ],
  "indoor": true,
  "gate": "building",
  "outside": "entrance",
  "floor": "2F"
 },
 "b1": {
  "name": "B1 LIS SHOP",
  "area": "CREATORS CAFE PARUPUNTE",
  "desc": "いらっしゃいませ。オリジナルグッズとデジタル作品を紹介するショップフロアです。",
  "look": "SUZURIのグッズショップとSTORESのデジタルショップがあります。販売・決済は各公式ショップで行います。",
  "links": [
    [
      "goodsShop",
      "オリジナルグッズへ",
      30,
      51
    ],
    [
      "digitalShop",
      "デジタルストアへ",
      30,
      69
    ],
    [
      "entrance",
      "受付へ戻る",
      43,
      86
    ]
  ],
  "indoor": true,
  "gate": "building",
  "outside": "entrance",
  "floor": "B1"
},
 "goodsShop": {
  "name": "B1 LIS ORIGINAL GOODS",
  "area": "LIS SHOP · SUZURI",
  "desc": "LISのオリジナルデザインを、もっと身近に。公式ショップの紹介をご覧ください。",
  "look": "Tシャツ、トートバッグ、マグカップなどの展示イメージです。実際の品揃え・価格は公式ショップでご確認ください。",
  "links": [
    [
      "b1",
      "LIS SHOP入口へ戻る",
      28,
      85
    ],
    [
      "digitalShop",
      "デジタルストアへ",
      71,
      85
    ]
  ],
  "indoor": true,
  "gate": "building",
  "outside": "entrance",
  "floor": "B1"
},
 "digitalShop": {
  "name": "B1 LIS DIGITAL STORE",
  "area": "LIS SHOP · STORES",
  "desc": "音楽、写真、イラスト。LISの創作の世界をあなたの手元に。",
  "look": "楽曲や写真、イラストなど、ダウンロード作品の紹介です。購入・ダウンロードは公式ショップで行います。",
  "links": [
    [
      "b1",
      "LIS SHOP入口へ戻る",
      28,
      85
    ],
    [
      "goodsShop",
      "オリジナルグッズへ",
      71,
      85
    ]
  ],
  "indoor": true,
  "gate": "building",
  "outside": "entrance",
  "floor": "B1"
},
 "cycle": {
  "name": "PARUPUNTE CYCLE 店内",
  "area": "PARUPUNTE CYCLE",
  "desc": "自転車とアクセサリーが並ぶサイクルショップ。",
  "look": "自転車、ヘルメット、工具が並ぶ店内です。",
  "links": [
   [
    "cycle2",
    "作業スペースへ",
    74,
    55
   ],
   [
    "parupunte",
    "店の外へ",
    53,
    42
   ]
  ],
  "indoor": true,
  "gate": "cycle",
  "outside": "parupunte"
 },
 "cycle2": {
  "name": "PARUPUNTE CYCLE 作業スペース",
  "area": "PARUPUNTE CYCLE",
  "desc": "整備スペースと2階へ続く階段があります。",
  "look": "工具や自転車のパーツが並ぶ作業場です。",
  "links": [
   [
    "kaede2",
    "階段でKAEDE研究所へ",
    87,
    42
   ],
   [
    "cycle",
    "店内へ戻る",
    21,
    82
   ]
  ],
  "indoor": true,
  "gate": "cycle",
  "outside": "parupunte"
 },
 "ruelle_out": {
  "name": "RUELLE 店舗前",
  "area": "結彩商店街",
  "desc": "RUIのアクセサリーショップ RUELLEです。",
  "look": "アクセサリーや雑貨が並ぶ店先。",
  "links": [
   [
    "ruelle",
    "店内へ",
    48,
    56
   ],
   [
    "shopping",
    "商店街へ戻る",
    50,
    88
   ]
  ],
  "indoor": false,
  "outside": "shopping",
  "asset": "ruelle_collage",
  "crop": [
   0,
   0.035,
   0.497
  ],
  "statusShop": "ruelle"
 },
 "ruelle": {
  "name": "RUELLE 店内",
  "area": "RUELLE",
  "desc": "アクセサリーや雑貨が並ぶお店。",
  "look": "アクセサリーや生活雑貨を眺められます。買い物機能は今後追加予定です。",
  "links": [
   [
    "ruelle_out",
    "店の外へ",
    42,
    87
   ]
  ],
  "indoor": true,
  "gate": "ruelle",
  "outside": "ruelle_out",
  "asset": "ruelle_collage",
  "crop": [
   0.503,
   0.035,
   0.497
  ]
 },
 "sumire_out": {
  "name": "SUMIRE 店舗前",
  "area": "結彩商店街",
  "desc": "花々に囲まれたSUMIREの花屋です。",
  "look": "季節の花と観葉植物が店先に並んでいます。",
  "links": [
   [
    "sumire",
    "店内へ",
    48,
    58
   ],
   [
    "shopping",
    "商店街へ戻る",
    49,
    90
   ]
  ],
  "indoor": false,
  "outside": "shopping",
  "crop": [
   0,
   0.14,
   0.68
  ],
  "statusShop": "sumire"
 },
 "sumire": {
  "name": "SUMIRE 1F 花屋",
  "area": "SUMIRE",
  "desc": "季節の花と花束が並ぶ1階の店内。",
  "look": "たくさんの花と雑貨、包装用リボンが並びます。",
  "links": [
   [
    "sumire2",
    "店内の奥へ",
    31,
    55
   ],
   [
    "sumire_up",
    "2F 教室へ",
    86,
    47
   ],
   [
    "sumire_out",
    "店の外へ",
    45,
    88
   ]
  ],
  "indoor": true,
  "gate": "sumire",
  "outside": "sumire_out"
 },
 "sumire2": {
  "name": "SUMIRE 1F 店内奥",
  "area": "SUMIRE",
  "desc": "窓から柔らかな光が入る花屋の奥。",
  "look": "花束や鉢植えを眺めることができます。",
  "links": [
   [
    "sumire",
    "1F 売場へ戻る",
    55,
    83
   ],
   [
    "sumire_up",
    "2F 教室へ",
    14,
    39
   ]
  ],
  "indoor": true,
  "gate": "sumire",
  "outside": "sumire_out"
 },
 "sumire_up": {
  "name": "SUMIRE 2F フラワーアレンジメント教室",
  "area": "SUMIRE",
  "desc": "フラワーアレンジメントの教室です。",
  "look": "花束やリースを作る作業台が並びます。体験ミニゲームは今後追加予定です。",
  "links": [
   [
    "sumire",
    "1F 花屋へ戻る",
    24,
    80
   ]
  ],
  "indoor": true,
  "gate": "sumire",
  "outside": "sumire_out"
 },
 "coffee_out": {
  "name": "23:47 COFFEE 店舗前",
  "area": "結彩商店街",
  "desc": "Mr.Xの喫茶店 23:47 COFFEEです。",
  "look": "路地に温かな明かりが灯る隠れ家的な喫茶店。",
  "links": [
   [
    "coffee",
    "店内へ",
    49,
    58
   ],
   [
    "shopping",
    "商店街へ戻る",
    27,
    88
   ]
  ],
  "indoor": false,
  "outside": "shopping",
  "statusShop": "coffee"
 },
 "coffee": {
  "name": "23:47 COFFEE 1F 喫茶店",
  "area": "23:47 COFFEE",
  "desc": "落ち着いた照明の夜の喫茶店。",
  "look": "珈琲器具が並ぶカウンターとテーブル席。",
  "links": [
   [
    "coffee2",
    "店内奥へ",
    74,
    54
   ],
   [
    "coffee_out",
    "店の外へ",
    39,
    44
   ]
  ],
  "indoor": true,
  "gate": "coffee",
  "outside": "coffee_out"
 },
 "coffee2": {
  "name": "23:47 COFFEE 1F 店内奥",
  "area": "23:47 COFFEE",
  "desc": "奥の客席から2階へ向かえる空間です。",
  "look": "本棚やソファ、2階へ続く階段があります。",
  "links": [
   [
    "coffee_up",
    "階段で2Fへ",
    83,
    44
   ],
   [
    "coffee",
    "1F 喫茶店へ戻る",
    30,
    85
   ]
  ],
  "indoor": true,
  "gate": "coffee",
  "outside": "coffee_out"
 },
 "coffee_up": {
  "name": "23:47 COFFEE 2F ラウンジ",
  "area": "23:47 COFFEE",
  "desc": "夜の街を眺められる静かな2階ラウンジ。",
  "look": "ソファと書棚が並ぶ、少し秘密めいた空間です。",
  "links": [
   [
    "coffee2",
    "階段で1Fへ",
    22,
    81
   ]
  ],
  "indoor": true,
  "gate": "coffee",
  "outside": "coffee_out"
 },
 "gameLab": {
  "area": "CREATORS CAFE PARUPUNTE",
  "indoor": true,
  "gate": "building",
  "outside": "entrance",
  "floor": "4F",
  "name": "4F LIS RETRO GAME LAB",
  "desc": "懐かしくて、新しいゲームの世界。LISオリジナルゲームを遊べます。",
  "look": "レトロなゲーム開発室の案内ポスター。ぎん＆ななキャッチ、CAMERA PANIC、TOWER JUMP、PARUPUNTE ESCAPEの4作品が並んでいます。",
  "links": [
   [
    "app",
    "CREATIVE LABへ戻る",
    25,
    85
   ],
   [
    "appLab",
    "アプリ開発室へ",
    77,
    85
   ]
  ]
 },
 "appLab": {
  "area": "CREATORS CAFE PARUPUNTE",
  "indoor": true,
  "gate": "building",
  "outside": "entrance",
  "floor": "4F",
  "name": "4F LIS APP LAB",
  "desc": "アイデアを、便利なカタチに。写真撮影をサポートするLIS PHOTO NAVIを利用できます。",
  "look": "写真撮影サポートアプリの案内ポスター。撮影ナビ、露出計算、ND計算などを使えます。",
  "links": [
   [
    "app",
    "CREATIVE LABへ戻る",
    25,
    85
   ],
   [
    "gameLab",
    "ゲーム開発室へ",
    77,
    85
   ]
  ]
 }
};
const kobaArt="characters/koba/neutral.png";
const kobaLabArt={neutral:"characters-koba_lab-neutral.png",think:"characters-koba_lab-think.png",surprise:"characters-koba_lab-surprise.png",equipment:"characters-koba_lab-equipment.png"};
const lisaArt={
  "neutral": "characters/lisa/neutral.webp",
  "wave": "characters/lisa/wave.webp",
  "sweet": "characters/lisa/sweet.webp",
  "tablet": "characters/lisa/tablet.webp"
};
const masayukiArt="characters/masayuki/neutral.png";
const el=id=>document.getElementById(id);let here="platform",returnFocus=null,npcVisible=undefined,talking=false,chatIndex=0,pose=null,lastGreetingBand=null;
const shopResidentArt={
  "RUI": {
    "neutral": "characters/rui/neutral.png",
    "wave": "characters/rui/wave.png",
    "smile": "characters/rui/smile.png",
    "product": "characters/rui/product.png",
    "think": "characters/rui/think.png"
  },
  "SUMIRE": {
    "neutral": "characters/sumire/neutral.png",
    "wave": "characters/sumire/wave.png",
    "smile": "characters/sumire/smile.png",
    "product": "characters/sumire/product.png",
    "work": "characters/sumire/work.png"
  },
  "KAEDE": {
    "neutral": "characters/kaede/neutral.webp",
    "wave": "characters/kaede/wave.webp",
    "read": "characters/kaede/read.webp",
    "explain": "characters/kaede/explain.webp"
  },
  "KAEDE_WINTER": {
    "neutral": "characters/kaede_winter/neutral.webp",
    "wave": "characters/kaede_winter/wave.webp",
    "read": "characters/kaede_winter/read.webp",
    "explain": "characters/kaede_winter/explain.webp"
  },
  "CHIAKI": {"neutral":"characters-chiaki-neutral.png","wave":"characters-chiaki-wave.png","smile":"characters-chiaki-smile.png"},
  "CHIAKI_WINTER": {"neutral":"characters-chiaki_winter-neutral.png","wave":"characters-chiaki_winter-wave.png","smile":"characters-chiaki_winter-smile.png"},
  "MIA": {"neutral":"characters-mia-neutral.png","wave":"characters-mia-wave.png","think":"characters-mia-think.png","guide":"characters-mia-guide.png"},
  "MIA_WINTER": {"neutral":"characters-mia_winter-neutral.png","wave":"characters-mia_winter-wave.png","think":"characters-mia_winter-think.png","guide":"characters-mia_winter-guide.png"},
  "JYURI": {"neutral": "characters-jyuri-neutral.png", "wave": "characters-jyuri-wave.png", "coffee": "characters-jyuri-coffee.png", "think": "characters-jyuri-think.png"},
  "JYURI_WINTER": {"neutral": "characters-jyuri_winter-neutral.png", "wave": "characters-jyuri_winter-wave.png", "coffee": "characters-jyuri_winter-coffee.png", "think": "characters-jyuri_winter-think.png"},
  "MRX": {
    "neutral": "characters/mrx/neutral.png",
    "wave": "characters/mrx/wave.png",
    "coffee": "characters/mrx/coffee.png",
    "think": "characters/mrx/think.png",
    "serious": "characters/mrx/serious.png"
  }
};
const residents={
 KOBA:{name:"KOBA",art:{neutral:kobaArt},gender:"male",schedule:[{from:10,to:11,place:"main",activity:"メインストリートを散歩"},{from:11,to:13,place:"app",activity:"CREATIVE LAB案内"},{from:13,to:15,place:"shopping",activity:"商店街で昼食"},{from:15,to:17,place:"park",activity:"公園で休憩"},{from:17,to:20,place:"app",activity:"CREATIVE LAB案内"}],positions:{main:[78,20],shopping:[28,20],park:[76,20],app:[76,19]}},
 LiSA:{name:"LiSA",art:lisaArt,gender:"female",schedule:[{from:10,to:20,place:"entrance",activity:"受付勤務"}],positions:{entrance:[73,20]}},
 MASAYUKI:{name:"正幸",art:{neutral:masayukiArt},gender:"male",schedule:[{from:20,to:10,place:"entrance",activity:"夜間警備"}],positions:{entrance:[73,20]}},
 RUI:{name:"RUI",art:shopResidentArt.RUI,gender:"male",schedule:[{from:11,to:20,place:"ruelle",activity:"接客"}],positions:{ruelle:[76,18]}},
 SUMIRE:{name:"SUMIRE",art:shopResidentArt.SUMIRE,gender:"female",schedule:[{from:10,to:13,place:"sumire",activity:"花屋の接客"},{from:13,to:15,place:"sumire_up",activity:"フラワーアレンジメント教室"},{from:15,to:18,place:"sumire",activity:"花屋の接客"}],positions:{sumire:[70,19],sumire_up:[76,19]}},
 KAEDE:{name:"KAEDE",art:shopResidentArt.KAEDE,gender:"female",schedule:[{from:10,to:15,place:"kaede",activity:"研究室"},{from:15,to:17,place:"kaede2",activity:"資料整理"},{from:17,to:20,place:"kaede",activity:"研究室"}],positions:{kaede:[80,19],kaede2:[76,19]}},
 CHIAKI:{name:"CHIAKI",art:shopResidentArt.CHIAKI,gender:"female",schedule:[{from:10,to:13,place:"manga",activity:"漫画ラウンジ案内"},{from:13,to:15,place:"library",activity:"図書館の整理・案内"},{from:15,to:20,place:"manga",activity:"漫画ラウンジ案内"}],positions:{manga:[76,19],library:[76,19]}},
 MIA:{name:"MIA",art:shopResidentArt.MIA,gender:"female",schedule:[{from:10,to:14,place:"music",activity:"音楽スタジオ案内"},{from:14,to:16,place:"cinemalobby",activity:"シアター案内"},{from:16,to:20,place:"music",activity:"音楽スタジオ案内"}],positions:{music:[76,19],cinemalobby:[76,19]}},
 FAIRY_MIA:{name:"妖精ミア",art:FAIRY_EVENT.art,gender:"female",schedule:FAIRY_EVENT.windows.map(([from,to])=>({from,to,place:FAIRY_EVENT.place,activity:"約束の木と共鳴"})),positions:{[FAIRY_EVENT.place]:[70,19]}},
 JYURI:{name:"JYURI",art:shopResidentArt.JYURI,gender:"female",schedule:[{from:10,to:20,place:"b1",activity:"LIS SHOP案内"}],positions:{b1:[75,19]}},
 MRX:{name:"Mr.X",art:shopResidentArt.MRX,gender:"male",schedule:[{from:18,to:2,place:"coffee",activity:"コーヒー店主"}],positions:{coffee:[76,18]}}

};
const shops={building:{name:"PARUPUNTE",from:10,to:20,exit:"entrance"},cycle:{name:"PARUPUNTE CYCLE",from:10,to:19,exit:"parupunte"},ruelle:{name:"RUELLE",from:11,to:20,exit:"ruelle_out"},sumire:{name:"SUMIRE",from:10,to:18,exit:"sumire_out"},coffee:{name:"23:47 COFFEE",from:18,to:2,exit:"coffee_out"}};
let riding=false,soundEnabled=true,lastAccessSignature="";
function shopOpen(key,h=time().h){const x=shops[key];return !x||inShift(h,x.from,x.to)}
function hours(key){const x=shops[key];return fmtHour(x.from)+"〜"+(x.to<x.from?"翌":"")+fmtHour(x.to)}
function shopStatus(key){return (shopOpen(key)?"営業中 ":"閉店中 ")+hours(key)}
function canEnter(id,h=time().h){const scene=scenes[id];return Boolean(scene)&&(!scene.gate||shopOpen(scene.gate,h))}
function denyEntry(id){const gate=scenes[id]?.gate;if(gate)say(shops[gate].name+"は営業時間外です。営業時間："+hours(gate),here==="entrance"&&activeResident()==="MASAYUKI"?"正幸":"案内")}
function getArt(id){return art[scenes[id].asset||id]}
function inShift(h,from,to){return from<to?h>=from&&h<to:h>=from||h<to}
function residentPlace(name,h=time().h){if(name==="FAIRY_MIA"&&!fairySeason())return null;return residents[name].schedule.find(x=>inShift(h,x.from,x.to))||null}
function activeResident(){return Object.keys(residents).find(id=>residentPlace(id)?.place===here)||null}
function kobaHere(){return residentPlace("KOBA")?.place===here}
function fmtHour(h){return String(h).padStart(2,"0")+":00"}
const chats={
 main:{greet:"おっ、初めまして！ KOBAだよ。天気もいいし、街をぶらっとしてるところなんだ。",town:"この通りを進むと商店街や公園があるよ。ヨシテルも、きっとカメラ持ってどこか歩いてるんじゃないかな。",plan:"これから商店街で昼飯でも食べようかな。",casual:["街を歩いてると、なんだか腹が減ってくるんだよな。","そういえばヨシテル、またカメラ買ってないだろうな？"]},
 shopping:{greet:"おっ、こんにちは！ 何かうまいものがないか探してたんだ。",town:"この商店街、気になる店がいっぱいあるだろ？ RUIの店もあっちにあるよ。",plan:"昼飯を食べたら公園に行こうかと思ってね。",casual:["うまいものって、見てるだけで楽しくなるよな。","ヨシテルと一緒だと、撮影の途中でつい食べ歩きになっちゃうんだ。"]},
 park:{greet:"おっ、こんにちは！ 約束の木のそばで休憩してるんだ。",town:"この大きな桜は結彩町のシンボルだよ。いい場所だろ？",plan:"しばらくここでのんびりして、20時には帰ろうかな。",casual:["ここは座って景色を眺めるだけでも気持ちいいよな。","散歩したら小腹が空いたなぁ。帰りに何か食べようかな。"]}}

const periods=h=>h>=6&&h<10?["朝","morning"]:h>=10&&h<16?["昼","day"]:h>=16&&h<18?["夕方","dusk"]:["夜","night"];
let localPreview=false,fairyPreview=false;
function isLocalPreview(){return typeof location!=="undefined"&&location.protocol==="file:"&&localPreview}
function isFairyPreview(){return typeof location!=="undefined"&&location.protocol==="file:"&&fairyPreview}
const japaneseClock=new Intl.DateTimeFormat("ja-JP",{timeZone:"Asia/Tokyo",year:"numeric",month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
function time(){if(isFairyPreview())return{h:17,m:"00",year:FAIRY_EVENT.year,month:FAIRY_EVENT.month,day:1};const parts=Object.fromEntries(japaneseClock.formatToParts(new Date()).map(p=>[p.type,p.value]));return{h:isLocalPreview()?11:Number(parts.hour),m:isLocalPreview()?"00":parts.minute,year:Number(parts.year),month:Number(parts.month),day:Number(parts.day)}}
function clockCaption(){return isFairyPreview()?"開発テスト（1/1 17時）":isLocalPreview()?"開発テスト（11時）":"日本時間"}
function fairySeason(){const t=time();return t.year===FAIRY_EVENT.year&&t.month===FAIRY_EVENT.month}
function fairyActive(h=time().h){return fairySeason()&&FAIRY_EVENT.windows.some(([from,to])=>inShift(h,from,to))}
function fairyHere(id="FAIRY_MIA"){return id==="FAIRY_MIA"&&here===FAIRY_EVENT.place&&fairyActive()}
function residentName(id){return residents[id].name}
let fairyStory=null;
const fairySeen={real:false,preview:false};
function fairySeenKey(){return isFairyPreview()?"preview":"real"}
function fairyLinked(){return fairySeason()&&fairySeen[fairySeenKey()]}
const meetingSeen={real:false,preview:false};
function metMia(){return fairyLinked()&&meetingSeen[fairySeenKey()]}
function storyScript(){return fairyStory?.meeting?MIA_MEETING:FAIRY_EVENT}
function startMeeting(){
 if(!talking||activeResident()!=="MIA"||!fairyLinked()||!fairyActive()||eventState||riding||fairyStory)return false;
 if(!go(FAIRY_EVENT.place)||!fairyHere())return false;
 return startFairyStory(true)
}
function showFairyStoryLine(){
 if(!fairyStory)return;
 const script=storyScript(),[who,line,art]=script.story[fairyStory.index];
 if(fairyStory.meeting){
   const mia=el("meetingMia"),poses=residentArt("MIA");
   const src=poses[who==="MIA"?art:"neutral"]||poses.neutral;
   if(mia.getAttribute("src")!==src)mia.src=src;
   mia.hidden=false;
   mia.setAttribute("data-lit",who==="妖精ミア"?"no":"yes");
   el("npc").hidden=fairyStory.index<3;
   el("npcArt").setAttribute("data-lit",who==="MIA"?"no":"yes");
 }
 setPose("FAIRY_MIA",art);say(line,who);
 el("fairyBanner").textContent=script.title+"  "+(fairyStory.index+1)+" / "+script.story.length;
 el("fairyBanner").hidden=false;renderCommands()
}
function startFairyStory(meeting=false){
 if(!fairyHere()||eventState||riding||fairyStory||(meeting&&!fairyLinked()))return false;
 talking=true;fairyStory={index:0,meeting};clock();showFairyStoryLine();return true
}
function nextFairyStory(){
 if(!fairyStory)return false;
 if(!fairyHere()){finishFairyStory(false);return false}
 if(fairyStory.index+1>=storyScript().story.length){finishFairyStory(true);return true}
 fairyStory.index++;showFairyStoryLine();return true
}
function finishFairyStory(completed=false,quiet=false){
 if(!fairyStory)return;
 const meeting=fairyStory.meeting;
 if(completed&&fairyHere())(meeting?meetingSeen:fairySeen)[fairySeenKey()]=true;
 fairyStory=null;talking=false;el("fairyBanner").hidden=true;el("meetingMia").hidden=true;
 if(meeting)el("npc").hidden=!fairyHere();
 if(quiet)return;
 clock();
 if(fairyHere()){
  setPose("FAIRY_MIA","wave");
  if(meeting)say(completed?"MIAは新しいメロディーを口ずさみながら、3階へ戻っていった。":"物語を中断しました。出現時間中に3階のMIAに話しかけると、もう一度始められます。","案内");
  else say(completed?"木の歌、聞こえたかな？ 3階にいるMIAにも、この不思議な出会いを話してみてね♪":"木の歌は、時間内ならまた聞けるよ♪","妖精ミア")
 }else say("木の光が静かに消えていった。","探索");
 renderCommands()
}
function examineTree(){if(here!==FAIRY_EVENT.place)return;if(fairyHere()){startFairyStory();return}say(fairySeason()?"約束の木は静かに風に揺れている。正午と17時頃、木から不思議な歌が聞こえるという。":"街を見守る約束の木。『また出会う約束』が込められている。","探索")}
const fairyTopics=[["約束の木の歌を聴く","tree"],["この姿について聞く","form"],["雑談する","casual"]];
const fairyCasual=["空の色も、木の歌も、時間によって少しずつ変わるんだよ♪","この街を歩くと、いろんな物語が見つかるよ。今日は何を見つけたかな？"];
const eventGakuArt={
  "neutral": "characters/gaku/neutral.webp",
  "wave": "characters/gaku/wave.webp"
};
let eventState=null;
const eventSeen=new Set();
function availableEvent(place=here,h=time().h){return townEvents.find(e=>e.scene===place&&inShift(h,e.from,e.to)&&canEnter(place,h))||null}
const warmedImages=new Map();
function warmImage(path){
 if(warmedImages.has(path))return;
 const img=new Image();img.decoding="async";img.src=path;warmedImages.set(path,img);
}
function showEventLine(){
 if(!eventState)return;
 const e=eventState.event,idx=eventState.index,[who,line,gaku,sumire]=e.lines[idx];
 el("eventTitle").textContent="日常イベント｜"+e.title;
 el("eventProgress").textContent=(idx+1)+" / "+e.lines.length;
 const a=eventGakuArt[gaku]||eventGakuArt.neutral,b=shopResidentArt.SUMIRE[sumire]||shopResidentArt.SUMIRE.neutral;
 if(el("eventGaku").getAttribute("src")!==a)el("eventGaku").src=a;
 if(el("eventSumire").getAttribute("src")!==b)el("eventSumire").src=b;
 el("eventLeft").className="event-person gaku"+(who==="GAKU"||who==="案内"?" speaking":"");
 el("eventRight").className="event-person sumire"+(who==="SUMIRE"||who==="案内"?" speaking":"");
 say(line,who);renderCommands();
 const upcoming=e.lines[idx+1];
 if(upcoming){
  const paths=[eventGakuArt[upcoming[2]]||eventGakuArt.neutral,shopResidentArt.SUMIRE[upcoming[3]]||shopResidentArt.SUMIRE.neutral];
  for(const path of paths)if(path!==a&&path!==b)warmImage(path);
 }
}
function startEvent(id){
 const e=availableEvent();if(!e||e.id!==id||eventState||talking||riding)return false;
 eventState={event:e,index:0};talking=false;el("npc").hidden=true;el("eventStage").hidden=false;clock();showEventLine();return true
}
function nextEvent(){
 if(!eventState)return false;
 if(eventState.index+1>=eventState.event.lines.length){finishEvent(true);return true}
 eventState.index++;showEventLine();return true
}
function finishEvent(completed=false,quiet=false){
 if(!eventState)return;
 const e=eventState.event;if(completed)eventSeen.add(e.id);eventState=null;el("eventStage").hidden=true;
 talking=false;npcVisible=undefined;lastAccessSignature="";pose=null;
 if(!quiet){clock();if(npcVisible)setPose(npcVisible,"neutral");say(completed?"日常イベント「"+e.title+"」を見終わりました。引き続き街を探索できます。":"日常イベントを中断しました。時間内ならもう一度見られます。","案内");renderCommands()}
}
function clock(){
 const {h,m}=time(),[label,cls]=periods(h);el("period").textContent=label;el("clock").textContent=String(h).padStart(2,"0")+":"+m;el("clockLabel").textContent=clockCaption();
 if(fairyStory&&!fairyHere()){finishFairyStory(false,true);say("木の光が静かに消えていった。","探索")}
 if(!riding&&!canEnter(here,h)){const gate=scenes[here].gate,exit=scenes[here].outside||shops[gate].exit;closeModal();go(exit);say(shops[gate].name+"は閉店しました。"+(exit==="entrance"?"受付":"店外")+"に戻りました。",exit==="entrance"?"正幸":"案内");return}
 const sc=scenes[here],business=sc.statusShop||sc.gate;
 el("scene").className="scene "+cls+((sc.indoor||here==="entrance")?" indoor":"")+(talking?" talking":"")+(eventState?" story":"")+(fairyHere()?" tree-awake":"")+(fairyStory?.meeting?" meeting":"");
 el("fairyBanner").hidden=!fairyStory;
 const badge=el("business");badge.hidden=!business;
 if(business){badge.textContent=shopStatus(business);badge.className="business "+(shopOpen(business,h)?"open":"closed")}
 if(eventState)return;
 const sig=here+":"+sc.links.map(x=>canEnter(x[0],h)?1:0).join("")+":"+(shopOpen("building",h)?1:0)+":"+(availableEvent(here,h)?1:0)+":"+Number(fairySeason())+":"+Number(fairyActive());
 if(sig!==lastAccessSignature){lastAccessSignature=sig;renderHotspots();renderCommands()}
 syncNPC()
}
function button(label,fn,cls="cmd"){const b=document.createElement("button");b.type="button";b.className=cls;b.textContent=label;b.onclick=fn;return b}
function say(text,speaker="案内"){el("message").textContent=text;el("speaker").textContent=speaker;const r=Object.values(residents).find(x=>x.name===speaker);el("speaker").className=speaker==="妖精ミア"?"fairy-speaker":speaker==="GAKU"?"npc-speaker":r?(r.gender==="female"?"npc-female":"npc-speaker"):""}
function isOpen(){let h=time().h;return h>=10&&h<20}
function businessText(){return shopStatus("building")}
const receptionistTopics={
 LiSA:[["館内について聞く","guide"],["営業時間を聞く","hours"],["街について聞く","town"],["おみくじ","fortune"],["秘密の話","secret"],["雑談する","casual"]],
 MASAYUKI:[["営業時間を聞く","hours"],["館内に入れるか聞く","access"],["街について聞く","town"],["雑談する","casual"]]
};
const newResidentChat={
 RUI:{greet:"いらっしゃい♪ RUELLEへようこそ。あたしはRUIよ。ゆっくり見ていってね。",topics:[["お店について聞く","shop"],["アクセサリーを見せてもらう","product"],["ちょっと相談する","advice"],["雑談する","casual"]],lines:{
 shop:{text:"アクセサリーや雑貨を扱ってるの。気に入ったものがあったら、手に取るつもりでゆっくり見てね♪",pose:"wave"},
 product:{text:"ほら、こういうシルバーのペンダントも素敵でしょ？ 服に合わせるのも楽しいのよ。",pose:"product"},
 advice:{text:"うん、そうね……無理して誰かの真似をするより、自分が好きって思えるものを選ぶのが一番よ。",pose:"think"},
 casual:[{text:"ヨシテルとは高校の頃からの付き合いなのよ。こうやって同じ街に居られるのも面白いわね♪",pose:"smile"},{text:"あら、また来てくれたのね。嬉しいじゃない♪",pose:"smile"}]}},
 SUMIRE:{greet:"いらっしゃいませ。すみれ花店へようこそ♪ どうぞ、ゆっくりご覧くださいね。",topics:[["お店について聞く","shop"],["季節の花束を見る","product"],["花のお手入れについて","care"],["雑談する","casual"]],lines:{
 shop:{text:"花とよりみち、という気持ちでお店を開いているんです。皆さんの毎日に、そっと花を添えられたら嬉しいです。",pose:"wave"},
 product:{text:"ピンクのバラや白い小花を合わせたブーケです。花って、ちゃんと気持ちを届けてくれるんですよ。",pose:"product"},
 care:{text:"お花は花瓶の水をこまめに取り替えて、茎の切り口を整えてあげるといいですよ。",pose:"work"},
 casual:[{text:"ふふっ。花のことをお話ししていると、つい時間を忘れてしまいますね。",pose:"smile"},{text:"今日も寄ってくださって嬉しいです♪",pose:"smile"}]}},
 KAEDE:{greet:"こんにちは、KAEDEです！ 民俗学研究所へようこそ。何か気になることはありますか？",topics:[["研究所について聞く","lab"],["民俗学について聞く","folklore"],["資料を見せてもらう","read"],["『会津知っテル？』について","aizu"]],lines:{
 lab:{text:"ここでは地域の歴史、暮らし、伝承などを調べています。昔の人々が残した記録を整理するのも大切な仕事なんです。",pose:"explain"},
 folklore:{text:"民俗学は、地域に伝わる暮らしや習慣、祭り、言い伝えなどから、人々の文化を考える学問ですよ。",pose:"explain"},
 read:{text:"このノートに、調査で見つけたことをまとめているんです。資料を読み解く時間も楽しいですよ。",pose:"read"},
 aizu:{text:"『会津知っテル？』も、地域の魅力を知るきっかけになる作品ですね。研究所の「作品・資料」から、LIS JOURNALで読めますよ。",pose:"explain"}}},
 CHIAKI:{greet:"こんにちは！ CHIAKIです。物語と知識が出会う2階へようこそ♪",topics:[["おすすめ作品","recommend"],["図書館案内","guide"],["秘密の話","secret"],["雑談する","casual"]],lines:{
 recommend:{text:"『PARUPUNTE!!』は、みんなのちょっと不思議で賑やかな日常を楽しめる作品だよ！ 漫画ラウンジの作品案内も見てね。",pose:"smile"},
 guide:{text:"漫画ラウンジではオリジナル漫画を、図書館ではブログや読み物をご紹介しているよ。地域の歴史や民俗学はKAEDEさんの研究所でね！",pose:"wave"},
 secret:{text:"撮影に出かける日は、カメラを持っていくのが楽しみなんだ。ふふっ、いつかみんなと街を歩きたいな。",pose:"smile"},
 casual:[{text:"今日はどんな物語に出会えるかな？ お気に入りが見つかるといいね♪",pose:"smile"},{text:"漫画を読んでいたら、時間を忘れちゃうこともあるよね。",pose:"wave"}]}},
 MIA:{greet:"こんにちは！ MIAです。音楽と映像の世界へようこそ♪",topics:[["おすすめ音楽","music"],["おすすめ映像","cinema"],["3階の案内","guide"],["秘密の話","secret"],["雑談する","casual"]],lines:{
 music:{text:"LIS MUSIC STATIONでは、The Last Frame、OUT OF CONTROL1、When You Call My Nameを楽しめるよ。今月のおすすめはMUSIC SELECTIONも見てね！",pose:"guide"},
 cinema:{text:"LIS CINEMAでは、旅の映像やミュージックビデオ、ゲーム実況をご紹介するよ。公式YouTubeチャンネルもぜひ見てね♪",pose:"guide"},
 guide:{text:"ここは音楽と映像のフロア。音楽を流しながら街を散策できるよ。映画館へはロビーを通って進んでね。",pose:"guide"},
 secret:{text:"ソングバード公園の約束の木、なんだか不思議な音が聞こえる気がするの。……気のせいかな？",pose:"think"},
 casual:[{text:"音楽って、景色や思い出まで違って見せてくれるよね。今日はどんな曲を聴こうかな？",pose:"wave"},{text:"新しい映像や音楽を作る時間って、わくわくするよね♪",pose:"think"}]}},
 JYURI:{greet:"いらっしゃいませ♪ JYURIです。LIS SHOPへようこそ。",topics:[["ショップ案内","guide"],["オリジナルグッズ","goods"],["デジタル作品","digital"],["おすすめ商品","recommend"],["秘密の話","secret"],["雑談する","casual"]],lines:{
 guide:{text:"ここはLIS SHOP。SUZURIではオリジナルグッズ、STORESでは音楽や写真、イラストなどの作品をご紹介しているの。お好きな方へどうぞ♪",pose:"wave"},
 goods:{text:"Tシャツやトートバッグ、マグカップなど、日常で楽しめるLISのデザインをご紹介しているわ。実際のラインナップは公式ショップを見てね。",pose:"wave"},
 digital:{text:"LISの音楽、写真やイラストなどのデジタル作品は、STORESでご紹介しているわ。3階では音楽も聴けるから、寄ってみてね。",pose:"wave"},
 recommend:{text:"お気に入りのデザインを探してみてね。贈り物を選ぶような気分で、のんびり眺めるだけでも楽しいでしょう？",pose:"think"},
 secret:{text:"街のお土産を集めたり、自分の部屋に飾れたりしたら素敵よね。ふふっ……そんな場所ができる日も楽しみね。",pose:"think"},
 casual:[{text:"今日もお疲れさま。ちょっと一息ついてから、ゆっくり見ていってね♪",pose:"coffee"},{text:"お気に入りのものがあると、いつもの暮らしもちょっと楽しくなるわよね。",pose:"wave"}]}},
 MRX:{greet:"いらっしゃいませ。23:47 COFFEEへようこそ。……どうぞ、ごゆっくり。",topics:[["お店について聞く","shop"],["コーヒーについて聞く","coffee"],["町について聞く","town"],["少し話をする","casual"]],lines:{
 shop:{text:"ここは、静かにコーヒーを楽しんでいただく場所です。夜にふらっと立ち寄るのも悪くありませんよ。",pose:"wave"},
 coffee:{text:"一杯のコーヒーがあるだけで、時間の流れが変わることもあります。……どうぞ。",pose:"coffee"},
 town:{text:"結彩町には、まだ知られていないことがいくつもありそうですね。歩いてみると、何か見つかるかもしれません。",pose:"think"},
 casual:[{text:"……答えは、案外近くにあるものですよ。",pose:"serious"},{text:"焦らず、ゆっくり考えるとしましょう。",pose:"think"}]}}
};
let lastCostume=null;
function costume(){const month=time().month;return [12,1,2].includes(month)?"winter":"normal"}
function residentArt(id){if(fairyHere(id))return FAIRY_EVENT.art;if(id==="KOBA"&&here==="app")return kobaLabArt;return ["KAEDE","CHIAKI","MIA","JYURI"].includes(id)&&costume()==="winter"?shopResidentArt[id+"_WINTER"]:residents[id].art}
function defaultPose(id){return id==="LiSA"||newResidentChat[id]?"wave":"neutral"}

function greeting(id){
 if(fairyHere(id))return time().h>=17?"こんばんは！ 木の歌が響いてるね。ふふっ、妖精ミアだよ♪":"こんにちは！ 約束の木の光に誘われて来たのかな？ 妖精ミアだよ♪";
 if(id==="KOBA"&&here==="app"){const h=time().h;return (h<12?"おはよう！":h<17?"よっ、こんにちは！":"こんばんは！ 研究室はまだ開いてるぞ。")+" 4階のCREATIVE LABへようこそ！"}
 if(id==="JYURI"){const h=time().h;return (h<12?"おはようございます！":h<17?"こんにちは♪":"こんばんは。今日もお疲れさま。")+" LIS SHOPへようこそ。JYURIです。ごゆっくり見ていってね。"}
 if(id==="MIA"){const h=time().h;return (h<12?"おはよう！":h<17?"こんにちは！":"こんばんは！ 今日も一日お疲れさま。")+" MIAです。"+(here==="cinemalobby"?"LIS CINEMA":"LIS MUSIC STATION")+"へようこそ♪"}
 if(id==="CHIAKI"){const h=time().h;return (h<12?"おはよう！":h<17?"こんにちは！":"こんばんは！")+" CHIAKIです。"+(here==="library"?"図書館":"漫画ラウンジ")+"へようこそ♪"}
 if(newResidentChat[id])return newResidentChat[id].greet;
 if(id==="LiSA"){const h=time().h;return h<12?"おはようございます！ 本日もPARUPUNTEへようこそ♪":h<17?"こんにちは！ CREATORS CAFE PARUPUNTEへようこそ♪":"こんばんは♪ 閉店は20時となっております。ごゆっくりお楽しみくださいね！"}
 if(id==="MASAYUKI")return "おや、いらっしゃいませ。ただいま営業時間外です。午前10時から営業いたします。";
 return chats[here].greet
}
function setPose(id,key="neutral"){
 const r=residents[id];if(!r)return;const ars=residentArt(id),file=ars[key]||ars.neutral;if(el("npcArt").getAttribute("src")!==file)el("npcArt").src=file;
 pose=ars[key]?key:"neutral";
}
function refreshResident(id){
 const sprite=el("npc");
 sprite.hidden=!id;
 if(!id){el("npcName").textContent="";return}
 const r=residents[id],pos=r.positions[here];
 sprite.className="npc"+(id==="LiSA"?" npc-lisa":"")+(newResidentChat[id]&&!fairyHere(id)?" npc-shop npc-"+id.toLowerCase():"")+(id==="KOBA"&&here==="app"?" npc-shop npc-koba-lab":"")+(r.gender==="female"?" npc-female":"")+(fairyHere(id)?" npc-fairy":"");
 sprite.style.setProperty("--npc-x",pos[0]+"%");sprite.style.setProperty("--npc-top",pos[1]+"%");
 const name=residentName(id);sprite.setAttribute("aria-label",name+"と話す");el("npcArt").alt=name;el("npcName").textContent=name;
 setPose(id,defaultPose(id));
}
function residentHint(id){if(["b1","goodsShop","digitalShop"].includes(id)){const p=residentPlace("JYURI");return p&&p.place!==id?" JYURIはLIS SHOP入口で案内しています。":""}if(["app","gameLab","appLab"].includes(id)){const p=residentPlace("KOBA");return p&&p.place!==id?" KOBAは"+scenes[p.place].name+"にいるよ。":""}if(["music","cinemalobby","cinema"].includes(id)){const p=residentPlace("MIA");return p&&p.place!==id?" MIAは"+scenes[p.place].name+"にいます。":""}if(["manga","library"].includes(id)){const p=residentPlace("CHIAKI");return p&&p.place!==id?" CHIAKIは"+scenes[p.place].name+"にいます。":""}const gates={ruelle:"RUI",sumire:"SUMIRE",building:"KAEDE",coffee:"MRX"},sc=scenes[id],who=gates[sc.gate];if(!who||who==="KAEDE"&&!["kaede","kaede2"].includes(id))return "";const p=residentPlace(who);return p&&p.place!==id?" "+residents[who].name+"は"+scenes[p.place].name+"にいます。":""}
function renderCommands(){
 const s=scenes[here],c=el("commands"),id=activeResident();c.replaceChildren();
 if(fairyStory){const last=fairyStory.index+1>=storyScript().story.length;c.append(button(last?"◇ イベントを終了":"▶ 次のセリフへ",nextFairyStory,"cmd fairy-action"),button("イベントを中断",()=>finishFairyStory(false),"cmd story-stop"));return}
 if(eventState){const last=eventState.index+1>=eventState.event.lines.length;c.append(button(last?"◇ イベントを終了":"▶ 次のセリフへ",nextEvent,"cmd story-next"));c.append(button("イベントを中断",()=>finishEvent(false),"cmd story-stop"));return}

 if(talking&&id){
   const menu=(fairyHere(id)?fairyTopics:null)||(id==="KOBA"&&here==="app"?kobaLabChat.topics:null)||newResidentChat[id]?.topics||receptionistTopics[id]||[["街について聞く","town"],["今日の予定を聞く","plan"],["雑談する","casual"]];
   for(const [label,topic] of menu)c.append(button(label,()=>talk(topic),"cmd npc-chat"));
   if((id==="MIA"||id==="FAIRY_MIA")&&fairyLinked())c.append(button("◇ 約束の木の秘密",()=>talk("fairySecret"),"cmd fairy-action"));
   if(id==="MIA"&&fairyLinked()&&fairyActive())c.append(button(metMia()?"▶ ふたりのミアをもう一度見る":"◇ 一緒に約束の木へ行く",startMeeting,"cmd fairy-action"));
   c.append(button("会話を終える",endTalk,"cmd npc-exit"));return
 }
 if(here===FAIRY_EVENT.place&&fairyLinked()&&residentPlace("MIA"))c.append(button("› 3階のMIAに会いに行く",()=>{const dest=residentPlace("MIA")?.place;if(dest&&go(dest))startTalk()},"cmd fairy-action"));
 for(const [dest,label] of s.links)c.append(button("› "+label+(canEnter(dest)?"":"（閉店中）"),()=>go(dest),canEnter(dest)?"cmd":"cmd locked"));
 const evt=availableEvent();
 if(evt)c.append(button((eventSeen.has(evt.id)?"▶ もう一度見る｜":"◇ 日常イベント｜")+evt.title,()=>startEvent(evt.id),"cmd story-action"));
 if(here===FAIRY_EVENT.place)c.append(button(fairyHere()?"◇ "+(fairyLinked()?"もう一度、木の歌を聴く":"約束の木に触れる"):"◇ 約束の木を調べる",examineTree,fairyHere()?"cmd fairy-action":"cmd"));
 if(id)c.append(button("◇ "+residentName(id)+"と話す",startTalk,fairyHere(id)?"cmd fairy-action":"cmd npc-chat"));
 c.append(button("◇ 周囲を調べる",()=>say(s.look+residentHint(here),"探索")));
 if(s.floor)c.append(button("◇ エレベーター"+(isOpen()?"":"（停止中）"),floorGuide));
 if(here==="shopping")c.append(button("◇ 店舗一覧",shopGuide));
 if(typeof ROOM_CONTENT!=="undefined")for(const key of ROOM_CONTENT.routes[here]||[])c.append(button("◇ "+ROOM_CONTENT.panels[key].title,()=>roomPanel(key),"cmd room-action"))
}
function syncNPC(){
 const now=activeResident(),h=time().h,band=h<12?"morning":h<17?"day":"evening";
 if(npcVisible===now){if(["KAEDE","CHIAKI","MIA","JYURI"].includes(now)&&lastCostume!==costume()){lastCostume=costume();setPose(now,pose||"neutral")}if(now==="LiSA"&&lastGreetingBand!==band){lastGreetingBand=band;if(!talking){setPose(now,"wave");say(greeting(now),"LiSA")}}return}
 lastGreetingBand=now==="LiSA"?band:null;lastCostume=["KAEDE","CHIAKI","MIA","JYURI"].includes(now)?costume():null;
 const previous=npcVisible;const wasTalking=talking;
 npcVisible=now;talking=false;chatIndex=0;
 el("scene").className=el("scene").className.replace(" talking","");
 refreshResident(now);
 if(now==="LiSA"||now==="MASAYUKI"||now==="FAIRY_MIA"||newResidentChat[now]||(now==="KOBA"&&here==="app")){say(greeting(now),residentName(now))}
 else if(previous==="FAIRY_MIA"){say("妖精ミアの姿が淡い光に溶け、約束の木へ還っていった。","探索")}
 else if(wasTalking&&previous){say(residents[previous].name+"は次の場所へ向かったようです。","案内")}
 renderCommands()
}
function startTalk(){
 const id=activeResident();if(!id||talking||eventState||fairyStory)return;
 talking=true;chatIndex=0;clock();setPose(id,defaultPose(id));say(greeting(id),residentName(id));renderCommands()
}
const kobaLabChat={topics:[["研究室案内","guide"],["機材の話","equipment"],["開発の話","development"],["秘密の話","secret"],["雑談する","casual"]],lines:{
 guide:{text:"ゲーム開発室は全部で4本だ。CHIAKIの撮影ゲームに、Y0SH1T3RUのタワージャンプもあるぞ！アプリ開発室ではLIS PHOTO NAVIを試せる。好きな方へ行ってみてくれ！",pose:"neutral"},
 equipment:{text:"カメラは設定を考えるのも面白いんだよな。LIS PHOTO NAVIには露出計算やND計算、撮影設定の目安があるぞ。",pose:"equipment"},
 development:{text:"懐かしい液晶ゲームから、オリジナルの脱出ゲームまで。自分たちのアイデアを形にするのがこの研究室だ！",pose:"think"},
 secret:{text:"夜のPARUPUNTEには、ちょっと不思議な仕掛けがあるらしいぞ。おっと……詳しくは脱出ゲームを遊んでみてくれ！",pose:"surprise"},
 casual:[{text:"集中して開発してると、つい腹が減るんだよな。そろそろコーヒーでも飲みたいな。",pose:"neutral"},{text:"ヨシテルも相変わらずカメラ好きだよな。新しい作品を作るのは面白いもんだ！",pose:"think"}]
}};
const receptionChat={
 LiSA:{guide:{text:"地下1階はLIS SHOP、1階はカフェ、2階は漫画ラウンジ・図書館とKAEDEさんの民俗学研究所、3階はMUSIC & THEATER、4階はCREATIVE LABです♪ RFのPHOTO GALLERYは準備中ですよ。",pose:"tablet"},hours:{text:"営業時間は午前10時から午後8時までです。夜間は警備員の正幸さんが担当しますよ♪",pose:"tablet"},town:{text:"商店街にはRUIさんのお店やSUMIREさんのお花屋さんがありますよ。ソングバード公園の約束の木も、ぜひ見てみてくださいね！",pose:"tablet"},secret:{text:"ソングバード公園の約束の木には、ちょっと不思議なお話があるみたいですよ♪",pose:"sweet"},casual:[{text:"今日も遊びに来てくださって、ありがとうございます♪",pose:"sweet"},{text:"オーナーさんとKOBAさん、仲良しなんですよ。たまにカメラの話で盛り上がってます♪",pose:"sweet"}]},
 MASAYUKI:{hours:{text:"営業は10時から20時までです。明日もお待ちしております。"},access:{text:"申し訳ございません。閉店後はエントランスまでです。各階へのご入館は営業時間内にお願いいたします。"},town:{text:"夜の結彩町もいいもんですよ。街の散策はできますが、お店の営業時間はご確認くださいね。"},casual:[{text:"この仕事をしていると、街の静かな夜が好きになりますね。"},{text:"昼間はLiSAさん、夜間は私が担当しております。どうぞ気をつけてお帰りください。"}]}
};
function talk(topic){
 const id=activeResident();if(!talking||!id||id!==npcVisible||fairyStory)return;
 if((id==="MIA"||id==="FAIRY_MIA")&&topic==="fairySecret"){if(fairyLinked()){setPose(id,"think");
 if(metMia()){say(fairyHere()?"あの子が作る歌の続きを聴くの、楽しみだな。どうしてあの姿を借りたのかは……まだ内緒。":"さっきの歌、続きを考えてるところ。次は二人で歌うって約束したんだ♪",residentName(id));return}
 say(fairyHere()?"この木は『また会おう』という願いを大切にしてきたんだ。歌が響くたび、その想いが小さな光になるの。":"えっ？ 公園で私にそっくりな妖精に会ったの？ ……ふふっ、不思議なこともあるんだね♪",residentName(id))}return}
 if(fairyHere(id)){if(topic==="tree"){startFairyStory();return}const line=topic==="form"?"私は約束の木に宿る精霊。木と共鳴してMIAの姿を借りているの。MIA本人とは別の存在だよ♪ なぜこの姿なのかは……まだ秘密ね。":topic==="casual"?fairyCasual[chatIndex++%fairyCasual.length]:null;if(line){setPose(id,topic==="form"?"think":"wave");say(line,"妖精ミア")}return}
 if(id==="KOBA"&&here==="app"){const d=kobaLabChat.lines,line=topic==="casual"?d.casual[chatIndex++%d.casual.length]:d[topic];if(line){setPose(id,line.pose);say(line.text,"KOBA")}return}
 if(id==="KOBA"){const d=chats[here];say(topic==="casual"?d.casual[chatIndex++%d.casual.length]:d[topic],"KOBA");return}
 if(id==="LiSA"&&topic==="fortune"){const fortunes=["大吉｜小さな発見が、素敵なアイデアにつながりそう♪","中吉｜お気に入りの作品に出会えそう♪","小吉｜ゆっくり休んで、気の向くままに散歩してみてね♪","吉｜好きなことを楽しむ時間が、今日の彩りになりそう♪"];setPose(id,"sweet");say(fortunes[Math.floor(Math.random()*fortunes.length)],"LiSA");return}
 const d=newResidentChat[id]?.lines||receptionChat[id],line=topic==="casual"?d.casual[chatIndex++%d.casual.length]:d[topic];
 if(!line)return;setPose(id,line.pose||"neutral");say(line.text,residents[id].name)
}
function endTalk(){
 const id=activeResident();talking=false;clock();
 if(id)setPose(id,"neutral");
 say(id?residentName(id)+"との会話を終えました。引き続き街を探索できます。":"引き続き街を探索できます。");
 renderCommands()
}
el("npc").onclick=startTalk;
function renderHotspots(){
 const s=scenes[here],root=el("hotspots");root.replaceChildren();
 for(const [dest,label,x,y] of s.links){const hot=button("› "+label+(canEnter(dest)?"":"・閉店"),()=>go(dest),canEnter(dest)?"hot":"hot locked");hot.style.left=x+"%";hot.style.top=y+"%";root.append(hot)}
 if(here===FAIRY_EVENT.place){const hot=button(fairyHere()?"◇ 約束の木に触れる":"◇ 約束の木を調べる",examineTree,fairyHere()?"hot fairy-action":"hot");hot.style.left="41%";hot.style.top="53%";root.append(hot)}
 if(s.floor){const hot=button("◇ エレベーター",floorGuide,"hot"+(isOpen()?"":" locked"));hot.style.left=(here==="entrance"?45:50)+"%";hot.style.top=(here==="entrance"?51:10)+"%";root.append(hot)}
}
function go(id){
 if(!scenes[id]||riding)return false;
 if(!canEnter(id)){if(!eventState)denyEntry(id);return false}
 if(eventState)finishEvent(false,true);
 if(fairyStory)finishFairyStory(false,true);
 here=id;talking=false;npcVisible=undefined;chatIndex=0;pose=null;lastAccessSignature="";
 const s=scenes[id],im=el("background");im.src=getArt(id);im.alt=s.area+" "+s.name;
 im.className=s.crop?"cropped":"";
 if(s.crop){const [x,y,w]=s.crop;im.style.setProperty("--crop-scale",100/w+"%");im.style.setProperty("--crop-left",-100*x/w+"%");im.style.setProperty("--crop-top",-100*y/w+"%")}
 el("area").textContent=s.area;el("location").textContent=s.name;
 say(s.desc+(id==="park"&&fairyActive()?" 約束の木の方から淡い光が見える。":""));clock();return true
}
function openModal(title){returnFocus=document.activeElement;el("modalTitle").textContent=title;el("modalContent").replaceChildren();el("overlay").classList.add("open");el("close").focus();return el("modalContent")}
function closeModal(){el("overlay").classList.remove("open");if(returnFocus&&document.contains(returnFocus))returnFocus.focus()}
el("close").onclick=closeModal;el("overlay").onclick=e=>{if(e.target===el("overlay"))closeModal()};document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();if(e.key==="Tab"&&el("overlay").classList.contains("open")){const f=[...el("overlay").querySelectorAll("button:not(:disabled), a[href]")];if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===f.at(-1)){e.preventDefault();f[0].focus()}}});
function note(parent,txt){const p=document.createElement("p");p.className="note";p.textContent=txt;parent.append(p)}
const groups=[["結彩駅", ["platform", "concourse", "gallery", "exterior", "aerial"]], ["駅前通り・PARUPUNTE", ["main", "parupunte", "entrance", "cafe", "manga", "library", "kaede", "kaede2", "music", "cinemalobby", "cinema", "app", "gameLab", "appLab", "b1", "goodsShop", "digitalShop"]], ["PARUPUNTE CYCLE", ["cycle", "cycle2"]], ["結彩商店街", ["shopping", "aoba", "ruelle_out", "ruelle", "sumire_out", "sumire", "sumire2", "sumire_up", "coffee_out", "coffee", "coffee2", "coffee_up"]], ["ソングバード公園", ["park", "parkview"]]];
function title(parent,text){const h=document.createElement("div");h.className="group-title";h.textContent=text;parent.append(h)}
function tile(id){
 const sc=scenes[id],b=button("",()=>{closeModal();go(id)},"tile"+(id===here?" current":"")+(canEnter(id)?"":" closed"));
 const im=new Image();im.loading="lazy";im.decoding="async";im.src=getArt(id);im.alt="";const txt=document.createElement("span");txt.textContent=sc.name+(id===here?"（現在地）":"");
 if(sc.gate){const detail=document.createElement("small");detail.textContent=shopStatus(sc.gate);txt.append(detail)}
 const pid=Object.keys(residents).find(x=>residentPlace(x)?.place===id);if(pid&&canEnter(id)){const p=document.createElement("small");p.className="npc-marker"+(residents[pid].gender==="female"?" female":"");p.textContent=id===FAIRY_EVENT.place&&pid==="FAIRY_MIA"&&fairyActive()?"◇ 不思議な光":"◇ "+residents[pid].name+" 在席";txt.append(p)}
 const evt=availableEvent(id);if(evt){const p=document.createElement("small");p.className="event-marker";p.textContent="◇ "+evt.title+(eventSeen.has(evt.id)?"（再生済み）":"");txt.append(p)}
 b.append(im,txt);b.disabled=!canEnter(id);return b
}
function tilegrid(m,ids){const g=document.createElement("div");g.className="tiles";for(const id of ids)g.append(tile(id));m.append(g)}
el("direct").onclick=()=>{const m=openModal("ダイレクト移動");for(const [group,ids] of groups){title(m,group);tilegrid(m,ids)}};
el("map").onclick=()=>{const m=openModal("結彩町の案内"),im=new Image();im.src=art.aerial;im.alt="結彩駅からの街の全景";im.className="mapimg";m.append(im);title(m,"主要エリアへ移動");tilegrid(m,["exterior","main","parupunte","shopping","park"]);note(m,"移動先を選ぶと直接移動します。探索しながら移動する場合は、画面内の案内やコマンドを選んでください。")};
function guideList(m,rows){const g=document.createElement("div");g.className="guide-list";for(const [name,status] of rows){const row=document.createElement("div"),label=document.createElement("span"),tag=document.createElement("small");row.className="guide-item";label.textContent=name;tag.textContent=status;row.append(label,tag);g.append(row)}m.append(g)}
const floors=[["RF","PHOTO GALLERY",null],["4F","CREATIVE LAB","app"],["3F","MUSIC & THEATER","music"],["2F","COMIC & LIBRARY","manga"],["1F","受付・カフェ","entrance"],["B1","LIS SHOP","b1"]];
function chime(){
 if(!soundEnabled)return;
 try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;const ctx=new AC();ctx.resume();for(const [i,f] of [659.25,880].entries()){const osc=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+i*.14;osc.type="sine";osc.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.065,t+.025);g.gain.exponentialRampToValueAtTime(.001,t+.22);osc.connect(g);g.connect(ctx.destination);osc.start(t);osc.stop(t+.25)}setTimeout(()=>ctx.close(),900)}catch(e){}
}
function rideElevator(id){
 if(riding||!id||!isOpen()||!canEnter(id)){if(!isOpen())say("営業時間外です。エレベーターは停止中です。",here==="entrance"?"正幸":"案内");return false}
 closeModal();riding=true;el("elevatorFloor").textContent=scenes[id].floor||"1F";el("elevatorAnim").className="elevator-anim active";chime();
 setTimeout(()=>{riding=false;el("elevatorAnim").className="elevator-anim";if(isOpen()&&canEnter(id)){go(id)}else{go("entrance");say("閉店時刻になりました。受付へ戻りました。","正幸")}},850);return true
}
function floorGuide(){
 if(riding)return;
 const m=openModal("PARUPUNTE エレベーター"),g=document.createElement("div");g.className="elevator-grid";note(m,businessText());
 for(const [floor,name,id] of floors){const b=button("",()=>rideElevator(id),"floor-button"),f=document.createElement("strong"),n=document.createElement("span"),st=document.createElement("small");f.textContent=floor;n.textContent=name;st.textContent=!id?"準備中":!isOpen()?"停止中":scenes[here].floor===floor?"現在階":"移動";b.append(f,n,st);b.disabled=!id||!isOpen()||scenes[here].floor===floor;g.append(b)}
 m.append(g);if(isOpen()&&here==="entrance"){m.append(button("1F カフェへ",()=>{closeModal();go("cafe")}))}
 if(isOpen()&&here==="cafe"){m.append(button("1F 受付へ",()=>{closeModal();go("entrance")}))}
 const sound=button(soundEnabled?"到着音：ON":"到着音：OFF",()=>{soundEnabled=!soundEnabled;sound.textContent=soundEnabled?"到着音：ON":"到着音：OFF"},"tool");m.append(sound);
 note(m,isOpen()?"RFは準備中です。現在階の別室は探索コマンドで移動できます。":"営業時間外のためエレベーターは停止中です。エントランスで正幸さんとお話しいただけます。")
}
function roomPanel(key){
 const data=ROOM_CONTENT.panels[key];if(!data||!(ROOM_CONTENT.routes[here]||[]).includes(key))return;
 if(data.action==="music"&&typeof openMusicStation==="function"){openMusicStation();return}
 const m=openModal(data.title);
 if(data.intro)note(m,data.intro);
 const list=document.createElement("div");list.className="home-work-list";
 const works=data.category?HOME_CONTENT.categories.find(c=>c.id===data.category).works.filter(w=>!data.exclude?.includes(w.title)):data.works||[];
 for(const w of works)list.append(homeWork(null,w));
 if(data.news)for(const item of HOME_CONTENT.news)list.append(homeWork(null,{title:item.title,detail:item.date+"｜"+item.detail,info:true}));
 if(list.children.length)m.append(list);
 if(data.body)note(m,data.body);
 if(data.destination)m.append(button(data.destination.label,()=>{closeModal();go(data.destination.scene)},"tool"));
 if(data.pending)note(m,"作品・公式リンクは順次移植予定です。");
}
function shopGuide(){const m=openModal("結彩商店街｜店舗案内");guideList(m,[["RUELLE",shopStatus("ruelle")],["SUMIRE すみれ花店",shopStatus("sumire")],["青葉写真館","外観を探索可能"],["23:47 COFFEE",shopStatus("coffee")],["つくし書房","準備中"],["こもれびベーカリー","準備中"],["やまぐち青果","準備中"]]);tilegrid(m,["ruelle_out","sumire_out","coffee_out","aoba"]);note(m,"営業時間は試作版の仮設定です。")}
el("reset").onclick=()=>go("platform");
document.getElementById("clockTest")?.remove();
go("platform");setInterval(clock,1000);
