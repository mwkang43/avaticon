/*
 * 아바티콘 웹 꾸미기 — 배경 지우기 (4b, 2026-12-16). 모두 브라우저 안에서 (사진이 밖으로 나가지 않음)
 *  - 사람 사진: MediaPipe — DeepLabV3로 사람이 있는지 보고, 있으면 셀피 분리 모델로 사람만 (머리카락 가장자리가 깔끔)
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
  /** 사람 사진이면 사람만 남긴 캔버스, 아니면 null */
  async function person(src) {
    const { deeplab, selfie } = await loadMP();
    const c = canvasOf(src, MAX_IN);
    // 1) 사람이 있는지: 사람 칸이 전체의 3% 이상이고 사람 아닌 물체보다 많을 때
    const r1 = deeplab.segment(c);
    const cm = r1.categoryMask, cat = cm.getAsUint8Array().slice(), cw = cm.width, ch = cm.height;
    let p = 0, other = 0;
    for (let i = 0; i < cat.length; i++) { if (cat[i] === PERSON) p++; else if (cat[i] !== 0) other++; }
    r1.close();
    if (p < cat.length * 0.03 || p < other) return null;
    // 2) 사람 분리 (확률 마스크)
    const r2 = selfie.segment(c);
    const masks = r2.confidenceMasks, mk = masks[masks.length - 1];   // 마스크가 2장이면 두 번째가 사람
    const conf = mk.getAsFloat32Array().slice(), mw = mk.width, mh = mk.height;
    r2.close();
    // 혹시 사람/배경이 뒤집혀 나오면 바로잡기: DeepLab이 사람이라고 본 곳의 평균이 0.5 미만이면 반전
    if (mw === cw && mh === ch) {
      let sum = 0, n = 0;
      for (let i = 0; i < cat.length; i++) if (cat[i] === PERSON) { sum += conf[i]; n++; }
      if (n && sum / n < 0.5) for (let i = 0; i < conf.length; i++) conf[i] = 1 - conf[i];
    }
    // 가장자리를 조금 또렷하게 (0.25 이하 투명, 0.75 이상 불투명)
    return applyMask(src, conf, mw, mh, (v) => Math.max(0, Math.min(1, (v - 0.25) / 0.5)));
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
    if (kind === 'photo') {
      try { const r = await person(src); if (r) return r; } catch (e) { /* MediaPipe를 못 쓰면 B로 */ }
    }
    return general(src);
  }
  /** 처음 쓰는지 (받을 것이 남았는지) — "처음 한 번 준비 중" 안내용 */
  const firstTime = (kind) => (kind === 'photo' ? !mp : false) || !u2;

  window.DecoBG = { remove, firstTime };
})();
