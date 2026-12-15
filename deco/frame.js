/*
 * 아바티콘 웹 꾸미기 — 사진 프레임 · 콜라주 (3a, 2026-12-16)
 * 앱 DecoFrame.kt와 같은 모양 · 크기 · 테두리. 모든 모양을 촘촘한 점 목록(닫힌 선)으로 만들어서
 * 채우기 · 자르기 · 테두리 · 손그림 흔들림을 같은 방법으로 그림.
 * window.DecoFrame 으로 app.js에 제공
 */
(() => {
  'use strict';
  const CIRCLE = 0, HEART = 1, ROUND = 2, SQUARE = 3, STAR = 4, CLOUD = 5, ARCH = 6, POLAROID = 7;
  const SHAPES = [CIRCLE, HEART, ROUND, SQUARE, STAR, CLOUD, ARCH, POLAROID];
  const S = 1000;                 // 모양 기본 크기
  const PAD = 90;                 // 테두리(네온 빛 번짐 포함)가 바깥으로 나갈 여백
  const WIDTHS = [14, 26, 42];

  function size(shape, aspect) {
    if (aspect > 0 && (shape === SQUARE || shape === ROUND)) return [S, S / aspect];   // 콜라주 칸
    if (shape === ARCH) return [S, S * 1.3];
    if (shape === POLAROID) return [S, S * 1.2];
    return [S, S];
  }

  // ---------- 점 목록 만들기 ----------
  function ellipsePts(cx, cy, rx, ry, n = 240) {
    const o = [];
    for (let i = 0; i < n; i++) { const a = 2 * Math.PI * i / n; o.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); }
    return o;
  }
  function cubic(o, p0, p1, p2, p3, n = 48) {
    for (let i = 1; i <= n; i++) {
      const t = i / n, u = 1 - t;
      o.push([u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
              u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]]);
    }
  }
  /** 둥근 네모 (모서리마다 반지름 따로: 왼위 · 오위 · 오아래 · 왼아래) */
  function roundRectPts(l, t, r, b, radii) {
    const [r1, r2, r3, r4] = radii, o = [];
    const arc = (cx, cy, rad, a0) => {
      if (rad <= 0) { o.push([cx, cy]); return; }
      for (let i = 0; i <= 16; i++) { const a = a0 + (Math.PI / 2) * i / 16; o.push([cx + rad * Math.cos(a), cy + rad * Math.sin(a)]); }
    };
    arc(r1 ? l + r1 : l, r1 ? t + r1 : t, r1, Math.PI);
    arc(r2 ? r - r2 : r, r2 ? t + r2 : t, r2, -Math.PI / 2);
    arc(r3 ? r - r3 : r, r3 ? b - r3 : b, r3, 0);
    arc(r4 ? l + r4 : l, r4 ? b - r4 : b, r4, Math.PI / 2);
    return o;
  }
  /** 구름: 둥근 네모 + 동그라미 3개의 합집합 → 가운데에서 바깥으로 광선을 쏴서 경계를 찾음 */
  function cloudPts(w, h) {
    const rr = { l: w * 0.06, t: h * 0.45, r: w * 0.94, b: h * 0.84, rad: w * 0.2 };
    const circles = [[0.30, 0.50, 0.21], [0.55, 0.38, 0.28], [0.77, 0.53, 0.18]].map(([x, y, r]) => [w * x, h * y, w * r]);
    const inRR = (x, y) => {
      if (x < rr.l || x > rr.r || y < rr.t || y > rr.b) return false;
      const rad = Math.min(rr.rad, (rr.r - rr.l) / 2, (rr.b - rr.t) / 2);
      const cx = Math.min(Math.max(x, rr.l + rad), rr.r - rad), cy = Math.min(Math.max(y, rr.t + rad), rr.b - rad);
      return Math.hypot(x - cx, y - cy) <= rad;
    };
    const inside = (x, y) => inRR(x, y) || circles.some(([cx, cy, r]) => Math.hypot(x - cx, y - cy) <= r);
    const cx = w * 0.52, cy = h * 0.6, n = 720, o = [];
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, dx = Math.cos(a), dy = Math.sin(a);
      let lo = 0, hi = w;                          // 밖에서 안으로 처음 닿는 곳 (가장 먼 경계)
      for (let d = w; d > 0; d -= 4) if (inside(cx + dx * d, cy + dy * d)) { lo = d; hi = d + 4; break; }
      for (let k = 0; k < 12; k++) { const m = (lo + hi) / 2; if (inside(cx + dx * m, cy + dy * m)) lo = m; else hi = m; }
      o.push([cx + dx * lo, cy + dy * lo]);
    }
    return o;
  }
  const cache = new Map();
  /** 바깥 모양 (테두리가 따라가는 선) */
  function outline(shape, aspect = 0) {
    const key = shape + ':' + (aspect || 0).toFixed(4);
    if (cache.has(key)) return cache.get(key);
    const [w, h] = size(shape, aspect);
    let o;
    switch (shape) {
      case CIRCLE: o = ellipsePts(w / 2, h / 2, w / 2, h / 2); break;
      case HEART: {
        const P = (x, y) => [w * x, h * y];
        o = [P(0.5, 0.93)];
        cubic(o, P(0.5, 0.93), P(0.02, 0.62), P(-0.02, 0.18), P(0.26, 0.09));
        cubic(o, P(0.26, 0.09), P(0.40, 0.04), P(0.48, 0.14), P(0.5, 0.22));
        cubic(o, P(0.5, 0.22), P(0.52, 0.14), P(0.60, 0.04), P(0.74, 0.09));
        cubic(o, P(0.74, 0.09), P(1.02, 0.18), P(0.98, 0.62), P(0.5, 0.93));
        o.pop();
        break;
      }
      case ROUND: { const r = Math.min(w, h) * 0.12; o = roundRectPts(0, 0, w, h, [r, r, r, r]); break; }
      case STAR: {
        o = [];
        for (let i = 0; i < 10; i++) {
          const r = i % 2 === 0 ? w / 2 : w * 0.24, a = (-90 + i * 36) * Math.PI / 180;
          o.push([w / 2 + r * Math.cos(a), h * 0.53 + r * Math.sin(a)]);
        }
        break;
      }
      case CLOUD: o = cloudPts(w, h); break;
      case ARCH: o = roundRectPts(0, 0, w, h, [w / 2, w / 2, 0, 0]); break;
      default: o = [[0, 0], [w, 0], [w, h], [0, h]];   // 네모 · 폴라로이드(바깥 카드)
    }
    cache.set(key, o);
    return o;
  }
  /** 사진이 보이는 영역 (폴라로이드만 바깥과 다름) */
  const photoClip = (shape, aspect) => (shape === POLAROID ? [[S * 0.06, S * 0.06], [S * 0.94, S * 0.06], [S * 0.94, S * 0.94], [S * 0.06, S * 0.94]] : outline(shape, aspect));
  function path(pts) {
    const p = new Path2D();
    pts.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y)));
    p.closePath();
    return p;
  }
  function bounds(pts) {
    let l = Infinity, t = Infinity, r = -Infinity, b = -Infinity;
    for (const [x, y] of pts) { if (x < l) l = x; if (x > r) r = x; if (y < t) t = y; if (y > b) b = y; }
    return { l, t, r, b, w: r - l, h: b - t, cx: (l + r) / 2, cy: (t + b) / 2 };
  }

  // ---------- 손그림 · 크레용 (고정 seed → 다시 그려도 같은 모양) ----------
  function rng(seed) {                             // mulberry32
    let a = seed >>> 0;
    return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const seedOf = (spec) => spec.shape * 7919 + spec.width * 131 + spec.border * 17 + 12345;
  /** 모양 선을 짧은 간격으로 다시 나눠 법선 방향으로 살짝 흔든 선 */
  function wobble(pts, seed, amp, step = 10) {
    const rnd = rng(seed), p1 = rnd() * 6.28, p2 = rnd() * 6.28, p3 = rnd() * 6.28;
    const closed = pts.concat([pts[0]]), acc = [0];
    for (let i = 1; i < closed.length; i++) acc.push(acc[i - 1] + Math.hypot(closed[i][0] - closed[i - 1][0], closed[i][1] - closed[i - 1][1]));
    const len = acc[acc.length - 1], n = Math.max(8, Math.floor(len / step));
    const out = new Path2D();
    let j = 1, px = 0, py = 0;
    for (let i = 0; i <= n; i++) {
      const d = len * i / n;
      while (j < closed.length - 1 && acc[j] < d) j++;
      const a = closed[j - 1], b = closed[j], seg = Math.max(1e-6, acc[j] - acc[j - 1]), k = (d - acc[j - 1]) / seg;
      const x0 = a[0] + (b[0] - a[0]) * k, y0 = a[1] + (b[1] - a[1]) * k;
      const tx = (b[0] - a[0]) / seg, ty = (b[1] - a[1]) / seg;
      const t = d / len * 6.2832;
      const off = amp * (0.55 * Math.sin(t * 3 + p1) + 0.3 * Math.sin(t * 7 + p2) + 0.15 * Math.sin(t * 17 + p3));
      const x = x0 - ty * off, y = y0 + tx * off;
      if (i === 0) out.moveTo(x, y); else out.quadraticCurveTo(px, py, (px + x) / 2, (py + y) / 2);
      px = x; py = y;
    }
    out.lineTo(px, py);
    return out;
  }
  function grain(c, color, seed) {                 // 크레용 입자 무늬 (구멍 + 진하기 다름)
    const n = 96, rnd = rng(seed), cv = document.createElement('canvas');
    cv.width = cv.height = n;
    const g = cv.getContext('2d'), im = g.createImageData(n, n), v = parseInt(color.slice(1), 16);
    for (let i = 0; i < n * n; i++) {
      const r = rnd();
      im.data[i * 4] = v >> 16 & 255; im.data[i * 4 + 1] = v >> 8 & 255; im.data[i * 4 + 2] = v & 255;
      im.data[i * 4 + 3] = r < 0.18 ? 0 : 110 + Math.floor(rnd() * 146);
    }
    g.putImageData(im, 0, 0);
    return c.createPattern(cv, 'repeat');
  }

  /** 빈 프레임이라도 저장에 남길 모양이 있는지 (배경색 · 테두리 · 폴라로이드 흰 판) */
  const hasStyle = (f) => !!f.spec.bg || f.spec.border > 0 || f.spec.shape === POLAROID;

  /**
   * 프레임 그림 (크기 = 모양 + PAD*2). f = { spec, photo, px, py, ps, fit }
   * 사진이 없으면 회색 점선 + "+" (화면용). export = true 면 점선 · "+" · 회색 없이 배경색 · 테두리만 (저장용)
   */
  function render(f, export_ = false) {
    const sp = f.spec, [w, h] = size(sp.shape, sp.aspect);
    const cv = document.createElement('canvas');
    cv.width = Math.ceil(w + PAD * 2); cv.height = Math.ceil(h + PAD * 2);
    const c = cv.getContext('2d');
    c.translate(PAD, PAD);
    const outPts = outline(sp.shape, sp.aspect), out = path(outPts);
    const clipPts = photoClip(sp.shape, sp.aspect), clip = path(clipPts), area = bounds(clipPts);
    if (sp.shape === POLAROID) { c.fillStyle = '#ffffff'; c.fill(out); }
    const photo = f.photo;
    c.save();
    c.clip(clip);
    if (sp.bg) { c.fillStyle = sp.bg; c.fillRect(area.l - 2, area.t - 2, area.w + 4, area.h + 4); }   // 프레임 안 배경색 (사진 아래)
    if (photo) {
      const pw = photo.naturalWidth || photo.width, ph = photo.naturalHeight || photo.height;
      // 사진은 꽉 채움(cover), 스티커는 전체가 보이게(fit)
      const k = (f.fit ? Math.min(area.w / pw, area.h / ph) : Math.max(area.w / pw, area.h / ph)) * (f.ps || 1);
      const dw = pw * k, dh = ph * k, cx = area.cx + (f.px || 0), cy = area.cy + (f.py || 0);
      c.imageSmoothingQuality = 'high';
      c.drawImage(photo, cx - dw / 2, cy - dh / 2, dw, dh);
    } else if (!export_) {
      if (!sp.bg) { c.fillStyle = 'rgba(136,136,136,.25)'; c.fillRect(area.l, area.t, area.w, area.h); }
      c.fillStyle = '#888888'; c.font = '260px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('+', area.cx, area.cy);
    }
    c.restore();
    if (!photo && !export_) {
      c.save(); c.lineWidth = 8; c.strokeStyle = '#888888'; c.setLineDash([30, 20]); c.stroke(clip); c.restore();
    }
    // 테두리
    const sw = WIDTHS[Math.max(0, Math.min(2, sp.width))];
    c.lineJoin = 'round'; c.lineCap = 'round';
    if (sp.border >= 4) {
      const seed = seedOf(sp);
      if (sp.border === 4) {                       // 네온: 같은 색 빛 번짐 두 번 + 색 선 + 흰 심선
        c.save();
        c.strokeStyle = sp.color; c.lineWidth = sw * 1.8; c.shadowColor = sp.color; c.shadowBlur = sw * 3;
        c.stroke(out); c.stroke(out);
        c.restore();
        c.strokeStyle = sp.color; c.lineWidth = sw * 0.9; c.stroke(out);
        c.strokeStyle = 'rgba(255,255,255,.92)'; c.lineWidth = sw * 0.35; c.stroke(out);
      } else if (sp.border === 5) {                // 붓: 조금씩 다르게 흔들린 반투명 선 3번
        c.strokeStyle = sp.color; c.globalAlpha = 190 / 255;
        for (let i = 0; i < 3; i++) { c.lineWidth = sw * (0.7 + 0.15 * i); c.stroke(wobble(outPts, seed + i * 101, sw * 0.35)); }
        c.globalAlpha = 1;
      } else {                                     // 크레용: 흔들린 선 2번에 입자 무늬
        c.strokeStyle = grain(c, sp.color, seed);
        for (let i = 0; i < 2; i++) { c.lineWidth = sw * (1 - 0.2 * i); c.stroke(wobble(outPts, seed + i * 53, sw * 0.22, 8)); }
      }
    } else if (sp.border > 0) {
      // 이중선은 굵은 선 가운데를 지워서 두 줄로 (따로 그린 뒤 얹음)
      const L = document.createElement('canvas'); L.width = cv.width; L.height = cv.height;
      const g = L.getContext('2d');
      g.translate(PAD, PAD); g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = sp.color;
      g.lineWidth = sp.border === 3 ? sw * 1.8 : sw;
      if (sp.border === 2) g.setLineDash([sw * 2.2, sw * 1.6]);
      g.stroke(out);
      if (sp.border === 3) { g.globalCompositeOperation = 'destination-out'; g.lineWidth = sw * 0.6; g.stroke(out); }
      c.drawImage(L, -PAD, -PAD);
    }
    return cv;
  }

  /** 모양 선택용 작은 아이콘 */
  function icon(shape, px, color) {
    const [w, h] = size(shape, 0), k = px / Math.max(w, h);
    const cv = document.createElement('canvas'); cv.width = cv.height = px;
    const c = cv.getContext('2d');
    c.translate((px - w * k) / 2, (px - h * k) / 2); c.scale(k, k);
    c.fillStyle = color; c.fill(path(outline(shape)));
    if (shape === POLAROID) { c.fillStyle = '#ffffff'; c.fill(path(photoClip(shape))); }
    return cv;
  }

  // ---------- 콜라주 틀 (캔버스 비율 0~1 칸들: [왼, 위, 오른, 아래]) ----------
  const grid = (cols, rows) => {
    const o = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) o.push([c / cols, r / rows, (c + 1) / cols, (r + 1) / rows]);
    return o;
  };
  const COLLAGES = [
    [[0, 0, .5, 1], [.5, 0, 1, 1]],                                      // 좌우 2
    [[0, 0, 1, .5], [0, .5, 1, 1]],                                      // 위아래 2
    [[0, 0, 1, .6], [0, .6, .5, 1], [.5, .6, 1, 1]],                     // 큰 칸 + 2
    [[0, 0, 1 / 3, 1], [1 / 3, 0, 2 / 3, 1], [2 / 3, 0, 1, 1]],          // 세로 3줄
    [[0, 0, 1, 1 / 3], [0, 1 / 3, 1, 2 / 3], [0, 2 / 3, 1, 1]],          // 가로 3줄
    grid(2, 2),
    [[0, 0, 1, .6], [0, .6, 1 / 3, 1], [1 / 3, .6, 2 / 3, 1], [2 / 3, .6, 1, 1]],   // 큰 칸 + 3
    grid(2, 3),
    grid(3, 3),
  ];
  /** 틀 고르기 아이콘 (세로 9:16 판에 칸) */
  function collageIcon(i, hPx) {
    const wPx = Math.round(hPx * 9 / 16), cv = document.createElement('canvas');
    cv.width = wPx; cv.height = hPx;
    const c = cv.getContext('2d'), g = hPx * 0.03;
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, wPx, hPx);
    c.fillStyle = '#ff9cc9';
    for (const [l, t, r, b] of COLLAGES[i]) {
      const x = l * wPx + g, y = t * hPx + g, w = (r - l) * wPx - 2 * g, h = (b - t) * hPx - 2 * g;
      c.beginPath(); c.moveTo(x + g, y); c.arcTo(x + w, y, x + w, y + h, g); c.arcTo(x + w, y + h, x, y + h, g); c.arcTo(x, y + h, x, y, g); c.arcTo(x, y, x + w, y, g); c.fill();
    }
    return cv;
  }

  window.DecoFrame = { SHAPES, ROUND, SQUARE, POLAROID, S, PAD, render, hasStyle, icon, COLLAGES, collageIcon, area: (sp) => bounds(photoClip(sp.shape, sp.aspect)) };
})();
