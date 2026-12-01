# education

こども向けの学習アプリ。いまは「九九パンチ」（`public/index.html`）が入っている。
仕様と、そう決めた理由は [docs/adr](docs/adr/README.md) にある。

- 置き場所：Cloudflare（`wrangler.jsonc`。`public/` をそのまま配る。ビルドなし）
- ログインと記録の同期：Firebase（プロジェクト `puzzle-bukatsu` の Authentication と Firestore。→ [ADR 0017](docs/adr/0017-cloud-sync.md)）

## Firebase をつなぐ手順（最初の1回）

1. Firebase コンソール → Authentication →「ログイン方法」で **Google** を有効にする。
2. 同じく「設定」→「承認済みドメイン」に、アプリを置いているドメインを足す。
3. プロジェクトの設定 →「マイアプリ」でウェブアプリを登録し、出てきた `firebaseConfig` を `public/firebase-config.js` に貼る。
4. このリポジトリで、ルールを反映する：`firebase deploy --only firestore`

`public/firebase-config.js` が `null` のままなら、ログインの行は出ず、記録は端末の中だけに残る。
