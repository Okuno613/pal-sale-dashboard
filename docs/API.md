# 公開API（フィード）

PAL セールノートのフィードは、そのまま読み取り専用のAPIとして使えます。

## エンドポイント

| ファイル | URL | 中身 |
|---|---|---|
| `deals.json` | https://narow-hq.github.io/pal-sale-dashboard/deals.json | 開催中の案件と、案件に結びつくメタデータ |
| `status.json` | https://narow-hq.github.io/pal-sale-dashboard/status.json | 最終調査の時刻と件数（機械可読のステータス） |
| `llms.txt` | https://narow-hq.github.io/pal-sale-dashboard/llms.txt | エージェント向けの案内 |

- クロスオリジンの参照を許可しています（`Access-Control-Allow-Origin: *`）。
- CDNのキャッシュは10分です。

```sh
curl -s https://narow-hq.github.io/pal-sale-dashboard/deals.json | jq '.seen[0]'
```

## 取得の間隔

更新は毎日09:00 JST頃の1回です。取得の間隔は10分以上あけてください。

## `deals.json` の形

トップレベルのキー：

| キー | 中身 |
|---|---|
| `seen` | 開催中の案件。1件ずつの配列 |
| `catalog` | 案件に結びつく、キュレーション済みのメタデータ |
| `checkedAt` | 最後に調査が成功した時刻（UTCオフセット付き） |
| `syncedAt` | 生成時刻 |
| `sourceAvailable` | 新しいフィードが読めるかどうかの真偽値。公開済みの静的ファイルでは常に `true` です。ボード側がライブの新しいフィードを読めなかったときだけ `false` になり、「保存済みの調査メモのみ表示」の警告が出ます |

案件レコードのフィールドは次のものだけです。未知のフィールドは、公開のときに捨てられます。

`name`・`url`・`deadline`・`titleJa`・`group`・`field`・`offerType`・`benefit`・`description`・`conditions`・`discount`・`starts`・`checkedAt`・`serviceSummary`・`serviceUrl`・`campaignType`・`addedAt`

補足：

- `url` は出典です。価格・期限・利用資格は、使う直前にここで確かめてください。
- `discount` は 0〜100 の値です。
- `serviceSummary` はサービスの短い公式概要、`serviceUrl` はその公開URLです。
- `campaignType` は施策の種類です（例：ブラックフライデー、学割、新規・復帰ユーザー特典、モデル公開、購入特典、イベントや会話による特典）。
- モデル名は対応するファミリーの例で、品質の順位ではありません。

## 日付と時刻

- 日付だけの期限は、JSTのその日の終わりを指します。時刻は未確認です。
- 正確なタイムスタンプには、UTCオフセットが付きます。
- 割引率や期限が分からない案件は、分からないままにしてあります。

## 使うときのお願い

- 価格・期限・利用資格は変わります。掲載や判断の直前には、各案件の `url`（出典）で確かめてください。掲載内容に保証はありません。
- 表示するときは、出典として https://narow-hq.github.io/pal-sale-dashboard/ を書いてください。
- 掲載するのは公式で裏取りできた案件だけです。そのため網羅性はまとめサイトより意図的に低く、確かさを優先したデータになっています。
- 誤りを見つけたら、[Issue](https://github.com/narow-hq/pal-sale-dashboard/issues) で教えてもらえると助かります。

## ライセンス

データ・フィード・日本語の解説文は CC BY 4.0 です。使うときは出典として https://narow-hq.github.io/pal-sale-dashboard/ を書いてください。
