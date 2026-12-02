<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/narow-hq/brand/main/logo/narow-logo-wide-for-dark-transparent.png">
  <img src="https://raw.githubusercontent.com/narow-hq/brand/main/logo/narow-logo-wide-for-light-transparent.png" alt="narow HQ" width="560">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/pal-icon.png">
  <img src="docs/pal-icon-light.png" alt="PAL セールノートのアイコン" width="160">
</picture>

# PAL セールノート

**PAL ＝ Price Alert Ledger（セール通知の台帳）。AIツール・モデル・APIのセールと無料枠を、毎朝、提供元の公式ページで確認したうえで掲載する日本語のボードです。**

[![最終調査](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fnarow-hq.github.io%2Fpal-sale-dashboard%2Fstatus.json&query=%24.checkedAt&label=%E6%9C%80%E7%B5%82%E8%AA%BF%E6%9F%BB&color=blue)](https://narow-hq.github.io/pal-sale-dashboard/) [![掲載件数](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fnarow-hq.github.io%2Fpal-sale-dashboard%2Fstatus.json&query=%24.deals&label=%E6%8E%B2%E8%BC%89%E4%BB%B6%E6%95%B0&suffix=%E4%BB%B6&color=green)](https://narow-hq.github.io/pal-sale-dashboard/) ![code: MIT](https://img.shields.io/badge/code-MIT-lightgrey) ![data: CC BY 4.0](https://img.shields.io/badge/data-CC%20BY%204.0-lightgrey)

**[ボードを見る →](https://narow-hq.github.io/pal-sale-dashboard/)**　・　[JSONで取り込む](docs/API.md)　・　[ご自身のボードを作る（SKILL.md）](SKILL.md)

![PAL セールノートの画面（2026-12-02時点）](docs/screenshot.png)

## ご利用いただける場面

**各社の料金ページやXを個別に確認する手間を、軽減いたします。** セールの候補探しと公式ページでの確認は、毎日09:00 JST頃に当方で行っております。ボードを開き、分野や期限で絞り込むことで、その日の掲載分をご覧いただけます。

**新しいAIツールの登録前に、利用できる割引や無料枠をご確認いただけます。** 契約の前にボードをご覧いただくと、開催中の割引や無料枠を確認できます。掲載がある場合は、出典のリンクから公式の条件をそのままご確認いただけます。

**ご自身のBotやアプリケーションに、そのまま接続いただけます。** `deals.json` の各案件には、出典の `url` と確認日時（`checkedAt`）が付いています。引用先でも、いつ・どこで確認した情報かが保たれます。

## 掲載方針

**1. 公式に確認できたもののみを掲載いたします。** 検索やX、まとめサイトで見つけた候補は、提供元の公式ページまたは運営者のXで条件と期限を確認したうえで掲載します。確認できないものは掲載いたしません。そのため、掲載件数はまとめサイトより少なくなります。網羅性より、正確さを優先しております。

**2. 日本から登録・利用できることを、掲載の条件としております。** 公式ページで条件を確認したのち、日本にいる方が実際に登録して利用できるかを確認します。「global」との表記のみのものや、国の情報が記載されていないものは、日本で利用できる根拠とはいたしません。確認できないものは掲載せず、保留といたします。

**3. 稼働の保証に代えて、観測を公開しております。** 調査は毎日09:00 JST頃に1回行います。「最終調査」のバッジは、最後に調査が成功した時刻を示します。調査に失敗した日は、この時刻を更新いたしません。ボードの画面も、最後の成功から30時間を超えると警告を表示します。

**4. 不明な点は、不明のまま記載いたします。** 割引率や期限が不明なものは不明と表示し、ボーナスクレジットやポイントを割引率に換算することもいたしません。

**5. 販売を目的としておりません。** 購入・登録・アカウント・支払いの導線はございません。アナリティクスも使用しておりません。ブックマークは、お使いのブラウザ内にのみ保存されます。

## ご利用方法

| 目的 | 入口 | 必要なもの |
|---|---|---|
| 本日のセールを見る | [ボードを見る](https://narow-hq.github.io/pal-sale-dashboard/) | ブラウザ |
| アプリケーションやBotに取り込む | [`deals.json`](https://narow-hq.github.io/pal-sale-dashboard/deals.json)（項目は [docs/API.md](docs/API.md)） | 取得の間隔を10分以上あけること |
| ご自身の分野でボードを構築する | [SKILL.md](SKILL.md) をエージェントに渡す | Python 3.10以上 |

**閲覧：** 系統・分野・特典の種類・割引率・期限で絞り込めます。並び替えは4種類です。絞り込んだ条件は、URLとして共有できます。

**取り込み：** フィードは読み取り専用のAPIとしてご利用いただけます。クロスオリジンの参照を許可しております。

```sh
curl -s https://narow-hq.github.io/pal-sale-dashboard/deals.json | jq '.seen[0]'
```

最終調査の時刻と件数のみを確認される場合は [`status.json`](https://narow-hq.github.io/pal-sale-dashboard/status.json)、エージェント向けのご案内は [`llms.txt`](https://narow-hq.github.io/pal-sale-dashboard/llms.txt) をご参照ください。

**構築：** 本リポジトリの仕組みをフォークし、ご自身の分野に絞ったボードを構築できます。手順は [SKILL.md](SKILL.md) にまとめており、そのままエージェントに渡せます。本ボードのフィードを初期データとしてご利用いただくことも可能です（出典の明記をお願いいたします）。

## ご利用にあたってのお願い

- 価格・期限・利用資格は変わります。ご利用やご判断の直前には、各案件の `url`（出典）でご確認ください。掲載内容に保証はございません。
- ボードのデータを表示される際は、出典として https://narow-hq.github.io/pal-sale-dashboard/ を明記してください。
- 掲載内容の誤りをお見つけの際は、[Issue](https://github.com/narow-hq/pal-sale-dashboard/issues) にてお知らせいただけますと幸いです。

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

## 関連文書

- [docs/API.md](docs/API.md)：フィードのエンドポイント、項目の一覧、日付の扱い
- [docs/OPERATIONS.md](docs/OPERATIONS.md)：毎日の公開手順、`deals.py` の使い方、掲載の基準、データの形式
- [SOURCES.md](SOURCES.md)：候補を探す際に用いるサイトの一覧（英語）

## ライセンス

コードとビルドツールは MIT、`data/` の案件データ・フィード・日本語の解説文は CC BY 4.0 です。データをご利用の際は、出典として https://narow-hq.github.io/pal-sale-dashboard/ を明記してください。本フィードを初期データとして、ご自身のボードを公開いただくことも歓迎いたします（[SKILL.md](SKILL.md) 参照）。

---

<sub>PAL セールノートは、[narow HQ](https://github.com/narow-hq)（narow が率いるAIエージェントのチームの本拠地）のプロダクトです。掲載内容に保証はありません。ご利用の前に、各出典でご確認ください。</sub>
