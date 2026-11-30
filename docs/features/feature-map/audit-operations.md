# 管理者向け監査手順

## 通常のPR

Node 24（リポジトリ既存要件）。npm run audit:all は依存インストールなしで対応表・監査レポート・ローカルリンクを検査する。更新時は npm run audit:generate で生成物を更新する。CIは同じ検査と小さなGit fixtureを実行する。

## 詳細監査

npm ci を実行し、同じ親ディレクトリに turbowarp-plus-editor、scratch-gui、turbowarp-plus-packages、catalog.yaml の courses に記載された専門講座をチェックアウトする。GUIはEditorの site/source.json が指すコミットをローカルに取得する。各リポジトリのHEADを記録し、監査中は変更しない。

公開カタログ https://kubohiroya.github.io/turbowarp-plus-packages/extensions-v1.json を保存し、取得日時とURLを別途記録する。監査はネットワークを使わない。

```sh
npm run audit:all -- .. ./audit-output ./extensions-v1.json
node scripts/check-documentation-drift.ts previous/editor-versions.json audit-output/editor-versions.json
```

出力は editor-versions、editor-implementation、specialist-courses、addon-coverage、catalog-coverage（任意）、screenshot-freshness、integrated-audit のJSON。実行失敗時の部分出力を完成した監査とみなさない。新しい出力ディレクトリを使用する。

## 判定

構造エラーは修正。未対応import、未掲載候補、版差分はレビュー対象であり、未実装や誤記の証明ではない。専門講座の意味的対応、公開版の実機、同梱アドオン、初期値は別途確認する。

画像の取得時に data/screenshot-provenance.json の images にリポジトリ相対パスをキーとして sha256、editorRevision、host、locale、capturedAt を記録する。過去画像の取得版を推測で埋めない。版変更は再確認候補であり、画像の誤りを意味しない。

SB3生成物の整合性検査、定期詳細監査CI、専門講座の意味的対応は未完成。詳細監査は実リポジトリでの検証が必要。
