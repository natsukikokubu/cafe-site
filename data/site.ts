// ここを書き換えるだけで、サイト全体の文言が変わります。
// 【仮】と書いてある部分は、素材が届いたら差し替えてください。

export const site = {
  name: "COFFEE BASE MEGURO",
  tagline: "【仮】木漏れ日のなかで、ゆっくり一杯。",
  description: "【仮】自家焙煎のコーヒーと手づくりの焼き菓子のお店です。",

  concept: {
    title: "街のコーヒーの、拠点。",
    body: [
      "朝7時、まだ静かな目黒の街で店を開けます。",
      "出勤前の一杯も、休日の朝ごはんも、帰り道の一休みも。",
      "ひとりでも、家族でも、わんちゃんと一緒でも。",
      "いつ戻ってきても変わらずそこにある、コーヒーの基地でありたい。",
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
    { label: "営業時間", value: "07:00 – 18:00（土日祝も営業）" },
    { label: "定休日", value: "なし" },
    { label: "ご予約", value: "ご予約は承っておりません" },
    { label: "お支払い", value: "クレジットカード・電子マネー・QRコード決済がご利用いただけます" },
  ],

  access: {
    address: "東京都目黒区目黒2-8-8 LUMIEC MEGURO 1F",
    station: "目黒駅 西口より徒歩7分",
    tel: "03-6826-9564",
    // Googleマップで店舗を検索 →「共有」→「地図を埋め込む」→ src="..." の中身を貼る
    mapEmbedUrl:
      "https://www.google.com/maps?q=%E6%9D%B1%E4%BA%AC%E9%83%BD%E7%9B%AE%E9%BB%92%E5%8C%BA%E7%9B%AE%E9%BB%922-8-8&output=embed",
  },

  instagram: "https://www.instagram.com/coffeebase.meguro/",
};

export type Site = typeof site;
