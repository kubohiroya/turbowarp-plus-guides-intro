# ドキュメント不足の詳細仕様（改訂計画）

2026-11-30。実装接続・固定版仕様・既存ガイドを根拠とする。公開版の実機確認前の計画であり、未掲載とは独立節が見つからないことを指す。

## P0 ペアプログラミングとアカウント管理

根拠: [固定版0.1.1](https://github.com/kubohiroya/turbowarp-plus-editor-pair-programming/blob/v0.1.1/README.ja.md)、[Editor接続](https://github.com/kubohiroya/turbowarp-plus-editor/blob/main/site/gui-integration/lib/tw-plus-pair-programming.ts)。

| ID | 説明すべき内容 | 受入確認 |
|---|---|---|
| pair.start | Git作品フォルダ、同じPC・画面、上部のペアボタン、未接続時の案内、開始と終了 | フォルダなし・ありの入口を確認 |
| pair.accounts | 各参加者の認証、名前・確認済みメール、閲覧とpush権限の区別 | 2アカウントの追加と再接続 |
| pair.roles | 最初の役割選択、ドライバー名表示、休憩表示 | 開始・交代・休憩・再開 |
| pair.switch | 変更を継続、記録後交代、記録後既存ブランチ切替 | 3経路と失敗時の役割維持 |
| pair.representative | 時間優先の候補、同率処理、確定後は自動変更しない | 候補と確定値を区別 |
| pair.commit | 作業区間、Drivers/Navigators、Co-authored-by、代表者が作者・コミッター、部分コミット | 実際のコミット本文確認 |
| pair.push | 代表者の送信権限、送信前変更、進行中の実行者固定、過去コミット非改変 | 模擬送信と実ホスト確認を区別 |
| pair.timeline | 開始・交代・休憩・メモ・コミットとの関連、累計時間、重複集計回避 | 複数区間・複数セッション |
| pair.persistence | IndexedDB、JSON出力、作業場所別、破損記録保持 | 再読込・競合・出力 |
| pair.pause | 非表示時休憩、明示再開、異常終了後未観測時間を加算しない | 非表示・再起動 |
| pair.identity | GitHub IDによる本人照合、旧参加者の手動照合、ログイン名だけで同一視しない | 旧記録と再接続 |
| account.single | 右上アバター、単独利用、選択変更、Git設定の共通入口 | ペア未開始で切替 |
| account.signout | 個別・全員、代表者解除、送信中の扱い、既存履歴保持 | 他アカウント維持、結果確認 |
| account.revocation | Editor利用停止、プロキシ失効、GitHub認可取消の区別 | 未確認時の表示 |
| pair.privacy | JSONとコミットの氏名・メール、資格情報非保存、共有画面の注意 | 出力サンプルと保存内容確認 |
| pair.limits | WebはBFF/Gitプロキシ、Desktopは対応ホスト、遠隔同時編集・個人worktreeは対象外、PR専用認可は別 | ホスト別の利用条件 |

第15章候補（日英同じID）: start, accounts, roles, switch, commit, push, timeline, privacy, limits。単独アカウントの入口は screen と github にもリンク。既存 github/#commit-author の従来のGit設定説明と代表者指定の優先関係、github/#push の認証入口を現行ホストで確認して修正する。

専門ペア講座: roles→開始・認証、goal→区間と目標、talk-edit→役割表示、switch→3交代方式、disagree→ブランチ試行、handoff→共同コミット・時間・タイムライン。練習は実アカウントや公開pushを必須にせず、模擬環境と実環境を区別する。

## P1 AI協調開発

既存 screen/#ai-agents はサービス起動、github/#agent はGit操作委任を説明済み。後者は新規機能として重複追加しない。

- AIが作品そのものを修正する手順: 保存・停止、作品フォルダと対象ファイルの確認、変更依頼、外部変更の検出、読み込み、差分確認、実行・テスト、承認・コミット。
- 外部変更と未保存編集の競合: 上書きを避け、コードのみの自動反映と全体再読み込みの条件を実装・テストで確認して記述。
- AGENTS.md / CLAUDE.md、sb3-toolchain check、変更範囲と受入条件、マージ・公開は明示承認。
- Web/OPFS/ネイティブフォルダ/Desktopの違い。外部エージェントがアクセスできる保存先を確認する。AIサービス起動だけではファイルアクセス権は付与されない。
- 入門に独立したAI実装修正章を設ける候補。既存 github/#agent、git/#external-changes、testing/#run に参照。

受入: 小さなブロック変更、素材変更、未保存競合、検査失敗、差分レビューを実際に検証。自動反映の条件は未確定。

## P1 既存説明の不足・差分

- save/#rename と github/#after-merge: Editor側独立節を本文比較し、有用な内容を取り込む。既存節に同等説明がある場合は統合。
- 入門14未参照節: matrix-audit.md の候補を精査し、既存内容と対応する場合のみ参照を追加。
- Git復元: 復元ポイントとの区別、既定OFFフラグ、未保存状態の扱い。
- 拡張: カタログの信頼と外部拡張の承認、キャッシュの検証・オフライン挙動、保存形式との関係を固定版コードから確認。
- 自動テスト: テストVM隔離、拡張通信、失敗ブロックへの移動、JUnit APIとUIの区別。

## 完了条件

日英の本文・IDを揃える。現行固定版と公開版を区別し、各節に実装根拠・テスト根拠を紐づける。画面画像は動作確認後に取得する。教材変更後はSB3を再生成・検証する。対応表の生成とCIチェックを実行する。未確認事項を実装済み・公開済みと断定しない。
