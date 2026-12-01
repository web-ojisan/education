// Firebase のウェブアプリの設定（プロジェクト puzzle-bukatsu）。
// Firebase コンソール → プロジェクトの設定 → マイアプリ → ウェブアプリ の「SDK の設定と構成」にある firebaseConfig を、
// 下の null の代わりにそのまま貼る。null のままなら、ログインの行は出ず、記録はこの端末の中だけに残る（これまでと同じ）。
// ここに書く apiKey は秘密の鍵ではない（誰のデータを読めるかは firestore.rules で決まる）ので、リポジトリに入れてよい。
//
// window.FIREBASE_CONFIG = {
//   apiKey: "…",
//   authDomain: "puzzle-bukatsu.firebaseapp.com",
//   projectId: "puzzle-bukatsu",
//   appId: "…",
// };
window.FIREBASE_CONFIG = null;
