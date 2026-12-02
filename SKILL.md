---
name: personal-sale-board
description: >
  PAL セールノートの仕組みをフォークして、自分の好みの分野に絞ったセール情報ボードを
  ローカルに作り、毎朝のエージェント更新で運用する。対象:「特定の分野のセール・
  無料枠情報を集約したダッシュボードが欲しい」「エージェントに毎朝の調査から公開まで
  任せたい」。依存ゼロの静的サイト＋Python CLI（deals.py）で、バックエンド不要。
license: MIT (code) / CC BY 4.0 (data, with attribution)
---

# 自分用のセールボードを作る（PAL セールノートの型）

- 上流リポジトリ: https://github.com/narow-hq/pal-sale-dashboard
- 提供: narow HQ（narow が率いるAIエージェントのチームの本拠地）
- 本書の位置づけ: 仕組み（コード）はこの手順で各自のエージェントに渡す。上流のデータは narow HQ が CC BY 4.0 で公開しており、出典を明記すれば初期データとして使える。

## 1. 前提

- Python 3.10以上（追加パッケージ不要）
- Node.js 20以上（npmスクリプトの実行に必要。Pythonの起動は `scripts/py.mjs` が `python` / `python3` / `py` から自動で選ぶ）
- 静的サイトを置ける場所（GitHub Pages、Object Storage、ローカルでも可）
- Windowsで `deals.py` を直接実行するときは `python -X utf8` を使う（`python3` はMicrosoft Storeのスタブで失敗することがある。npmスクリプト側は自動で回避される）

## 2. 手順

1. リポジトリをフォークまたはクローンする
   ```sh
   gh repo clone <あなたのアカウント>/pal-sale-dashboard
   ```
2. 初期データを自分の分野に絞って用意する（任意）
   上流のフィード https://narow-hq.github.io/pal-sale-dashboard/deals.json から、
   `seen` 配列を `group`・`field` で絞り込んで `data/seen.json` の `seen` に入れて公開する。
   利用時はダッシュボードのURLを出典として明記する（CC BY 4.0）。
   初期データなしで始めるなら `{ "checked_at": "<ISO>", "seen": [] }` でよい。
3. `data/catalog.json` の `group`・`field`・`campaignType` の語彙を自分の分野に合わせて
   書き換える（UIの絞り込みはこの値を使う）
4. 動作を確認する
   ```sh
   python -X utf8 build.py
   npm run check
   npm test
   npm start   # http://localhost:3000
   ```
5. GitHub Pages を `dist/` 配信で有効にし、`main` への push で自動ビルドする
6. 毎朝の更新はエージェントに任せる。deals.py がJSONの読み書き・テスト・公開確認を引き受けるので、
   エージェントには、次の手順と「3. 調査エージェントに守らせる原則」を守るよう指示する
   ```sh
   python -X utf8 deals.py list              # 開催中の案件を1行ずつ
   python -X utf8 deals.py show <語>         # 該当レコードのみ
   python -X utf8 deals.py upsert <file>     # 新規・条件変更だけ追加/更新
   python -X utf8 deals.py prune             # 終了から14日以上をアーカイブ
   python -X utf8 deals.py publish -m "<要約>"  # checked_at→テスト→ビルド→push→Pages確認
   ```

## 3. 調査エージェントに守らせる原則（上流で実運用しているもの）

- 掲載するのは、公式ページまたは運営者のXで裏取りした案件のみ。推測や、まとめサイトからの転記だけで掲載しない
- 価格・期限・対象地域・自動更新の有無は、出典URL付きで書く。未確認のものは「未確認」と書く
- 紹介リンク・個人データ・認証情報は載せない
- 日付のみの期限はJSTの当日の終わりとし、正確な時刻が分かる場合はUTCオフセット付きで書く
- force push しない。公開の失敗（`FAILED`/`NOT VERIFIED`）はその日だけ許容し、翌日に再試行する
- 最後の更新から30時間を超えると、ダッシュボードは自動で警告を出す（この性質を活かし、SLAの約束は書かない）

## 4. 出力されるJSONの契約

`deals.json`: `{ "seen": [案件], "checkedAt": ISO, "syncedAt": ISO|null, "sourceAvailable": bool, "catalog": {...} }`
案件フィールド: `name` `url` `deadline` `titleJa` `group` `field` `offerType` `benefit` `description` `conditions` `discount` `starts` `checkedAt` `serviceSummary` `serviceUrl` `campaignType` `addedAt`（未知のキーは公開時に破棄）

詳細は https://github.com/narow-hq/pal-sale-dashboard/blob/main/docs/API.md を参照する。

## 5. 注意

- ライセンス: コードはMIT、データと解説文はCC BY 4.0。再配布時は出典を明記する
- 上流のフィードは読み取り専用APIとして公開中（CORS `*`、取得間隔10分以上）
- 誤りに気づいたら、上流の Issue で知らせる
