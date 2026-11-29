// Firebase 구글 로그인 + Firestore 학습 기록 동기화
// 사진(내 사진 추가)은 용량 때문에 동기화하지 않고 각 기기에만 저장돼요.
const O = window.OSTEO;
const cfg = window.FIREBASE_CONFIG || {};
const V = '10.12.2';

if (O && cfg.apiKey) {
  try {
    const { initializeApp } = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`);
    const { getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect, getRedirectResult, onAuthStateChanged, signOut } =
      await import(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`);
    const { getFirestore, doc, getDoc, setDoc, serverTimestamp } =
      await import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`);

    const app = initializeApp(cfg);
    const auth = getAuth(app);
    const db = getFirestore(app);
    const provider = new GoogleAuthProvider();
    let uid = null, timer = null;

    O.enabled = true;
    O.signIn = async () => {
      try { await signInWithPopup(auth, provider); }
      catch (e) {
        if (['auth/popup-blocked', 'auth/operation-not-supported-in-this-environment', 'auth/cancelled-popup-request'].includes(e.code))
          await signInWithRedirect(auth, provider);
        else console.error('로그인 실패', e);
      }
    };
    O.signOut = () => signOut(auth);
    O.push = (now) => {
      if (!uid) return;
      clearTimeout(timer);
      timer = setTimeout(() => {
        setDoc(doc(db, 'users', uid), { ...O.snapshot(), updatedAt: serverTimestamp() })
          .catch(e => console.error('동기화 실패', e));
      }, now ? 0 : 1500);
    };

    getRedirectResult(auth).catch(() => {});
    onAuthStateChanged(auth, async (u) => {
      if (u) {
        uid = u.uid;
        O.setUser({ name: u.displayName, photo: u.photoURL });
        try {
          const snap = await getDoc(doc(db, 'users', uid));
          if (snap.exists()) O.merge(snap.data());
        } catch (e) { console.error('기록 불러오기 실패', e); }
        O.push(true);
      } else {
        uid = null;
        O.setUser(null);
      }
    });
    O.setUser(null);
  } catch (e) {
    console.error('Firebase 초기화 실패', e);
  }
}
