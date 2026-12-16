/*
 * 아바티콘 웹 꾸미기 — 배경 지우기 (4b, 2026-12-16). 모두 브라우저 안에서 (사진이 밖으로 나가지 않음)
 *  - U²-Netp (Apache-2.0, onnxruntime-web, 모델은 이 사이트 deco/models/u2netp.onnx · rembg 배포본 MIT) 하나로 사람 · 동물 · 물건 · 캐릭터 모두
 *    12-16 비교(사람 사진 3장: 앉은 두 사람 · 한복 · 누운 아이들): U²-Netp > MediaPipe 셀피 > 다중 분류 > MODNet → MediaPipe 경로는 뺌
 *  - 다듬기: 마스크를 사진 크기로 늘린 뒤 가이드 필터로 사진 경계에 맞추고, 몸 안쪽 작은 구멍을 메움
 *  - 라이브러리 · 모델은 처음 쓸 때 한 번만 받음
 * window.DecoBG.remove(그림) → 배경이 투명한 같은 크기 캔버스
 */
(() => {
  'use strict';
  const ORT_VER = '1.17.3';
  const ORT_BASE = `https://cdn.jsdelivr.net/npm/onnxruntime-web@${ORT_VER}/dist/`;
  const U2NET = new URL('models/u2netp.onnx', document.currentScript ? document.currentScript.src : location.href).href;
  const WORK = 1024;                               // 다듬기 작업 크기 (긴 변)

  const sizeOf = (im) => [im.naturalWidth || im.width, im.naturalHeight || im.height];
  function canvasOf(src, maxSide) {
    const [w, h] = sizeOf(src), k = maxSide ? Math.min(1, maxSide / Math.max(w, h)) : 1;
    const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
    c.getContext('2d').drawImage(src, 0, 0, c.width, c.height);
    return c;
  }
  // ---------- 마스크 다듬기 도구 ----------
  /** 상자 평균 (가로 · 세로 두 번, 누적합) */
  function boxBlur(a, w, h, r) {
    if (r < 1) return a;
    const t = new Float32Array(w * h), o = new Float32Array(w * h);
    for (let y = 0; y < h; y++) {
      let acc = 0; const row = y * w;
      for (let x = -r; x <= r; x++) acc += a[row + Math.min(w - 1, Math.max(0, x))];
      for (let x = 0; x < w; x++) {
        t[row + x] = acc / (2 * r + 1);
        acc += a[row + Math.min(w - 1, x + r + 1)] - a[row + Math.max(0, x - r)];
      }
    }
    for (let x = 0; x < w; x++) {
      let acc = 0;
      for (let y = -r; y <= r; y++) acc += t[Math.min(h - 1, Math.max(0, y)) * w + x];
      for (let y = 0; y < h; y++) {
        o[y * w + x] = acc / (2 * r + 1);
        acc += t[Math.min(h - 1, y + r + 1) * w + x] - t[Math.max(0, y - r) * w + x];
      }
    }
    return o;
  }
  /** 가이드 필터: 마스크 p의 가장자리를 사진 I(밝기)의 경계에 맞춤 */
  function guided(I, p, w, h, r, eps) {
    const n = w * h, Ip = new Float32Array(n), II = new Float32Array(n);
    for (let i = 0; i < n; i++) { Ip[i] = I[i] * p[i]; II[i] = I[i] * I[i]; }
    const mI = boxBlur(I, w, h, r), mp = boxBlur(p, w, h, r), mIp = boxBlur(Ip, w, h, r), mII = boxBlur(II, w, h, r);
    const A = new Float32Array(n), B = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const v = mII[i] - mI[i] * mI[i], cv = mIp[i] - mI[i] * mp[i];
      A[i] = cv / (v + eps); B[i] = mp[i] - A[i] * mI[i];
    }
    const mA = boxBlur(A, w, h, r), mB = boxBlur(B, w, h, r), q = new Float32Array(n);
    for (let i = 0; i < n; i++) q[i] = mA[i] * I[i] + mB[i];
    return q;
  }
  /** 0/1 마스크를 r칸 넓힘 (상자 평균 > 0) */
  function dilate(a, w, h, r) {
    const b = boxBlur(a, w, h, r), o = new Float32Array(w * h);
    for (let i = 0; i < o.length; i++) o[i] = b[i] > 0.001 ? 1 : 0;
    return o;
  }

  // ---------- U²-Netp ----------
  let u2 = null;
  function loadScript(url) {
    return new Promise((ok, fail) => { const s = document.createElement('script'); s.src = url; s.onload = ok; s.onerror = fail; document.head.appendChild(s); });
  }
  function loadU2() {
    if (!u2) {
      u2 = (async () => {
        if (!window.ort) await loadScript(`${ORT_BASE}ort.min.js`);
        window.ort.env.wasm.wasmPaths = ORT_BASE;
        window.ort.env.wasm.numThreads = 1;        // GitHub Pages는 여러 스레드를 못 씀
        return window.ort.InferenceSession.create(U2NET, { executionProviders: ['wasm'] });
      })();
      u2.catch(() => { u2 = null; });
    }
    return u2;
  }
  /** 다듬은 마스크(w×h, 0~1)를 알파에 곱한 원본 크기 캔버스 */
  function cutout(src, q, mw, mh) {
    const mc = document.createElement('canvas'); mc.width = mw; mc.height = mh;
    const mg = mc.getContext('2d'), mi = mg.createImageData(mw, mh);
    for (let i = 0; i < mw * mh; i++) mi.data[i * 4 + 3] = Math.max(0, Math.min(255, Math.round(q[i] * 255)));
    mg.putImageData(mi, 0, 0);
    const out = canvasOf(src), og = out.getContext('2d');
    og.globalCompositeOperation = 'destination-in'; og.imageSmoothingQuality = 'high';
    og.drawImage(mc, 0, 0, out.width, out.height);
    return out;
  }

  async function remove(src) {
    const session = await loadU2();
    const S = 320, c = document.createElement('canvas'); c.width = c.height = S;
    const g = c.getContext('2d'); g.imageSmoothingQuality = 'high';
    g.drawImage(src, 0, 0, S, S);
    const d = g.getImageData(0, 0, S, S).data;
    // rembg와 같은 전처리: 가장 밝은 값으로 나누고 ImageNet 평균 · 표준편차로 정규화 (투명한 곳은 흰 바탕으로)
    let mx = 1;
    for (let i = 0; i < d.length; i += 4) { const a = d[i + 3] / 255; for (let k = 0; k < 3; k++) { const v = d[i + k] * a + 255 * (1 - a); if (v > mx) mx = v; } }
    const mean = [0.485, 0.456, 0.406], std = [0.229, 0.224, 0.225], x = new Float32Array(3 * S * S);
    for (let i = 0; i < S * S; i++) {
      const a = d[i * 4 + 3] / 255;
      for (let k = 0; k < 3; k++) x[k * S * S + i] = ((d[i * 4 + k] * a + 255 * (1 - a)) / mx - mean[k]) / std[k];
    }
    const feeds = {}; feeds[session.inputNames[0]] = new window.ort.Tensor('float32', x, [1, 3, S, S]);
    const res = await session.run(feeds);
    const pred = res[session.outputNames[0]].data;
    let lo = Infinity, hi = -Infinity;
    for (let i = 0; i < S * S; i++) { if (pred[i] < lo) lo = pred[i]; if (pred[i] > hi) hi = pred[i]; }
    const span = Math.max(1e-6, hi - lo);
    // 320×320 마스크를 작업 크기로 부드럽게 늘림
    const wc = canvasOf(src, WORK), mw = wc.width, mh = wc.height;
    const sm = document.createElement('canvas'); sm.width = sm.height = S;
    const sg = sm.getContext('2d'), si = sg.createImageData(S, S);
    for (let i = 0; i < S * S; i++) { si.data[i * 4] = si.data[i * 4 + 1] = si.data[i * 4 + 2] = Math.round((pred[i] - lo) / span * 255); si.data[i * 4 + 3] = 255; }
    sg.putImageData(si, 0, 0);
    const bc = document.createElement('canvas'); bc.width = mw; bc.height = mh;
    const bg2 = bc.getContext('2d'); bg2.imageSmoothingQuality = 'high'; bg2.drawImage(sm, 0, 0, mw, mh);
    const md = bg2.getImageData(0, 0, mw, mh).data, m = new Float32Array(mw * mh);
    for (let i = 0; i < m.length; i++) m[i] = md[i * 4] / 255;
    // 사진 경계를 따라 가장자리 다듬기 (가이드 필터, 밝기 기준). 원래 투명한 곳은 그대로 투명
    const wd = wc.getContext('2d').getImageData(0, 0, mw, mh).data, I = new Float32Array(mw * mh);
    for (let i = 0; i < I.length; i++) I[i] = (0.299 * wd[i * 4] + 0.587 * wd[i * 4 + 1] + 0.114 * wd[i * 4 + 2]) / 255;
    const q = guided(I, m, mw, mh, Math.max(3, Math.round(Math.max(mw, mh) * 0.004)), 0.003);
    // 몸 안쪽의 반투명 구멍 메우기
    // (1) 둥근 닫기: 넓혔다 좁혀서 몸 가장자리에 붙은 얼룩까지 메움 (상자를 세 번 겹쳐 둥글게 → 네모 자국 없음)
    const Bm = new Float32Array(mw * mh);
    for (let i = 0; i < Bm.length; i++) Bm[i] = q[i] > 0.5 ? 1 : 0;
    const rc = Math.max(2, Math.round(Math.max(mw, mh) * 0.006));
    const round = (a, thr) => { let t = boxBlur(boxBlur(boxBlur(a, mw, mh, rc), mw, mh, rc), mw, mh, rc); const o = new Float32Array(mw * mh); for (let i = 0; i < o.length; i++) o[i] = t[i] > thr ? 1 : 0; return o; };
    const grown = round(Bm, 0.02), closed = round(grown, 0.98);
    // (2) 바깥과 이어지지 않은 작은 빈 곳 채우기
    const core = new Float32Array(mw * mh);
    for (let i = 0; i < core.length; i++) core[i] = closed[i] > 0.5 ? 0 : 1;
    const seen = new Uint8Array(mw * mh), stack = [];
    const push = (i) => { if (!seen[i] && core[i] > 0.5) { seen[i] = 1; stack.push(i); } };
    for (let x = 0; x < mw; x++) { push(x); push((mh - 1) * mw + x); }
    for (let y = 0; y < mh; y++) { push(y * mw); push(y * mw + mw - 1); }
    while (stack.length) {
      const i = stack.pop(), x = i % mw, y = (i / mw) | 0;
      if (x > 0) push(i - 1); if (x < mw - 1) push(i + 1); if (y > 0) push(i - mw); if (y < mh - 1) push(i + mw);
    }
    // 바깥과 이어지지 않은 빈 곳 중 작은 것만 메움 (두 사람 사이 · 팔 안쪽처럼 큰 빈 곳은 진짜 배경)
    const maxHole = mw * mh * 0.004;
    for (let i0 = 0; i0 < q.length; i0++) {
      if (seen[i0] || core[i0] <= 0.5) continue;
      const comp = [i0]; seen[i0] = 2;
      for (let k = 0; k < comp.length; k++) {
        const i = comp[k], x = i % mw, y = (i / mw) | 0;
        for (const j of [x > 0 ? i - 1 : -1, x < mw - 1 ? i + 1 : -1, y > 0 ? i - mw : -1, y < mh - 1 ? i + mw : -1]) {
          if (j >= 0 && !seen[j] && core[j] > 0.5) { seen[j] = 2; comp.push(j); }
        }
      }
      if (comp.length <= maxHole) for (const i of comp) q[i] = 1;
    }
    for (let i = 0; i < q.length; i++) if (closed[i] > 0.5) q[i] = Math.max(q[i], 1);   // 닫기로 메운 몸 안쪽은 불투명
    for (let i = 0; i < q.length; i++) q[i] = Math.max(0, Math.min(1, (q[i] - 0.15) / 0.7));
    return cutout(src, q, mw, mh);
  }
  /** 처음 쓰는지 (받을 것이 남았는지) — "처음 한 번 준비 중" 안내용 */
  const firstTime = () => !u2;

  window.DecoBG = { remove, firstTime };
})();
