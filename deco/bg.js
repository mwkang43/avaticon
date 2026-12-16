/*
 * 아바티콘 웹 꾸미기 — 배경 지우기 (4b, 2026-12-16). 모두 브라우저 안에서 (사진이 밖으로 나가지 않음)
 *  - 사람 사진: MediaPipe — DeepLabV3로 사람이 있는지 보고, 있으면 셀피 분리 모델로 사람만 (머리카락 가장자리가 깔끔)
 *    12-16 개선: 사람 둘레만 잘라 다시 분리(전신 사진 가장자리), DeepLab 사람 자리 밖은 지움(벤치 · 바닥 얼룩),
 *    가이드 필터로 사진 경계에 맞춤(번짐 · 네모 얼룩), 몸 안쪽 작은 구멍 메움
 *  - 그 밖(동물 · 물건 · 만화풍 캐릭터 · 스티커): U²-Netp (onnxruntime-web, 모델은 이 사이트 deco/models/u2netp.onnx)
 *  - 라이브러리 · 모델은 처음 쓸 때 한 번만 받음. 모두 Apache-2.0 (U²-Netp 모델 파일은 rembg 배포본, MIT)
 * window.DecoBG.remove(그림, 'photo' | 'other') → 배경이 투명한 같은 크기 캔버스
 */
(() => {
  'use strict';
  const MP_VER = '0.10.14', ORT_VER = '1.17.3';
  const MP_BASE = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${MP_VER}`;
  const ORT_BASE = `https://cdn.jsdelivr.net/npm/onnxruntime-web@${ORT_VER}/dist/`;
  const DEEPLAB = 'https://storage.googleapis.com/mediapipe-models/image_segmenter/deeplab_v3/float32/1/deeplab_v3.tflite';
  const SELFIE = 'https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/latest/selfie_segmenter.tflite';
  const U2NET = new URL('models/u2netp.onnx', document.currentScript ? document.currentScript.src : location.href).href;
  const PERSON = 15;                               // DeepLabV3 (PASCAL VOC) 사람 번호
  const MAX_IN = 1024;                             // 모델에 넣기 전 긴 변 (속도)

  const sizeOf = (im) => [im.naturalWidth || im.width, im.naturalHeight || im.height];
  function canvasOf(src, maxSide) {
    const [w, h] = sizeOf(src), k = maxSide ? Math.min(1, maxSide / Math.max(w, h)) : 1;
    const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
    c.getContext('2d').drawImage(src, 0, 0, c.width, c.height);
    return c;
  }
  /** 0~1 마스크(mw×mh)를 원본 크기로 늘려(부드럽게) 알파에 곱함 */
  function applyMask(src, mask, mw, mh, curve) {
    const m = document.createElement('canvas'); m.width = mw; m.height = mh;
    const mg = m.getContext('2d'), mi = mg.createImageData(mw, mh);
    for (let i = 0; i < mw * mh; i++) {
      let v = mask[i];
      if (curve) v = curve(v);
      mi.data[i * 4 + 3] = Math.max(0, Math.min(255, Math.round(v * 255)));
    }
    mg.putImageData(mi, 0, 0);
    const out = canvasOf(src);
    const g = out.getContext('2d');
    g.globalCompositeOperation = 'destination-in';
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
    g.drawImage(m, 0, 0, out.width, out.height);
    return out;
  }

  // ---------- A. MediaPipe (사람) ----------
  let mp = null;
  function loadMP() {
    if (!mp) {
      mp = (async () => {
        const v = await import(`${MP_BASE}/vision_bundle.mjs`);
        const files = await v.FilesetResolver.forVisionTasks(`${MP_BASE}/wasm`);
        const make = (model, opts) => v.ImageSegmenter.createFromOptions(files, { baseOptions: { modelAssetPath: model, delegate: 'CPU' }, runningMode: 'IMAGE', ...opts });
        const [deeplab, selfie] = await Promise.all([
          make(DEEPLAB, { outputCategoryMask: true, outputConfidenceMasks: false }),
          make(SELFIE, { outputCategoryMask: false, outputConfidenceMasks: true }),
        ]);
        return { deeplab, selfie };
      })();
      mp.catch(() => { mp = null; });
    }
    return mp;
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
  /** 작은 격자(sw×sh) 값을 다른 격자의 한 영역으로 (가까운 칸) */
  function resample(a, aw, ah, rx, ry, rw, rh, w, h) {
    const o = new Float32Array(w * h);
    for (let y = 0; y < h; y++) {
      const sy = Math.min(ah - 1, Math.max(0, Math.floor(ry + (y + 0.5) * rh / h)));
      for (let x = 0; x < w; x++) o[y * w + x] = a[sy * aw + Math.min(aw - 1, Math.max(0, Math.floor(rx + (x + 0.5) * rw / w)))];
    }
    return o;
  }

  /** 사람 사진이면 사람만 남긴 캔버스, 아니면 null */
  async function person(src) {
    const { deeplab, selfie } = await loadMP();
    const [W0, H0] = sizeOf(src);
    // 1) DeepLab: 사람이 있는지 + 사람 자리 (사람 칸이 전체의 3% 이상이고 다른 물체보다 많을 때)
    const c = canvasOf(src, 513);
    const r1 = deeplab.segment(c);
    const cm = r1.categoryMask, cat = cm.getAsUint8Array().slice(), cw = cm.width, ch = cm.height;
    r1.close();
    const P = new Float32Array(cw * ch);
    let pn = 0, other = 0, bx0 = cw, by0 = ch, bx1 = -1, by1 = -1;
    for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
      const v = cat[y * cw + x];
      if (v === PERSON) { P[y * cw + x] = 1; pn++; if (x < bx0) bx0 = x; if (x > bx1) bx1 = x; if (y < by0) by0 = y; if (y > by1) by1 = y; }
      else if (v !== 0) other++;
    }
    if (pn < cat.length * 0.03 || pn < other) return null;
    // 1-1) 전체 사진으로 셀피 모델을 한 번: DeepLab이 놓친 옷자락(한복 치마 등)도 "사람 자리"에 넣음 (확실한 곳만)
    const r0 = selfie.segment(c);
    const m0k = r0.confidenceMasks[r0.confidenceMasks.length - 1];
    const m0 = resample(m0k.getAsFloat32Array(), m0k.width, m0k.height, 0, 0, m0k.width, m0k.height, cw, ch);
    r0.close();
    let s0 = 0, n0 = 0;
    for (let i = 0; i < m0.length; i++) if (P[i]) { s0 += m0[i]; n0++; }
    const inv0 = n0 && s0 / n0 < 0.5;
    for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
      const v = inv0 ? 1 - m0[y * cw + x] : m0[y * cw + x];
      if (v > 0.8 && !P[y * cw + x]) { P[y * cw + x] = 1; if (x < bx0) bx0 = x; if (x > bx1) bx1 = x; if (y < by0) by0 = y; if (y > by1) by1 = y; }
    }
    // 2) 사람 둘레만 잘라서 셀피 모델에 (사람이 크게 들어가야 가장자리가 또렷함)
    const pad = Math.round(Math.max(cw, ch) * 0.06);
    bx0 = Math.max(0, bx0 - pad); by0 = Math.max(0, by0 - pad); bx1 = Math.min(cw - 1, bx1 + pad); by1 = Math.min(ch - 1, by1 + pad);
    const kx = W0 / cw, ky = H0 / ch;
    const sx = bx0 * kx, sy = by0 * ky, sW = (bx1 - bx0 + 1) * kx, sH = (by1 - by0 + 1) * ky;
    const kc = Math.min(1, MAX_IN / Math.max(sW, sH));
    const crop = document.createElement('canvas'); crop.width = Math.max(1, Math.round(sW * kc)); crop.height = Math.max(1, Math.round(sH * kc));
    const cg = crop.getContext('2d'); cg.drawImage(src, sx, sy, sW, sH, 0, 0, crop.width, crop.height);
    const r2 = selfie.segment(crop);
    const masks = r2.confidenceMasks, mk = masks[masks.length - 1];   // 마스크가 2장이면 두 번째가 사람
    let m = mk.getAsFloat32Array().slice();
    const mw = mk.width, mh = mk.height;
    r2.close();
    // 3) DeepLab이 사람이라고 본 곳을 조금 넓힌 범위 밖은 지움 (벤치 · 바닥 얼룩 제거)
    const gate = resample(boxBlur(dilate(P, cw, ch, Math.max(2, Math.round(Math.max(cw, ch) * 0.03))), cw, ch, 2), cw, ch, bx0, by0, bx1 - bx0 + 1, by1 - by0 + 1, mw, mh);
    // 사람/배경이 뒤집혀 나오면 바로잡기
    let sum = 0, n = 0;
    for (let i = 0; i < m.length; i++) if (gate[i] > 0.99) { sum += m[i]; n++; }
    if (n && sum / n < 0.5) for (let i = 0; i < m.length; i++) m[i] = 1 - m[i];
    m = boxBlur(m, mw, mh, Math.ceil(Math.max(mw, mh) / 256));   // 작은 마스크를 늘리며 생긴 계단 없애기
    for (let i = 0; i < m.length; i++) m[i] *= gate[i];
    // 4) 사진 경계를 따라 가장자리 다듬기
    const gc = document.createElement('canvas'); gc.width = mw; gc.height = mh;
    const gg = gc.getContext('2d'); gg.drawImage(crop, 0, 0, mw, mh);
    const px = gg.getImageData(0, 0, mw, mh).data, I = new Float32Array(mw * mh);
    for (let i = 0; i < I.length; i++) I[i] = (0.299 * px[i * 4] + 0.587 * px[i * 4 + 1] + 0.114 * px[i * 4 + 2]) / 255;
    const q = guided(I, m, mw, mh, Math.max(4, Math.round(Math.max(mw, mh) * 0.006)), 0.002);
    // 4-1) 몸 안쪽의 반투명 구멍 메우기: 닫기(넓혔다 좁힘) + 바깥과 이어지지 않은 빈 곳 채우기
    const Bm = new Float32Array(mw * mh);
    for (let i = 0; i < Bm.length; i++) Bm[i] = q[i] > 0.5 ? 1 : 0;
    const rc = Math.max(2, Math.round(Math.max(mw, mh) * 0.012));
    const closed = dilate(Bm, mw, mh, rc), inv = new Float32Array(mw * mh);
    for (let i = 0; i < inv.length; i++) inv[i] = 1 - closed[i];
    const core = dilate(inv, mw, mh, rc + 1);       // core = 1 - (닫은 뒤 조금 더 좁힌 것) → 가장자리는 가이드 필터 결과 그대로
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
    // 닫기로 이어진 몸 안쪽(원래 core가 아닌 곳)은 그대로 불투명
    for (let i = 0; i < q.length; i++) if (core[i] <= 0.5) q[i] = Math.max(q[i], 1);
    // 5) 원본 크기 마스크: 자른 영역에만 그리고 나머지는 투명
    const mc = document.createElement('canvas'); mc.width = mw; mc.height = mh;
    const mg = mc.getContext('2d'), mi = mg.createImageData(mw, mh);
    for (let i = 0; i < mw * mh; i++) mi.data[i * 4 + 3] = Math.max(0, Math.min(255, Math.round((q[i] - 0.3) / 0.4 * 255)));
    mg.putImageData(mi, 0, 0);
    const out = canvasOf(src), og = out.getContext('2d');
    const full = document.createElement('canvas'); full.width = out.width; full.height = out.height;
    const fg = full.getContext('2d'); fg.imageSmoothingQuality = 'high'; fg.drawImage(mc, sx, sy, sW, sH);
    og.globalCompositeOperation = 'destination-in'; og.drawImage(full, 0, 0);
    return out;
  }

  // ---------- B. U²-Netp (그 밖) ----------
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
  async function general(src) {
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
    const m = new Float32Array(S * S), span = Math.max(1e-6, hi - lo);
    for (let i = 0; i < S * S; i++) m[i] = (pred[i] - lo) / span;
    return applyMask(src, m, S, S, (v) => Math.max(0, Math.min(1, (v - 0.1) / 0.8)));
  }

  /** kind: 'photo' = 사람 사진이면 A, 아니면 B / 그 밖 = B */
  async function remove(src, kind) {
    api.lastPath = '';
    if (kind === 'photo') {
      try { const r = await person(src); if (r) { api.lastPath = 'A'; return r; } } catch (e) { api.lastPath = 'A-fail ' + e; }
    }
    const r = await general(src);
    if (!api.lastPath || kind !== 'photo') api.lastPath = 'B';
    return r;
  }
  /** 처음 쓰는지 (받을 것이 남았는지) — "처음 한 번 준비 중" 안내용 */
  const firstTime = (kind) => (kind === 'photo' ? !mp : false) || !u2;

  const api = { remove, firstTime, lastPath: '' };   // lastPath: 마지막에 쓴 방법 (확인용)
  window.DecoBG = api;
})();
