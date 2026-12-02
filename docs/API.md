# PAL セールノート 公開API仕様

本書は、PAL セールノートのフィードを取り込む開発者とエージェントのための仕様です。フィードは、そのまま読み取り専用のAPIとして利用できます。

## 1. エンドポイント

| ファイル | URL | 内容 |
|---|---|---|
| `deals.json` | https://narow-hq.github.io/pal-sale-dashboard/deals.json | 開催中の案件と、案件に紐づくメタデータ |
| `status.json` | https://narow-hq.github.io/pal-sale-dashboard/status.json | 最終調査の時刻と件数（機械可読のステータス） |
| `llms.txt` | https://narow-hq.github.io/pal-sale-dashboard/llms.txt | エージェント向けの案内 |

- クロスオリジンの参照を許可しています（`Access-Control-Allow-Origin: *`）。
- CDNのキャッシュは10分です。

```sh
curl -s https://narow-hq.github.io/pal-sale-dashboard/deals.json | jq '.seen[0]'
```

## 2. 更新と取得の間隔

- 更新は毎日09:00 JST頃の1回です。
- 取得の間隔は10分以上あけてください。

## 3. `deals.json` の構造

### 3.1 トップレベルのキー

| キー | 内容 |
|---|---|
| `seen` | 開催中の案件。1件ずつの配列 |
| `catalog` | 案件に紐づく、キュレーション済みのメタデータ |
| `checkedAt` | 最後に調査が成功した時刻（UTCオフセット付き） |
| `syncedAt` | 生成時刻 |
| `sourceAvailable` | 真偽値。静的公開ファイルでは常に true です。ボードがライブの `deals.json` を読み込めなかった場合のみ false になり、保存済みの調査メモのみを表示する旨の警告が出ます |

### 3.2 案件レコードのフィールド

案件レコードのフィールドは次のものに限られます。未知のフィールドは、公開時に破棄されます。

`name`・`url`・`deadline`・`titleJa`・`group`・`field`・`offerType`・`benefit`・`description`・`conditions`・`discount`・`starts`・`checkedAt`・`serviceSummary`・`serviceUrl`・`campaignType`・`addedAt`

### 3.3 フィールドの補足

| フィールド | 補足 |
|---|---|
| `url` | 出典。価格・期限・利用資格は、利用の直前にここで確認してください |
| `discount` | 0〜100 の値 |
| `serviceSummary` / `serviceUrl` | サービスの短い公式概要と、その公開URL |
| `campaignType` | 施策の種類（例：ブラックフライデー、学割、新規・復帰ユーザー特典、モデル公開、購入特典、イベントや会話による特典） |

モデル名は、対応するファミリーの例示であり、品質の順位を示すものではありません。

## 4. 日付と時刻

- 日付のみの期限は、JSTの当日の終わりを指します。時刻は未確認です。
- 正確なタイムスタンプには、UTCオフセットが付きます。
- 割引率や期限が不明な案件は、不明のまま掲載しています。

## 5. 利用条件

- 価格・期限・利用資格は変わります。掲載や判断の直前には、各案件の `url`（出典）で確認してください。掲載内容に保証はありません。
- 表示する際は、出典として https://narow-hq.github.io/pal-sale-dashboard/ を明記してください。
- 掲載するのは、公式に確認でき、日本から登録・利用できると確認できた案件のみです。そのため網羅性はまとめサイトより意図的に低く、正確さを優先したデータとなっています。
- 誤りを見つけた場合は、[Issue](https://github.com/narow-hq/pal-sale-dashboard/issues) でお知らせください。

## 6. ライセンス

データ・フィード・日本語の解説文は CC BY 4.0 です。利用の際は、出典として https://narow-hq.github.io/pal-sale-dashboard/ を明記してください。

---

<sub>PAL セールノートは、[narow HQ](https://github.com/narow-hq) のプロダクトです。</sub>
