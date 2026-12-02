---
name: personal-sale-board
description: >
  PALセールノートの仕組みをフォークして、自分の好みに特化したセール情報ボードを
  ローカルに作り、毎朝のエージェント更新で運用する。対象:「特定のジャンルのセール・
  無料枠情報を集約したダッシュボードが欲しい」「エージェントに毎朝の調査〜公開まで
  任せたい」。依存ゼロの静的サイト＋Python CLI（deals.py）で、バックエンド不要。
license: MIT (code) / CC BY 4.0 (data, with attribution)
---

# 自分用セールボードを作る（PALセールの型）

上流リポジトリ: https://github.com/Okuno613/pal-sale-dashboard
データはそのまま我々のもの、仕組みはあなたのエージェントに渡す型です。

## 前提

- Python 3.10以上（追加パッケージ不要）
- Node.js 20以上（npmスクリプトの実行に必要。Pythonの起動は `scripts/py.mjs` が `python` / `python3` / `py` から自動で選ぶ）
- 静的サイトを置ける場所（GitHub Pages、Object Storage、ローカルでも可）
- Windowsで `deals.py` を直接叩くときは `python -X utf8` を使う（`python3` はMicrosoft Storeのスタブで失敗することがある。npmスクリプト側は自動で回避される）

## 手順

1. リポジトリをフォークまたはクローンする
   ```sh
   gh repo clone <あなたのアカウント>/pal-sale-dashboard
   ```
2. 初期データを自分のジャンルに絞って種付けする（任意）
   上流のフィード https://okuno613.github.io/pal-sale-dashboard/deals.json から、
   `seen` 配列を `group`・`field` で絞り込んで `data/seen.json` の `seen` に入れて公開する。
   利用時はダッシュボードURLを出典として明記する（CC BY 4.0）。
   種無しで始めるなら `{ "checked_at": "<ISO>", "seen": [] }` でよい。
3. `data/catalog.json` の `group`・`field`・`campaignType` の語彙を自分のジャンルに合わせて
   書き換える（UIの絞り込みはこの値を使う）
4. 動作確認する
   ```sh
   python -X utf8 build.py
   npm run check
   npm test
   npm start   # http://localhost:3000
   ```
5. GitHub Pages を `dist/` 配信で有効化し、`main` push で自動ビルドする
6. 毎朝の更新はエージェントに任せる。deals.py がJSONの読み書き・テスト・公開確認を引き受けるので、
   エージェントには次の約束を守るプロンプトを与える
   ```sh
   python -X utf8 deals.py list              # 開催中案件を1行ずつ
   python -X utf8 deals.py show <語>         # 該当レコードのみ
   python -X utf8 deals.py upsert <file>     # 新規・条件変更だけ追加/更新
   python -X utf8 deals.py prune             # 終了14日以上をアーカイブ
   python -X utf8 deals.py publish -m "<要約>"  # checked_at→テスト→ビルド→push→Pages確認
   ```

## 調査エージェントに守らせる原則（上流で実運用されているもの）

- 掲載するのは公式ページまたは運営者Xで裏取り済みの案件のみ。推測・転記-onlyは不可
- 価格・期限・対象地域・自動更新の有無は出典URL付きで。未確認は「未確認」と書く
- 紹介リンク・個人データ・認証情報は絶対に載せない
- 日付のみの期限はJST当日の終わり、正確な時刻が分かる日はUTCオフセット付きで書く
- force push しない。公開失敗（`FAILED`/`NOT VERIFIED`）はその日だけ許容し、翌日再試行
- 30時間以上更新が無い場合、ダッシュボードは自動で警告を出す（この性質を活かすならSLA約束は書かない）

## 出力されるJSONの契約

`deals.json`: `{ "seen": [案件], "checkedAt": ISO, "syncedAt": ISO|null, "sourceAvailable": bool, "catalog": {...} }`
案件フィールド: `name` `url` `deadline` `titleJa` `group` `field` `offerType` `benefit` `description` `conditions` `discount` `starts` `checkedAt` `serviceSummary` `serviceUrl` `campaignType` `addedAt`（未知キーは公開時に破棄）

## 注意

- ライセンス: コードはMIT、データと解説文はCC BY 4.0。再配布時は出典を明記する
- 上流のフィードは読み取り専用APIとして公開中（CORS `*`、取得間隔10分以上）
- 間違いに気づいたら上流へ Issue を立てると系列の品質が上がる
