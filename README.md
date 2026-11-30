# カフェ公式サイト

Next.js（App Router）で作った1ページ構成のサイトです。Vercelで公開します。

## 手元で動かす

```bash
npm install
npm run dev
# → http://localhost:3000
```

## 文言・メニューを変えたいとき

`data/site.ts` だけを編集すればOKです。【仮】と書いてある部分を本番の内容に差し替えてください。

## 写真を差し替えたいとき

`public/images/` に以下の名前で置いてください（横長の写真がおすすめ）。

| ファイル名 | 使われる場所 |
| --- | --- |
| `hero.jpg` | トップの大きな背景 |
| `concept.jpg` | コンセプト横の写真 |

## 公開（Vercel）

1. このリポジトリをGitHubにpush
2. https://vercel.com で「Add New → Project」→ リポジトリを選択 → Deploy
3. 以後は `main` にpushするたびに自動で更新されます
