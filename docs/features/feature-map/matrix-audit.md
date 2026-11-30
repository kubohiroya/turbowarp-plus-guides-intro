# 機能・教材対応表の監査

2026-11-30。構造照合の初版。実装の完全性・翻訳の意味的正確性・公開版の動作は未検証。

- [機械生成対応表](matrix.json)：日英108節、入門56章、参照あり94節。
- 生成: `node scripts/generate-feature-matrix.ts`
- 検査: `node scripts/generate-feature-matrix.ts --check`
- Node 24以上。リポジトリルートで実行する。CIへの組み込みは後続。

## 未参照の節（教材本文に説明がないという意味ではない）

| 節 | 対応候補 |
|---|---|
| screen/#debugger | 動かない理由を調べる |
| sprites/#call-graph | 関数のつながりを見る |
| blocks/#palette-add-extension | カタログから拡張を追加 |
| blocks/#copy-palette-groups | 別のスプライトにコピー |
| documents/#vscode | 文書とコードを並べて直す |
| git/#external-changes | フォルダと外部編集を見る |
| git/#folder-files | フォルダと外部編集を見る |
| git/#connection-methods | GitHubへ作品を持っていく |
| git/#send-review | 変更を見てもらう |
| github/#starter | 作品をフォルダで管理 |
| github/#agent | AIとのファイルベース協調開発（新章候補） |
| github/#commit-author | 意味のある変更を残す |
| github/#push-without-connection | 手元とGitHubを同期する |
| github/#check-project | 変更を見てもらう |

## 次の監査

- Editor側の rename、after-merge の節を比較し、必要な説明を取り込む。
- Editorの固定依存、公開API、テストから逆引きする。所有者の移管記録は歴史資料として扱う。
- 固定GUI ee8b44bf と索引の基準 60b87e2f の差を確認する。
- 専門11講座66単元を安定した単元IDで対応づける。
- アドオン81件、カタログ46件は索引掲載時点の件数であり、現行版を再集計する。
- 日英本文の意味的整合性と公開版の動作を確認する。

本表は既存の機能索引と台本から生成し、仕様の正本を増やさない。
