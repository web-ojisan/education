# ADR（設計上の決定の記録）

九九パンチ（`public/index.html`）の動作と仕様について、「何をどう決めたか・なぜそうしたか」を残す場所です。
仕様を変えるときは、該当するADRを書き直すのではなく、新しい番号のADRを追加して、古いADRの「状態」を「置き換え済み（→ 番号）」にします。

| 番号 | 題名 | 状態 |
|---|---|---|
| [0001](0001-screens-and-input.md) | 画面構成と数字入力 | 採用 |
| [0002](0002-questions-and-enemies.md) | 出題のしかたと敵の区切り | 採用 |
| [0003](0003-answer-effects.md) | 正解・誤答の判定と演出 | 採用 |
| [0004](0004-modes-and-unlock.md) | モード（ふつう・上級者・地獄）と解放条件 | 採用 |
| [0005](0005-records-and-storage.md) | 記録・ワースト・保存データ | 採用 |
| [0006](0006-settings-lock.md) | 設定のロック | 採用 |
| [0007](0007-enemy-images.md) | 敵キャラの絵の持ち方 | 採用 |
| [0008](0008-fill-in-the-blank.md) | 穴あき問題 | 採用 |
| [0009](0009-countdown-and-ko-pause.md) | カウントダウンとKO後の間 | 採用 |
| [0010](0010-sequential-vs-random-records.md) | じゅんばんの記録とばらばらの記録を分ける | 採用 |
| [0011](0011-who-screen-settings-and-rotate-notice.md) | 名前えらびからの設定確認と、たて持ちのお知らせ | 採用 |
| [0012](0012-group-enemies.md) | 集団の敵（正解のたびに3体たおす） | 採用 |
| [0013](0013-settings-tabs-and-medals.md) | 設定画面を3つのタブに分け、記録の表にメダルを付ける | 採用 |
| [0014](0014-adult-flag-and-compare.md) | 「おとな」の印と、くらべる画面 | 採用 |
| [0015](0015-recitation-mode.md) | おんどく（暗唱テストの練習） | 採用 |
| [0016](0016-cycle-length.md) | 1サイクルの長さ | 採用 |
| [0017](0017-cloud-sync.md) | Firebase でのログインと、記録の同期 | 採用 |
