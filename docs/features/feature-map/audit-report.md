# 機能対応表の自動監査

構造監査のみ。根拠未登録は未実装を意味しない。

- 説明節: 108
- 教材参照なし: 14
- 実装根拠未登録: 84
- 説明節未対応API: 2

## 教材参照なし
- screen/#debugger
- sprites/#call-graph
- blocks/#palette-add-extension
- blocks/#copy-palette-groups
- documents/#vscode
- git/#external-changes
- git/#folder-files
- git/#connection-methods
- git/#send-review
- github/#starter
- github/#agent
- github/#commit-author
- github/#push-without-connection
- github/#check-project

## 実装根拠未登録
- open/#start
- open/#loading
- open/#extensions
- open/#review
- open/#retry
- open/#project-diagnostics
- open/#project-catalog
- screen/#menu-bar
- screen/#plus-menu
- screen/#ai-agents
- screen/#file-menu
- screen/#edit-menu
- screen/#extension-controls
- screen/#layout
- sprites/#sprite-drawer
- sprites/#sprite-tabs
- sprites/#functions
- sprites/#call-graph
- sprites/#media-panes
- sprites/#messages
- sprites/#backdrop
- stage/#stage-open
- stage/#stage-menu
- stage/#dock
- workspace/#splitter
- workspace/#split-panes
- workspace/#multi-edit-view
- workspace/#panel-popout
- workspace/#detached-panels
- workspace/#workspace-restore
- blocks/#palette-search
- blocks/#palette-size
- blocks/#palette-order
- blocks/#palette-popout
- blocks/#delete-preview
- blocks/#context-menu
- blocks/#arrange
- blocks/#copy-palette-groups
- blocks/#script-selection
- search/#project-search
- search/#replace
- documents/#documents
- documents/#vscode
- documents/#asset-preview
- documents/#runtime
- reuse/#bundle-assets
- save/#save
- save/#restore-points
- save/#project-properties
- save/#project-uri
- save/#storage
- save/#payload-formats
- git/#sb3-toolchain
- git/#open-remote
- git/#external-changes
- git/#folder-files
- git/#local-git
- git/#block-diff
- git/#github-sync
- git/#connection-methods
- git/#pull-request-review
- git/#send-review
- github/#migrate
- github/#starter
- github/#flow
- github/#agent
- github/#issue
- github/#branch
- github/#edit
- github/#commit
- github/#commit-author
- github/#push
- github/#push-without-connection
- github/#pull-request
- github/#check-project
- github/#merge
- github/#release
- github/#trouble
- testing/#prepare
- testing/#isolation
- testing/#workflow
- editor-guide/#targets
- editor-guide/#results
- editor-guide/#editing

## 説明節未対応API
- turbowarp-plus-editor-pair-programming / mountPairProgrammingControls
- turbowarp-plus-editor-pair-programming / mountPairAccountControls

## パッケージ別影響候補

### turbowarp-document-editor
- documents/#yaml-tabs
- 教材: 文書とコードを並べて直す

### turbowarp-extension-data-editor
- documents/#forms
- 教材: フォームで複雑な値を編集

### turbowarp-extension-loader
- save/#packager
- 教材: 作品の版を公開する
- 教材: 作品をSB3やHTMLで配る
- 教材: 文字にWebフォントを使う

### turbowarp-plus-editor-code-views
- blocks/#argument-text
- blocks/#clean-up-comments
- blocks/#palette
- blocks/#palette-add-extension
- blocks/#palette-groups
- screen/#sprite-restore
- screen/#target-undo
- sprites/#variable-merge
- 教材: コードとコメントを整える
- 教材: パレットを使いやすくする
- 教材: 変数やリストを統合する
- 教材: 変数を共有する範囲を変える
- 教材: 必要なグループだけ表示
- 教材: 欲しいブロックを検索
- 教材: 長いセリフと数値を入力
- 教材: 間違えた編集を取り消す

### turbowarp-plus-editor-fonts
- sprites/#web-fonts
- 教材: 文字にWebフォントを使う

### turbowarp-plus-editor-guide
- editor-guide/#blocks
- editor-guide/#try
- 教材: 案内付きの作品を作る
- 教材: 案内役がエディターに現れる

### turbowarp-plus-editor-pair-programming
- 未対応: mountPairProgrammingControls
- 未対応: mountPairAccountControls

### turbowarp-plus-editor-project-model
- search/#search-scope
- 教材: 作品全体から探す
- 教材: 変数やリストを統合する

### turbowarp-plus-editor-sprite-panes
- sprites/#variable-pane
- 教材: 変数とリストの値を見る

### turbowarp-plus-editor-test
- testing/#results
- testing/#run
- 教材: テスト失敗からコードへ戻る

### turbowarp-plus-editor-workbench
- blocks/#minimap
- git/#project-folder
- screen/#debugger
- stage/#ime-keys
- stage/#stage-controls
- 教材: フォルダと外部編集を見る
- 教材: 作品をフォルダで管理
- 教材: 実行画面を好きな場所へ
- 教材: 長いコードを見渡す

### turbowarp-script-transfer
- reuse/#transfer
- 教材: 別作品へコードや背景を渡す
