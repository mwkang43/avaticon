/*
 * 아바티콘 웹 꾸미기 — Firebase 연결 (2단계, 2026-12-15)
 *  - 웹 앱 deco-web (Avaticon 수익 분석 앱과 별개)
 *  - App Check(reCAPTCHA Enterprise) → 익명 로그인 → Storage 파일 읽기
 *  - 스티커 그림은 index.json의 다운로드 주소(토큰)로 바로 받음 → 버킷 CORS 필요 (설정 완료)
 *  - localhost에서는 App Check 디버그 모드: 콘솔에 나온 디버그 토큰을 Firebase 콘솔에 등록해야 함 (소스에 토큰 넣지 않음)
 *  app.js는 window.decoFB 가 생기면(이벤트 'decofb') 씀. 이 파일을 못 불러와도 편집기는 동작(특수문자는 기본 목록)
 *  4a (2026-12-16) 내 캐릭터 불러오기: 앱과 같은 계정(Google)으로 로그인 → 앱이 백업한 캐릭터·이모티콘 읽기
 *   - Firestore users/{uid}/characters, users/{uid}/emoticons/{캐릭터 cloudId}/items (앱 CloudBackupManager와 같은 필드)
 *   - 그림은 Storage 경로(또는 예전 다운로드 URL)를 로그인 인증으로 받아 blob 주소로 (캔버스 저장 가능)
 */
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app-check.js';
import { getAuth, onAuthStateChanged, signInAnonymously, GoogleAuthProvider, signInWithPopup, signOut } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import { getFirestore, collection, getDocs } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';
import { getStorage, ref, getBytes } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-storage.js';

const config = {
  apiKey: 'AIzaSyB0KBBo7kq47S3IWHSu7xbJeRuedNtOSLE',
  authDomain: 'meemoticon-27e5f.firebaseapp.com',
  projectId: 'meemoticon-27e5f',
  storageBucket: 'meemoticon-27e5f.firebasestorage.app',
  messagingSenderId: '718292248916',
  appId: '1:718292248916:web:29e7fbc63058f84180c0c1',
  measurementId: 'G-LERKS62W7X',
};
const RECAPTCHA_KEY = '6Lcj_kcuAAAAACb3zKqIsgTe9s7es60HZA8mfYG2';

if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') self.FIREBASE_APPCHECK_DEBUG_TOKEN = true;

const app = initializeApp(config);
initializeAppCheck(app, { provider: new ReCaptchaEnterpriseProvider(RECAPTCHA_KEY), isTokenAutoRefreshEnabled: true });
const auth = getAuth(app);
const storage = getStorage(app);
const db = getFirestore(app);

// 로그인돼 있으면 그대로(나중에 Google/Apple 로그인 사용자), 아니면 익명 로그인
let signedIn = null;
function ensureUser() {
  if (!signedIn) {
    signedIn = new Promise((ok, fail) => {
      const off = onAuthStateChanged(auth, (u) => {
        off();
        if (u) ok(u); else signInAnonymously(auth).then((c) => ok(c.user), (e) => { signedIn = null; fail(e); });
      }, (e) => { signedIn = null; fail(e); });
    });
  }
  return signedIn;
}

async function gunzipIfNeeded(buf) {
  const b = new Uint8Array(buf);
  if (b.length > 2 && b[0] === 0x1f && b[1] === 0x8b) {
    const s = new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'));
    return await new Response(s).text();
  }
  return new TextDecoder().decode(b);
}

/** Storage의 JSON 파일 읽기 (gzip이면 풀어서) */
async function json(path, maxBytes = 20 * 1024 * 1024) {
  await ensureUser();
  const buf = await getBytes(ref(storage, path), maxBytes);
  return JSON.parse(await gunzipIfNeeded(buf));
}

// ---------- 내 캐릭터 (앱 백업) ----------
/** 지금 로그인 상태: 앱과 같은 계정(익명 아님)이면 { uid, email, name } */
function account() {
  const u = auth.currentUser;
  return u && !u.isAnonymous ? { uid: u.uid, email: u.email || '', name: u.displayName || '' } : null;
}
/** Google 로그인 (팝업). 이 Google 계정을 쓰는 앱 사용자와 같은 uid가 됨 */
async function googleLogin() {
  await signInWithPopup(auth, new GoogleAuthProvider());
  signedIn = null;
  return account();
}
async function logout() {
  await signOut(auth);
  signedIn = null;
  await ensureUser();                     // 다시 익명으로 (스티커 읽기용)
}
const str = (d, k) => (typeof d[k] === 'string' ? d[k] : '');
/** 새 필드(Storage 경로) → 예전 필드(다운로드 URL) 순서 */
const loc = (d, path, legacy) => str(d, path) || str(d, legacy);
const num = (d, k) => (typeof d[k] === 'number' ? d[k] : 0);

/** 백업된 캐릭터 목록: [{ id, name, isGroup, face, bodies: [경로], sortOrder, updatedAt }] */
async function myCharacters() {
  const a = account();
  if (!a) throw new Error('NOT_SIGNED_IN');
  const snap = await getDocs(collection(db, 'users', a.uid, 'characters'));
  const out = [];
  snap.forEach((doc) => {
    const d = doc.data();
    const id = str(d, 'id') || doc.id, face = loc(d, 'profileImageStoragePath', 'profileImageUrl');
    if (!face) return;
    const bodies = [];
    const om = d.outfitPaths && typeof d.outfitPaths === 'object' ? d.outfitPaths : {};
    Object.keys(om).map(Number).filter((k) => k >= 0).sort((x, y) => x - y).forEach((k) => { if (typeof om[k] === 'string' && om[k]) bodies.push(om[k]); });
    const fb = loc(d, 'fullBodyImageStoragePath', 'fullBodyImageUrl');
    if (fb && !bodies.includes(fb)) bodies.unshift(fb);
    out.push({ id, name: str(d, 'name'), isGroup: !!d.isGroup, face, bodies, sortOrder: num(d, 'sortOrder'), updatedAt: num(d, 'updatedAt') });
  });
  out.sort((x, y) => x.sortOrder - y.sortOrder || y.updatedAt - x.updatedAt);
  return out;
}
/** 그 캐릭터의 백업된 이모티콘 그림 경로 (최근 것 먼저) */
async function myEmoticons(charId) {
  const a = account();
  if (!a) throw new Error('NOT_SIGNED_IN');
  const snap = await getDocs(collection(db, 'users', a.uid, 'emoticons', charId, 'items'));
  const out = [];
  snap.forEach((doc) => { const d = doc.data(), l = loc(d, 'imageStoragePath', 'imageUrl'); if (l) out.push({ l, t: num(d, 'updatedAt') }); });
  return out.sort((x, y) => y.t - x.t).map((x) => x.l);
}
const blobCache = new Map();
/** Storage 그림 → blob 주소 (경로 · gs:// · 예전 https URL 모두). 로그인 인증 + App Check로 받음 */
function imageUrl(location) {
  if (!blobCache.has(location)) {
    const p = getBytes(ref(storage, location), 15 * 1024 * 1024).then((buf) => URL.createObjectURL(new Blob([buf])));
    p.catch(() => blobCache.delete(location));
    blobCache.set(location, p);
  }
  return blobCache.get(location);
}

window.decoFB = { json, ensureUser, account, googleLogin, logout, myCharacters, myEmoticons, imageUrl };
window.dispatchEvent(new Event('decofb'));
