/*
 * 아바티콘 웹 꾸미기 — 필터 · 뿌리기 · 펜 (3b, 2026-12-16 · 4d 펜 14종 모두)
 * 앱 DecoFilter.kt · DecoSprinkle.kt · DecoPen.kt와 같은 값.
 * 필터는 아이폰 사파리도 되게 캔버스 filter 대신 픽셀 색 계산으로 함. window.DecoFX 로 app.js에 제공
 */
(() => {
  'use strict';

  /** 고정 seed 난수 (다시 그려도 같은 배치) */
  function rng(seed) {
    let a = seed >>> 0;
    const r = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    r.int = (n) => Math.floor(r() * n);
    r.gauss = () => { const u = Math.max(1e-9, r()), v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
    return r;
  }
  const hex = (c) => { const v = parseInt(c.slice(1), 16); return [v >> 16 & 255, v >> 8 & 255, v & 255]; };
  const mix = (a, b, t) => { const x = hex(a), y = hex(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };

  // ================= 필터 =================
  const ORIGINAL = 0, SOFT = 1, BW = 2, WARM = 3, COOL = 4, VINTAGE = 5, BRIGHT = 6, PINK = 7, FADED = 8;
  const FILTER_COUNT = 9;
  const ID = [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0];
  const scaleRGB = (r, g, b, ar = 0, ag = 0, ab = 0) => [r, 0, 0, 0, ar, 0, g, 0, 0, ag, 0, 0, b, 0, ab, 0, 0, 0, 1, 0];
  function sat(s) {                                // 안드로이드 ColorMatrix.setSaturation과 같은 값
    const R = 0.213 * (1 - s), G = 0.715 * (1 - s), B = 0.072 * (1 - s);
    return [R + s, G, B, 0, 0, R, G + s, B, 0, 0, R, G, B + s, 0, 0, 0, 0, 0, 1, 0];
  }
  /** a를 먼저, 그다음 b (안드로이드 postConcat) */
  function concat(a, b) {
    const o = new Array(20).fill(0);
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 5; c++) {
        let v = c === 4 ? b[r * 5 + 4] : 0;
        for (let k = 0; k < 4; k++) v += b[r * 5 + k] * (c === 4 ? a[k * 5 + 4] : a[k * 5 + c]);
        o[r * 5 + c] = v;
      }
    }
    return o;
  }
  function target(f) {
    switch (f) {
      case BW: return sat(0);
      case WARM: return scaleRGB(1.08, 1.02, 0.86, 12, 4, 0);
      case COOL: return scaleRGB(0.90, 1.0, 1.10, 0, 4, 14);
      case BRIGHT: return concat(sat(1.25), scaleRGB(1.07, 1.07, 1.07, 10, 10, 10));
      case PINK: return scaleRGB(1.06, 0.95, 1.02, 20, 0, 12);
      case FADED: return concat(sat(0.82), scaleRGB(0.84, 0.84, 0.84, 34, 34, 34));
      case VINTAGE: return [0.50, 0.42, 0.12, 0, 18, 0.30, 0.60, 0.10, 0, 10, 0.22, 0.36, 0.30, 0, 0, 0, 0, 0, 1, 0];
      case SOFT: return concat(sat(0.9), scaleRGB(1.05, 1.04, 1.05, 14, 12, 14));
      default: return ID;
    }
  }
  /** 원본과 필터 사이를 강도 k(0~1)로 섞은 색 변환 */
  const blend = (f, k) => target(f).map((t, i) => ID[i] + (t - ID[i]) * k);
  function applyMatrix(d, m) {
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i], g = d[i + 1], b = d[i + 2];
      d[i] = m[0] * r + m[1] * g + m[2] * b + m[4];
      d[i + 1] = m[5] * r + m[6] * g + m[7] * b + m[9];
      d[i + 2] = m[10] * r + m[11] * g + m[12] * b + m[14];
    }
  }
  let grainCv = null;
  function grainPattern(c) {                       // 필름 입자 (128px 반복)
    if (!grainCv) {
      const n = 128, r = rng(42), cv = document.createElement('canvas'); cv.width = cv.height = n;
      const g = cv.getContext('2d'), im = g.createImageData(n, n);
      for (let i = 0; i < n * n; i++) { const v = r.int(256); im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = r.int(90); }
      g.putImageData(im, 0, 0); grainCv = cv;
    }
    return c.createPattern(grainCv, 'repeat');
  }
  /** 빈티지: 필름 입자 + 가장자리 어둡게 */
  function overlay(c, w, h, f, k) {
    if (f !== VINTAGE) return;
    c.save();
    c.globalAlpha = k * 70 / 255; c.fillStyle = grainPattern(c); c.fillRect(0, 0, w, h);
    c.globalAlpha = 1;
    const r = Math.max(w, h) * 0.75, gr = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, r);
    gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.55, 'rgba(0,0,0,0)'); gr.addColorStop(1, `rgba(0,0,0,${(k * 120 / 255).toFixed(3)})`);
    c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.restore();
  }
  /** 뽀샤시: 아주 작게 줄인 사본을 늘려서 Screen으로 겹침 */
  function softGlow(c, w, h, k) {
    const sw = Math.max(1, Math.round(w / 12)), sh = Math.max(1, Math.round(h / 12));
    const s = document.createElement('canvas'); s.width = sw; s.height = sh;
    s.getContext('2d').drawImage(c.canvas, 0, 0, sw, sh);
    c.save();
    c.globalCompositeOperation = 'screen'; c.globalAlpha = k * 150 / 255; c.imageSmoothingQuality = 'high';
    c.drawImage(s, 0, 0, w, h);
    c.restore();
  }
  /** 캔버스에 이미 그린 내용 전체에 필터 (화면 · 저장 공통, 픽셀 단위) */
  function filterCanvas(c, w, h, f, strength) {
    if (!f) return;
    const k = Math.max(0, Math.min(100, strength)) / 100;
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
    const im = c.getImageData(0, 0, w, h);
    applyMatrix(im.data, blend(f, k));
    c.putImageData(im, 0, 0);
    if (f === SOFT) softGlow(c, w, h, k);
    overlay(c, w, h, f, k);
    c.restore();
  }
  /** 그림 하나에 필터 → 같은 크기 새 캔버스 (원본은 그대로). 투명한 곳은 투명하게 유지 */
  function filterImage(src, f, strength) {
    const w = src.naturalWidth || src.width, h = src.naturalHeight || src.height;
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    const c = cv.getContext('2d');
    c.drawImage(src, 0, 0, w, h);
    filterCanvas(c, w, h, f, strength);
    c.globalCompositeOperation = 'destination-in';
    c.drawImage(src, 0, 0, w, h);
    return cv;
  }

  // ================= 뿌리기 =================
  const STAR_LINE = 0, STAR = 1, SPARK4 = 2, SPARK8 = 3, CROSS = 4, DOT = 5, HEART_LINE = 6, HEART = 7;
  const RING = 8, BUBBLE = 9, SQUARE = 10, STRIP = 11, WAVE = 12, SNOW = 13;
  const SETS = [
    [[STAR_LINE, 4], [STAR, 3], [SPARK4, 3], [DOT, 2]],       // ⭐ 별
    [[HEART_LINE, 4], [HEART, 4], [DOT, 2]],                  // 💗 하트
    [[SPARK4, 5], [SPARK8, 2], [CROSS, 2], [DOT, 2]],         // ✨ 반짝이
    [[DOT, 3], [SQUARE, 3], [STRIP, 3], [WAVE, 2]],           // 🎉 색종이
    [[SNOW, 4], [DOT, 4], [RING, 1]],                         // ❄️ 눈
    [[RING, 4], [BUBBLE, 4], [DOT, 1]],                       // 🫧 방울
  ];
  const SET_ICONS = ['⭐', '💗', '✨', '🎉', '❄️', '🫧'];
  const CUSTOM = 100;
  const SP_COLORS = ['#ffffff', '#ff8fc7', '#ffe066', '#c8a2ff', '#8fd3ff', null];   // null = 여러 색
  const MULTI = ['#ff8fc7', '#ffe066', '#c8a2ff', '#8fd3ff', '#9be7c4', '#ffb38a', '#ffffff'];
  const RAD = Math.PI / 180;

  function starPath(cx, cy, r, inner, points, rot) {
    const p = new Path2D();
    for (let i = 0; i < points * 2; i++) {
      const rr = i % 2 === 0 ? r : r * inner, a = (rot + i * 180 / points - 90) * RAD;
      const x = cx + rr * Math.cos(a), y = cy + rr * Math.sin(a);
      i ? p.lineTo(x, y) : p.moveTo(x, y);
    }
    p.closePath(); return p;
  }
  /** 반짝이: 안으로 휜 마름모 (4 · 8갈래) */
  function sparkPath(cx, cy, r, rot, arms) {
    const p = new Path2D();
    for (let i = 0; i < arms; i++) {
      const a = (rot + i * 360 / arms - 90) * RAD, a2 = (rot + (i + 1) * 360 / arms - 90) * RAD;
      const rr = arms === 8 && i % 2 === 1 ? r * 0.55 : r, rr2 = arms === 8 && (i + 1) % 2 === 1 ? r * 0.55 : r;
      if (i === 0) p.moveTo(cx + rr * Math.cos(a), cy + rr * Math.sin(a));
      p.quadraticCurveTo(cx, cy, cx + rr2 * Math.cos(a2), cy + rr2 * Math.sin(a2));
    }
    p.closePath(); return p;
  }
  function heartPath(cx, cy, r) {
    const w = r * 2, h = r * 1.8, l = cx - r, t = cy - h / 2, p = new Path2D();
    p.moveTo(cx, t + h * 0.93);
    p.bezierCurveTo(l + w * 0.02, t + h * 0.62, l - w * 0.02, t + h * 0.18, l + w * 0.26, t + h * 0.09);
    p.bezierCurveTo(l + w * 0.40, t + h * 0.04, l + w * 0.48, t + h * 0.14, cx, t + h * 0.22);
    p.bezierCurveTo(l + w * 0.52, t + h * 0.14, l + w * 0.60, t + h * 0.04, l + w * 0.74, t + h * 0.09);
    p.bezierCurveTo(l + w * 1.02, t + h * 0.18, l + w * 0.98, t + h * 0.62, cx, t + h * 0.93);
    p.closePath(); return p;
  }
  function drawShape(c, shape, x, y, r, rot, color, glow) {
    c.save();
    c.fillStyle = color; c.strokeStyle = color; c.lineJoin = 'round'; c.lineCap = 'round';
    const lw = Math.max(2, r * 0.13);
    c.lineWidth = lw;
    if (glow) { c.shadowColor = color; c.shadowBlur = r * 1.2; }
    const rotAt = (deg) => { c.translate(x, y); c.rotate(deg * RAD); c.translate(-x, -y); };
    switch (shape) {
      case STAR_LINE: c.stroke(starPath(x, y, r, 0.45, 5, rot * 0.2)); break;
      case STAR: c.fill(starPath(x, y, r, 0.45, 5, rot * 0.2)); break;
      case SPARK4: c.fill(sparkPath(x, y, r, rot * 0.1, 4)); break;
      case SPARK8: c.fill(sparkPath(x, y, r, rot * 0.1, 8)); break;
      case CROSS:
        c.lineWidth = Math.max(1.5, r * 0.07);
        c.beginPath(); c.moveTo(x - r, y); c.lineTo(x + r, y); c.moveTo(x, y - r); c.lineTo(x, y + r); c.stroke();
        c.beginPath(); c.arc(x, y, r * 0.12, 0, Math.PI * 2); c.fill();
        break;
      case DOT: c.beginPath(); c.arc(x, y, r * 0.28, 0, Math.PI * 2); c.fill(); break;
      case HEART_LINE: rotAt(rot * 0.12 - 22); c.stroke(heartPath(x, y, r)); break;
      case HEART: rotAt(rot * 0.12 - 22); c.fill(heartPath(x, y, r)); break;
      case RING: c.beginPath(); c.arc(x, y, r * 0.8, 0, Math.PI * 2); c.stroke(); break;
      case BUBBLE:
        c.lineWidth = Math.max(1.5, r * 0.08); c.beginPath(); c.arc(x, y, r * 0.8, 0, Math.PI * 2); c.stroke();
        c.lineWidth = Math.max(1.5, r * 0.1); c.beginPath(); c.arc(x, y, r * 0.55, 200 * RAD, 260 * RAD); c.stroke();
        break;
      case SQUARE: rotAt(rot); c.fillRect(x - r * 0.35, y - r * 0.35, r * 0.7, r * 0.7); break;
      case STRIP: {
        rotAt(rot);
        const rr = r * 0.1, l = x - r * 0.7, t = y - r * 0.15, w = r * 1.4, h = r * 0.3;
        c.beginPath(); c.moveTo(l + rr, t); c.arcTo(l + w, t, l + w, t + h, rr); c.arcTo(l + w, t + h, l, t + h, rr); c.arcTo(l, t + h, l, t, rr); c.arcTo(l, t, l + w, t, rr); c.fill();
        break;
      }
      case WAVE:
        rotAt(rot); c.lineWidth = Math.max(2, r * 0.2);
        c.beginPath(); c.moveTo(x - r * 0.8, y); c.quadraticCurveTo(x - r * 0.4, y - r * 0.4, x, y); c.quadraticCurveTo(x + r * 0.4, y + r * 0.4, x + r * 0.8, y); c.stroke();
        break;
      case SNOW: {
        c.lineWidth = Math.max(1.5, r * 0.09); c.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (rot + i * 60) * RAD;
          c.moveTo(x, y); c.lineTo(x + r * Math.cos(a), y + r * Math.sin(a));
          const bx = x + r * 0.55 * Math.cos(a), by = y + r * 0.55 * Math.sin(a);
          for (const sg of [-1, 1]) { const b = a + sg * Math.PI / 4; c.moveTo(bx, by); c.lineTo(bx + r * 0.3 * Math.cos(b), by + r * 0.3 * Math.sin(b)); }
        }
        c.stroke();
        break;
      }
    }
    c.restore();
  }
  /** 펜에서 쓰는 모양: 0 하트 · 1 별 · 2 반짝이 · 3 십자 반짝이 */
  const drawPenShape = (c, kind, x, y, r, rot, color) => drawShape(c, [HEART, STAR, SPARK4, CROSS][kind], x, y, r, rot, color, false);

  function pickPos(area, around, w, h, r) {
    if (area === 1) {                              // 가장자리: 가까운 테두리에서 안쪽으로 짧게 (안쪽일수록 드물게)
      const band = Math.min(w, h) * 0.16, d = Math.abs(r.gauss()) * band * 0.55;
      switch (r.int(4)) { case 0: return [r() * w, d]; case 1: return [r() * w, h - d]; case 2: return [d, r() * h]; default: return [w - d, r() * h]; }
    }
    if (area === 2) {                              // 고른 항목 둘레 (항목 상자 바깥 고리)
      const a0 = around || { l: 0.3, t: 0.3, r: 0.7, b: 0.7 };
      const cx = (a0.l + a0.r) / 2 * w, cy = (a0.t + a0.b) / 2 * h, rx = (a0.r - a0.l) * w / 2, ry = (a0.b - a0.t) * h / 2;
      const a = r() * 6.2832, k = 1 + Math.abs(r.gauss()) * 0.25;
      return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k];
    }
    return [r() * w, r() * h];
  }
  /**
   * 캔버스 크기(w×h) 한 장에 뿌린 그림. d = { spec: {set, color, glow, area, amount, size, seed}, stickers: [그림], around }
   */
  function sprinkle(d, w, h) {
    const cv = document.createElement('canvas'); cv.width = Math.max(1, Math.round(w)); cv.height = Math.max(1, Math.round(h));
    const c = cv.getContext('2d'), s = d.spec, r = rng(s.seed);
    const short = Math.min(w, h);
    let n = [22, 40, 70][Math.max(0, Math.min(2, s.amount))];
    if (s.area === 2) n = Math.floor(n * 0.6);
    const u = short * 0.045, placed = [];
    const shapes = s.set === CUSTOM ? [] : SETS[Math.max(0, Math.min(SETS.length - 1, s.set))];
    const total = shapes.reduce((a, x) => a + x[1], 0);
    for (let i = 0; i < n; i++) {
      const k = s.size === 0 ? 0.45 + r() * 0.5 : s.size === 2 ? 1.2 + r() * 1.2 : (() => { const q = r(); return 0.35 + q * q * 1.9; })();
      const size = u * k;
      let x = 0, y = 0;
      for (let t = 0; t < 12; t++) {               // 몇 번 시도해서 너무 겹치지 않는 곳
        [x, y] = pickPos(s.area, d.around, w, h, r);
        if (!placed.some(([px, py, pr]) => Math.hypot(px - x, py - y) < (pr + size) * 0.75)) break;
      }
      placed.push([x, y, size]);
      const col = SP_COLORS[s.color] == null ? MULTI[r.int(MULTI.length)] : SP_COLORS[s.color];
      const rot = r() * 360;
      if (s.set === CUSTOM) {
        if (!d.stickers.length) continue;
        const b = d.stickers[r.int(d.stickers.length)], bw = b.naturalWidth || b.width, bh = b.naturalHeight || b.height;
        const sc = size * 2.2 / Math.max(bw, bh);
        c.save(); c.translate(x, y); c.rotate((rot * 0.15 - 27) * RAD); c.scale(sc, sc); c.drawImage(b, -bw / 2, -bh / 2); c.restore();
      } else {
        let pick = r.int(Math.max(1, total)), shape = shapes[0][0];
        for (const [sh, wg] of shapes) { if (pick < wg) { shape = sh; break; } pick -= wg; }
        drawShape(c, shape, x, y, size, rot, col, s.glow);
      }
    }
    return cv;
  }

  // ================= 펜 14종 (앱 DecoPen과 같은 번호) =================
  const PEN = 0, HIGHLIGHTER = 1, NEON = 2, DASHED = 3, OUTLINE = 4, SHADOW = 5, RAINBOW = 6;
  const STAMP_HEART = 7, STAMP_STAR = 8, STAMP_SPARK = 9, STAMP_DOT = 10, GLITTER = 11, CRAYON = 12, BRUSH = 13;
  const PEN_TYPES = [PEN, HIGHLIGHTER, NEON, DASHED, OUTLINE, SHADOW, RAINBOW, STAMP_HEART, STAMP_STAR, STAMP_SPARK, STAMP_DOT, GLITTER, CRAYON, BRUSH];
  const isLight = (c) => { const [r, g, b] = hex(c); return r * 0.299 + g * 0.587 + b * 0.114 > 215; };
  function hsv(h, s, v) {                          // → #rrggbb
    const f = (n) => { const k = (n + h / 60) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); };
    return '#' + [f(5), f(3), f(1)].map((x) => Math.round(x * 255).toString(16).padStart(2, '0')).join('');
  }
  const HL_ALPHA = 110 / 255;                      // 형광펜 진하기
  /** 점들을 부드러운 곡선으로 (가운데 점끼리 이어 quadTo) */
  function penPath(pts) {
    const p = new Path2D(), n = pts.length / 2;
    if (!n) return p;
    p.moveTo(pts[0], pts[1]);
    if (n === 1) { p.lineTo(pts[0] + 0.01, pts[1]); return p; }
    for (let i = 1; i < n - 1; i++) p.quadraticCurveTo(pts[i * 2], pts[i * 2 + 1], (pts[i * 2] + pts[i * 2 + 2]) / 2, (pts[i * 2 + 1] + pts[i * 2 + 3]) / 2);
    p.lineTo(pts[(n - 1) * 2], pts[(n - 1) * 2 + 1]);
    return p;
  }
  /** 선을 따라 일정 간격으로 점 (x, y) */
  function along(pts, step, f) {
    const n = pts.length / 2;
    if (n === 1) { f(pts[0], pts[1]); return; }
    let carry = 0;
    for (let i = 1; i < n; i++) {
      const x0 = pts[i * 2 - 2], y0 = pts[i * 2 - 1], x1 = pts[i * 2], y1 = pts[i * 2 + 1], L = Math.hypot(x1 - x0, y1 - y0);
      let d = carry;
      while (d <= L) { const t = L ? d / L : 0; f(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t); d += Math.max(1, step); }
      carry = d - L;
    }
  }
  /** 획 하나 (형광펜은 hlOpaque면 불투명 → 투명도는 묶음에서) */
  function drawStroke(c, s, hlOpaque) {
    const w = s.width, path = penPath(s.pts);
    c.save();
    c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = s.color;
    switch (s.type) {
      case HIGHLIGHTER:
        c.lineWidth = w * 1.8; c.lineCap = 'square';
        if (!hlOpaque) c.globalAlpha = HL_ALPHA;
        c.stroke(path);
        break;
      case NEON:
        c.save(); c.lineWidth = w * 1.8; c.shadowColor = s.color; c.shadowBlur = w * 2.8; c.globalAlpha = 0.6; c.stroke(path); c.restore();
        c.lineWidth = w; c.stroke(path);
        c.lineWidth = w * 0.4; c.strokeStyle = mix(s.color, '#ffffff', 0.75); c.stroke(path);
        break;
      case GLITTER: {
        // 선을 따라 작은 반짝이 · 점을 무작위로 (seed 고정)
        const r = rng(s.seed);
        along(s.pts, w * 0.55, (x, y) => {
          const m = 1 + r.int(2);
          for (let j = 0; j < m; j++) {
            const a = r() * Math.PI * 2, rr = w * 1.4 * Math.sqrt(r());
            const px = x + rr * Math.cos(a), py = y + rr * Math.sin(a);
            const col = mix(s.color, '#ffffff', r() * 0.6), size = w * (0.25 + r() * 0.6), t = r.int(10);
            if (t <= 5) drawPenShape(c, 2, px, py, size, r() * 90, col);
            else if (t <= 7) drawPenShape(c, 3, px, py, size, 0, col);
            else { c.fillStyle = col; c.beginPath(); c.arc(px, py, size * 0.35, 0, Math.PI * 2); c.fill(); }
          }
        });
        break;
      }
      case DASHED: c.lineWidth = Math.max(0.5, w); c.setLineDash([w * 1.6, w * 2.4]); c.stroke(path); break;
      case OUTLINE: {                              // 이중선: 색 선 + 가운데 흰 선 (밝은 색이면 진한 테두리)
        const light = isLight(s.color);
        c.lineWidth = w * 1.7; c.strokeStyle = light ? '#333333' : s.color; c.stroke(path);
        c.lineWidth = w * 0.7; c.strokeStyle = light ? s.color : '#ffffff'; c.stroke(path);
        break;
      }
      case SHADOW:
        c.save(); c.translate(w * 0.5, w * 0.5); c.lineWidth = Math.max(0.5, w); c.strokeStyle = 'rgba(0,0,0,0.31)'; c.stroke(path); c.restore();
        c.lineWidth = Math.max(0.5, w); c.stroke(path);
        break;
      case RAINBOW: {                              // 그은 길이에 따라 색상이 돌아감 (굵기 60배에 한 바퀴)
        const seg = Math.max(2, w * 0.8), q = [];
        along(s.pts, seg, (x, y) => q.push(x, y));
        const last = s.pts.length - 2;
        q.push(s.pts[last], s.pts[last + 1]);
        if (q.length <= 4 && Math.hypot(q[2] - q[0], q[3] - q[1]) < 1) { c.fillStyle = hsv(0, 0.75, 1); c.beginPath(); c.arc(q[0], q[1], w / 2, 0, Math.PI * 2); c.fill(); break; }
        c.lineWidth = Math.max(0.5, w);
        for (let i = 2, d = 0; i < q.length; i += 2) {
          const L = Math.hypot(q[i] - q[i - 2], q[i + 1] - q[i - 1]);
          c.strokeStyle = hsv((d / (w * 60) * 360) % 360, 0.75, 1);
          c.beginPath(); c.moveTo(q[i - 2], q[i - 1]); c.lineTo(q[i], q[i + 1]); c.stroke();
          d += L;
        }
        break;
      }
      case STAMP_HEART: case STAMP_STAR: case STAMP_SPARK: case STAMP_DOT: {
        const r = w * 1.1;
        along(s.pts, w * 2.6, (x, y) => {
          if (s.type === STAMP_HEART) drawPenShape(c, 0, x, y, r, 183.3, s.color);   // 183.3 → 똑바로 선 하트
          else if (s.type === STAMP_STAR) drawPenShape(c, 1, x, y, r, 0, s.color);
          else if (s.type === STAMP_SPARK) drawPenShape(c, 2, x, y, r * 1.1, 0, s.color);
          else { c.fillStyle = s.color; c.beginPath(); c.arc(x, y, r * 0.7, 0, Math.PI * 2); c.fill(); }
        });
        break;
      }
      case CRAYON: {                               // 가는 선 4번을 조금씩 어긋나게 + 거칠게 + 잔 틈
        const r = rng(s.seed);
        for (let i = 0; i < 4; i++) {
          c.save();
          c.translate((r() - 0.5) * w * 0.35, (r() - 0.5) * w * 0.35);
          c.globalAlpha = 150 / 255; c.lineCap = 'butt'; c.lineWidth = w * 0.6;
          c.setLineDash([w * (0.8 + r() * 0.6), w * 0.18]); c.lineDashOffset = r() * w;
          const q = [], j = w * 0.2 + i * 0.02;
          along(s.pts, Math.max(2, w * 0.6), (x, y) => q.push(x + (r() - 0.5) * 2 * j, y + (r() - 0.5) * 2 * j));
          const n = s.pts.length; q.push(s.pts[n - 2], s.pts[n - 1]);
          c.beginPath(); c.moveTo(q[0], q[1]); for (let k = 2; k < q.length; k += 2) c.lineTo(q[k], q[k + 1]); c.stroke();
          c.restore();
        }
        break;
      }
      case BRUSH: {                                // 붓펜: 점마다 굵기를 달리해 조각조각 (빠르면 가늘게)
        const q = s.pts, n = q.length / 2, wAt = (i) => w * ((s.ws && s.ws[i]) || 1);
        if (n === 1) { c.fillStyle = s.color; c.beginPath(); c.arc(q[0], q[1], wAt(0) / 2, 0, Math.PI * 2); c.fill(); break; }
        const mx = (i) => (q[i * 2] + q[i * 2 + 2]) / 2, my = (i) => (q[i * 2 + 1] + q[i * 2 + 3]) / 2;
        c.lineWidth = wAt(0); c.beginPath(); c.moveTo(q[0], q[1]); c.lineTo(mx(0), my(0)); c.stroke();
        for (let i = 1; i < n - 1; i++) { c.lineWidth = wAt(i); c.beginPath(); c.moveTo(mx(i - 1), my(i - 1)); c.quadraticCurveTo(q[i * 2], q[i * 2 + 1], mx(i), my(i)); c.stroke(); }
        c.lineWidth = wAt(n - 1); c.beginPath(); c.moveTo(mx(n - 2), my(n - 2)); c.lineTo(q[(n - 1) * 2], q[(n - 1) * 2 + 1]); c.stroke();
        break;
      }
      default: c.lineWidth = Math.max(0.5, w); c.stroke(path);
    }
    c.restore();
  }
  /** 펜 레이어 그림 (w×h). 같은 색 형광펜이 이어지면 한 묶음 → 겹쳐도 진해지지 않음 */
  function penRender(strokes, w, h) {
    const cv = document.createElement('canvas'); cv.width = Math.round(w); cv.height = Math.round(h);
    const c = cv.getContext('2d');
    for (let i = 0; i < strokes.length;) {
      const s = strokes[i];
      if (s.type === HIGHLIGHTER) {
        let j = i;
        while (j < strokes.length && strokes[j].type === HIGHLIGHTER && strokes[j].color === s.color) j++;
        const L = document.createElement('canvas'); L.width = cv.width; L.height = cv.height;
        const g = L.getContext('2d');
        for (let k = i; k < j; k++) drawStroke(g, strokes[k], true);
        c.globalAlpha = HL_ALPHA; c.drawImage(L, 0, 0); c.globalAlpha = 1;
        i = j;
      } else { drawStroke(c, s, false); i++; }
    }
    return cv;
  }
  /** 종류 고르기 미리보기: 물결 모양 한 획 */
  function penPreview(type, color, w, h) {
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    const n = 24, pts = [], ws = [];
    for (let i = 0; i < n; i++) { const t = i / (n - 1); pts.push(w * (0.12 + 0.76 * t), h * (0.5 + 0.22 * Math.sin(t * Math.PI * 2))); ws.push(0.4 + 1.1 * Math.sin(t * Math.PI)); }
    drawStroke(cv.getContext('2d'), { type, color, width: h * 0.09, pts, ws, seed: 7 }, false);
    return cv;
  }

  window.DecoFX = {
    FILTER_COUNT, filterCanvas, filterImage,
    SET_ICONS, CUSTOM, SP_COLORS, sprinkle,
    PEN_TYPES, PEN, HIGHLIGHTER, NEON, GLITTER, BRUSH, drawStroke, penRender, penPreview,
  };
})();
