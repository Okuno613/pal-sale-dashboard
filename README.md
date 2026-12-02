# PAL セールノート

（PAL ＝ Price Alert Ledger。セール通知の台帳）

**AIツール・モデル・APIのセールと無料枠を、毎朝 公式ページで裏取りしてから載せる日本語のボードです。**

[![最終調査](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fokuno613.github.io%2Fpal-sale-dashboard%2Fstatus.json&query=%24.checkedAt&label=%E6%9C%80%E7%B5%82%E8%AA%BF%E6%9F%BB&color=blue)](https://okuno613.github.io/pal-sale-dashboard/) [![掲載件数](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fokuno613.github.io%2Fpal-sale-dashboard%2Fstatus.json&query=%24.deals&label=%E6%8E%B2%E8%BC%89%E4%BB%B6%E6%95%B0&suffix=%E4%BB%B6&color=green)](https://okuno613.github.io/pal-sale-dashboard/) ![code: MIT](https://img.shields.io/badge/code-MIT-lightgrey) ![data: CC BY 4.0](https://img.shields.io/badge/data-CC%20BY%204.0-lightgrey)

**[ボードを開く →](https://okuno613.github.io/pal-sale-dashboard/)**　・　[JSONで取り込む](docs/API.md)　・　[自分のボードを作る（SKILL.md）](SKILL.md)

![PAL セールノートの画面（2026-12-02時点）](docs/screenshot.png)

## 使うと、何が変わるか

**朝、各社の料金ページやXを一つずつ回る手間を減らせます。** セールの候補を探して公式ページで確かめる作業は、毎日09:00 JST頃にこちらで済ませています。ボードを開いて、気になる分野や期限で絞り込めば、その日の分が見られます。

**登録する前に、使える割引や無料枠があるかを先に見られます。** 新しいAIツールを契約する前に、ボードで開催中の割引や無料枠を確かめられます。載っていれば、条件は出典リンクから公式の文面でそのまま確かめられます。

**自分のBotやアプリに、そのままつなげます。** `deals.json` の各案件には、出典の `url` と確認した日（`checkedAt`）が付いています。引用した先でも、どこで・いつ確かめた情報かが残ります。

## このボードについて

**載せるのは、公式で確かめられたものだけです。** まとめサイトやXで見つけた候補は、提供元の公式ページか運営者のXで、条件と期限を確かめてから載せます。確かめられないものは載せません。そのため件数はまとめサイトより少なくなります。網羅より、確かさのほうを選んでいます。

**日本から登録して使えるかも、掲載の条件です。** 公式ページで条件を確かめたあと、日本にいる人が実際に登録して使えるかを確かめます。「global」と書いてあるだけのものや、国の情報が書かれていないものは、日本で使える根拠にしません。確かめられないものは載せずに保留にします。

**動いているかどうかは、上のバッジで見えます。** 調査は毎日09:00 JST頃に1回です。「最終調査」のバッジは、最後に調査が成功した時刻を示します。調査に失敗した日は、この時刻を更新しません。ボードの画面も、最後の成功から30時間を超えると警告を出します。

**分からないことは、分からないまま書きます。** 割引率や期限が不明なものは不明と表示し、ボーナスクレジットやポイントを割引率に換算することもしません。

**何も売っていません。** 購入・登録・アカウント・支払いの導線はありません。アナリティクスもありません。ブックマークは、お使いのブラウザの中にだけ保存されます。

## 使い方

| したいこと | 入口 | 要るもの |
|---|---|---|
| 今日のセールを見る | [ボードを開く](https://okuno613.github.io/pal-sale-dashboard/) | ブラウザ |
| 自分のアプリやBotに取り込む | [`deals.json`](https://okuno613.github.io/pal-sale-dashboard/deals.json)（項目は [docs/API.md](docs/API.md)） | 取得の間隔を10分以上あけること |
| 自分の好きなジャンルでボードを立てる | [SKILL.md](SKILL.md) をエージェントに渡す | Python 3.10以上 |

**見る：** 系統・分野・特典の種類・割引率・期限で絞り込めます。並び替えは4種類です。絞り込んだ条件はURLで人に渡せます。

**取り込む：** フィードは読み取り専用のAPIとして使えます。クロスオリジンの参照を許可しています。

```sh
curl -s https://okuno613.github.io/pal-sale-dashboard/deals.json | jq '.seen[0]'
```

最終調査の時刻と件数だけなら [`status.json`](https://okuno613.github.io/pal-sale-dashboard/status.json)、エージェント向けの案内は [`llms.txt`](https://okuno613.github.io/pal-sale-dashboard/llms.txt) にあります。

**作る：** このリポジトリの仕組みをフォークして、自分の好みのジャンルに絞ったボードを作れます。手順は [SKILL.md](SKILL.md) にまとめてあり、そのままエージェントに渡せます。このボードのフィードを初期データにして始めることもできます（出典の明記をお願いします）。

## 使うときのお願い

- 価格・期限・利用資格は変わります。使う直前や、判断する直前には、各案件の `url`（出典）で確かめてください。掲載内容に保証はありません。
- ボードのデータを表示するときは、出典として https://okuno613.github.io/pal-sale-dashboard/ を書いてください。
- 誤りを見つけたら、[Issue](https://github.com/Okuno613/pal-sale-dashboard/issues) で教えてもらえると助かります。

<details>
<summary>手元で動かす</summary>

ビルドには Python 3.10 以上が必要です（追加パッケージ不要）。npm スクリプトは `python` / `python3` / `py` のうち実際に動くものを自動で選んで起動します（Windows の Microsoft Store スタブは回避されます）。Node.js 20 以上は、チェック・テスト・ビルドの実行に使います。

```sh
npm run build
npm start
# http://localhost:3000
npm run check
npm test
```

</details>

## もっと詳しく

- [docs/API.md](docs/API.md)：フィードのエンドポイント、項目の一覧、日付の扱い
- [docs/OPERATIONS.md](docs/OPERATIONS.md)：毎日の公開手順、`deals.py` の使い方、掲載の基準、データの形式
- [SOURCES.md](SOURCES.md)：候補を探すときに使うサイトの一覧（英語）

## ライセンス

コードとビルドツールは MIT、`data/` の案件データ・フィード・日本語の解説文は CC BY 4.0 です。データを使うときは、出典として https://okuno613.github.io/pal-sale-dashboard/ を書いてください。このフィードを初期データにして、自分のボードを公開する使い方も歓迎します（[SKILL.md](SKILL.md) 参照）。
