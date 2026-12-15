/*
 * 아바티콘 웹 꾸미기 — Firebase 연결 (2단계, 2026-12-15)
 *  - 웹 앱 deco-web (Avaticon 수익 분석 앱과 별개)
 *  - App Check(reCAPTCHA Enterprise) → 익명 로그인 → Storage 파일 읽기
 *  - 스티커 그림은 index.json의 다운로드 주소(토큰)로 바로 받음 → 버킷 CORS 필요 (설정 완료)
 *  - localhost에서는 App Check 디버그 모드: 콘솔에 나온 디버그 토큰을 Firebase 콘솔에 등록해야 함 (소스에 토큰 넣지 않음)
 *  app.js는 window.decoFB 가 생기면(이벤트 'decofb') 씀. 이 파일을 못 불러와도 편집기는 동작(특수문자는 기본 목록)
 */
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app-check.js';
import { getAuth, onAuthStateChanged, signInAnonymously } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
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

window.decoFB = { json, ensureUser };
window.dispatchEvent(new Event('decofb'));
