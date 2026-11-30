// ここを書き換えるだけで、サイト全体の文言が変わります。
// 【仮】と書いてある部分は、素材が届いたら差し替えてください。

export const site = {
  name: "【仮】Cafe Komorebi",
  tagline: "【仮】木漏れ日のなかで、ゆっくり一杯。",
  description: "【仮】自家焙煎のコーヒーと手づくりの焼き菓子のお店です。",

  concept: {
    title: "コンセプト",
    body: [
      "【仮】駅から少し離れた住宅街の、小さなカフェです。",
      "【仮】豆は毎週店内で焙煎し、焼き菓子は毎朝ひとつずつ焼いています。",
      "【仮】おひとりでも、ご友人とでも、気軽に立ち寄ってください。",
    ],
    image: "/images/concept.jpg", // public/images/ に置いた画像
  },

  menu: [
    {
      category: "コーヒー",
      items: [
        { name: "【仮】本日のブレンド", price: 550, note: "ホット / アイス" },
        { name: "【仮】カフェラテ", price: 620 },
        { name: "【仮】ハンドドリップ（シングルオリジン）", price: 700 },
      ],
    },
    {
      category: "ドリンク",
      items: [
        { name: "【仮】紅茶", price: 550 },
        { name: "【仮】自家製レモネード", price: 600 },
      ],
    },
    {
      category: "フード・スイーツ",
      items: [
        { name: "【仮】チーズケーキ", price: 500 },
        { name: "【仮】季節のタルト", price: 580 },
        { name: "【仮】ホットサンド", price: 850, note: "11:00〜14:00" },
      ],
    },
  ],
  menuNote: "表示価格はすべて税込です。",

  hours: [
    { label: "営業時間", value: "【仮】10:00 – 18:00（L.O. 17:30）" },
    { label: "定休日", value: "【仮】毎週水曜日・第3木曜日" },
  ],

  access: {
    address: "【仮】〒000-0000 東京都○○区○○ 1-2-3",
    station: "【仮】○○駅 東口より徒歩5分",
    tel: "【仮】03-0000-0000",
    // Googleマップで店舗を検索 →「共有」→「地図を埋め込む」→ src="..." の中身を貼る
    mapEmbedUrl:
      "https://www.google.com/maps?q=%E6%9D%B1%E4%BA%AC%E9%A7%85&output=embed",
  },

  instagram: "", // 例: "https://www.instagram.com/xxxx"
};

export type Site = typeof site;
