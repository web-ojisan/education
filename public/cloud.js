// クラウドとの同期（→ docs/adr/0017-cloud-sync.md）
// Google でログインすると、記録を Firestore の users/{uid} に置き、ほかの端末と合わせる。
// 記録の合わせ方そのものは index.html の cloudMerge にあり、ここは「ログイン」と「読んで・合わせて・書く」だけを受け持つ。
// 設定（firebase-config.js）が空の時、SDK を読みこめない時（オフラインなど）は、何もせずに終わる。
const SDK = 'https://www.gstatic.com/firebasejs/13.4.0/';
const cfg = window.FIREBASE_CONFIG;
const store = window.kukuStore;
const $ = id => document.getElementById(id);

if (cfg && store) start().catch(e => console.warn('cloud: 始められませんでした', e));

async function start() {
  const [{ initializeApp }, A, F] = await Promise.all([
    import(SDK + 'firebase-app.js'),
    import(SDK + 'firebase-auth.js'),
    import(SDK + 'firebase-firestore-lite.js'),
  ]);
  const app = initializeApp(cfg);
  const auth = A.getAuth(app);
  const db = F.getFirestore(app);
  const emu = window.FIREBASE_EMULATOR;               // 手元でのテスト用（{ auth: 'http://…', firestore: [host, port] }）
  if (emu) { A.connectAuthEmulator(auth, emu.auth, { disableWarnings: true }); F.connectFirestoreEmulator(db, emu.firestore[0], emu.firestore[1]); }

  const box = $('cloud'), state = $('cloudState'), btn = $('cloudBtn');
  let user = null, timer = 0, running = false, again = false, armed = 0;
  const say = t => { state.textContent = t; };
  const who = () => (user.displayName || user.email || 'ログイン中');

  async function run() {
    if (!user) return;
    if (running) { again = true; return; }
    running = true; say('☁ ' + who() + '｜同期中…');
    try {
      const ref = F.doc(db, 'users', user.uid);
      await F.runTransaction(db, async tx => {
        const snap = await tx.get(ref);
        const remote = snap.exists() ? snap.data().json : null;
        const out = store.merge(typeof remote === 'string' ? remote : null);
        if (out === null) throw Object.assign(new Error('newer'), { code: 'kuku/newer' });
        if (out !== remote) tx.set(ref, { json: out, t: F.serverTimestamp() });
      });
      say('☁ ' + who() + '｜同期ずみ');
    } catch (e) {
      console.warn('cloud: 同期できませんでした', e);
      say('☁ ' + who() + (e.code === 'kuku/newer' ? '｜このページを読みこみ直してください（新しい版があります）' : '｜同期できませんでした。あとでもう一度ためします'));
    } finally {
      running = false;
      if (again) { again = false; schedule(1000); }
    }
  }
  function schedule(ms) { clearTimeout(timer); timer = setTimeout(run, ms); }
  store.sync = ms => { if (user) schedule(ms); };
  // 画面を閉じる・ほかのアプリへ移る時は、待たずに送る
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && user) { clearTimeout(timer); run(); } });

  btn.addEventListener('click', async () => {
    if (user) {                                       // こどもが押してもすぐには外れないよう、2回押しでログアウト
      if (!armed) { btn.textContent = '本当にログアウト'; armed = setTimeout(() => { armed = 0; btn.textContent = 'ログアウト'; }, 3000); return; }
      clearTimeout(armed); armed = 0;
      await run();                                    // 外す前に、手元の分を送っておく
      await A.signOut(auth);
      return;
    }
    try {
      await A.signInWithPopup(auth, new A.GoogleAuthProvider());
    } catch (e) {
      console.warn('cloud: ログインできませんでした', e);
      if (e.code === 'auth/popup-closed-by-user' || e.code === 'auth/cancelled-popup-request') return;
      say(e.code === 'auth/popup-blocked' ? 'ログインの画面を開けませんでした。ポップアップを許可してください。'
        : e.code === 'auth/unauthorized-domain' ? 'このアドレスはログインを許可されていません（Firebase の「承認済みドメイン」に追加してください）。'
        : e.code === 'auth/operation-not-allowed' ? 'Google ログインが有効になっていません（Firebase の「ログイン方法」で有効にしてください）。'
        : 'ログインできませんでした。');
    }
  });

  A.onAuthStateChanged(auth, u => {
    user = u; clearTimeout(timer);
    box.hidden = false;
    btn.textContent = u ? 'ログアウト' : 'Googleでログイン';
    if (u) schedule(0); else say('ログインすると、ほかの端末でも同じ記録で遊べます。');
  });
}
