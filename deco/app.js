/*
 * 아바티콘 무료 사꾸 편집기 — 1단계 뼈대 (2026-12-15)
 *  - 캔버스 9:16 · 4:5 · 1:1, 단색 배경, 내 사진 넣기(기기 안에서만, 서버로 안 올림)
 *  - 끌기 · 두 손가락 확대/회전 · ⟳ 손잡이(한 손가락 회전+크기) · 0/90/180/270° 근처 맞춤
 *  - 고른 상자 안을 누르면 선택 유지, ✓로 선택 풀기 (앱 v18과 같음)
 *  - 삭제 · 복제 · 좌우 반전 · 레이어 순서, 되돌리기 30단계
 *  - 저장: 가로 1080px JPG (내려받기 / iPhone은 공유 시트)
 *  외부 라이브러리 없음 (캔버스 직접 그림)
 */
(() => {
  'use strict';

  // ---------- 문구 (ko · en · ja) ----------
  const STR = {
    ko: {
      photo: '사진', ratio: '비율', bg: '배경', save: '저장', undo: '되돌리기', redo: '다시',
      del: '삭제', dup: '복제', flip: '반전', front: '맨 앞', forward: '앞으로', backward: '뒤로', back: '맨 뒤',
      ratioTitle: '캔버스 비율', bgTitle: '배경 색', emptyHint: '위쪽 📷 사진으로 꾸미기를 시작하세요',
      saved: '저장했어요', saveFail: '저장하지 못했어요. 다시 시도해 주세요.', loadFail: '사진을 불러오지 못했어요',
      leave: '꾸민 내용이 사라져요. 나갈까요?', ratio916: '9:16 스토리', ratio45: '4:5 게시물', ratio11: '1:1 정사각형',
    },
    en: {
      photo: 'Photo', ratio: 'Ratio', bg: 'Background', save: 'Save', undo: 'Undo', redo: 'Redo',
      del: 'Delete', dup: 'Duplicate', flip: 'Flip', front: 'Front', forward: 'Forward', backward: 'Backward', back: 'Back',
      ratioTitle: 'Canvas ratio', bgTitle: 'Background color', emptyHint: 'Tap 📷 Photo at the top to start decorating',
      saved: 'Saved', saveFail: "Couldn't save. Please try again.", loadFail: "Couldn't load the photo",
      leave: 'Your design will be lost. Leave?', ratio916: '9:16 Story', ratio45: '4:5 Post', ratio11: '1:1 Square',
    },
    ja: {
      photo: '写真', ratio: '比率', bg: '背景', save: '保存', undo: '元に戻す', redo: 'やり直し',
      del: '削除', dup: '複製', flip: '反転', front: '最前面', forward: '前へ', backward: '後ろへ', back: '最背面',
      ratioTitle: 'キャンバスの比率', bgTitle: '背景色', emptyHint: '上の 📷 写真 からデコを始めましょう',
      saved: '保存しました', saveFail: '保存できませんでした。もう一度お試しください。', loadFail: '写真を読み込めませんでした',
      leave: 'デコした内容が消えます。移動しますか？', ratio916: '9:16 ストーリー', ratio45: '4:5 投稿', ratio11: '1:1 正方形',
    },
  };
  const LANG = (document.documentElement.lang || 'en').slice(0, 2);
  const T = STR[LANG] || STR.en;

  // ---------- 상태 ----------
  const W = 1080;                                   // 저장 가로 크기 = 설계 단위
  const RATIOS = { '916': 1920, '45': 1350, '11': 1080 };
  const BG_COLORS = ['#ffffff', '#000000', '#ffe3f1', '#fff3c4', '#dff5e3', '#dceeff', '#eee3ff', '#ffd8cc'];
  const SNAP = 4 * Math.PI / 180;                   // 0/90/180/270° 근처 ±4°
  const MAX_HISTORY = 30;

  const st = { ratio: '916', bg: '#ffffff', items: [], sel: null };
  let H = RATIOS[st.ratio];
  let undoStack = [], redoStack = [];

  // ---------- 화면 요소 ----------
  const $ = (id) => document.getElementById(id);
  const cv = $('cv'), ctx = cv.getContext('2d'), stage = $('stage');
  let view = { scale: 1, dpr: 1 };                  // 설계 단위 → 화면 픽셀

  // 문구 채우기 (data-t="키")
  document.querySelectorAll('[data-t]').forEach((el) => { el.textContent = T[el.dataset.t] || el.textContent; });
  document.querySelectorAll('[data-tt]').forEach((el) => { el.title = T[el.dataset.tt] || ''; el.setAttribute('aria-label', el.title); });

  // ---------- 그리기 ----------
  function fit() {
    const r = stage.getBoundingClientRect();
    const pad = 16;
    const s = Math.min((r.width - pad * 2) / W, (r.height - pad * 2) / H);
    view.scale = s;
    view.dpr = Math.min(window.devicePixelRatio || 1, 3);
    cv.style.width = Math.round(W * s) + 'px';
    cv.style.height = Math.round(H * s) + 'px';
    cv.width = Math.round(W * s * view.dpr);
    cv.height = Math.round(H * s * view.dpr);
    draw();
  }

  function drawItem(c, it) {
    c.save();
    c.translate(it.x, it.y);
    c.rotate(it.r);
    c.scale(it.s * (it.flip ? -1 : 1), it.s);
    c.drawImage(it.img, -it.w / 2, -it.h / 2, it.w, it.h);
    c.restore();
  }

  function paint(c) {                               // 화면 · 저장 공통 (설계 단위)
    c.fillStyle = st.bg;
    c.fillRect(0, 0, W, H);
    for (const it of st.items) drawItem(c, it);
  }

  function corners(it) {
    const cos = Math.cos(it.r), sin = Math.sin(it.r);
    const hw = it.w * it.s / 2, hh = it.h * it.s / 2;
    return [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]].map(([x, y]) => [it.x + x * cos - y * sin, it.y + x * sin + y * cos]);
  }

  // ⟳ 손잡이 자리: 오른쪽 아래 꼭짓점. 캔버스 밖으로 나가면 안쪽으로 당겨서 항상 잡을 수 있게
  function handlePos(it) {
    const [x, y] = corners(it)[2], m = 24 / view.scale;
    return [Math.min(W - m, Math.max(m, x)), Math.min(H - m, Math.max(m, y))];
  }

  function draw() {
    const k = view.scale * view.dpr;
    ctx.setTransform(k, 0, 0, k, 0, 0);
    paint(ctx);
    const it = st.sel;
    if (it) {
      const p = corners(it), lw = 2 / view.scale;
      ctx.save();
      ctx.lineWidth = lw;
      ctx.strokeStyle = '#ff4fa3';
      ctx.setLineDash([8 / view.scale, 6 / view.scale]);
      ctx.beginPath();
      p.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.closePath();
      ctx.stroke();
      ctx.setLineDash([]);
      // ⟳ 손잡이 (오른쪽 아래)
      const [hx, hy] = handlePos(it), hr = 16 / view.scale;
      ctx.fillStyle = '#ff4fa3';
      ctx.beginPath(); ctx.arc(hx, hy, hr, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = `bold ${20 / view.scale}px sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('⟳', hx, hy + 1 / view.scale);
      ctx.restore();
    }
    $('emptyHint').style.display = st.items.length ? 'none' : 'flex';
    $('itembar').classList.toggle('hidden', !st.sel);
    $('btnUndo').disabled = !undoStack.length;
    $('btnRedo').disabled = !redoStack.length;
  }

  // ---------- 되돌리기 ----------
  const snap = () => ({ ratio: st.ratio, bg: st.bg, items: st.items.map((it) => ({ ...it })), selIdx: st.items.indexOf(st.sel) });
  function restore(s) {
    st.ratio = s.ratio; st.bg = s.bg; H = RATIOS[st.ratio];
    st.items = s.items.map((it) => ({ ...it }));
    st.sel = s.selIdx >= 0 ? st.items[s.selIdx] : null;
    fit();
  }
  function commit(before) {                         // 동작 한 번 = 한 단계
    undoStack.push(before);
    if (undoStack.length > MAX_HISTORY) undoStack.shift();
    redoStack = [];
    draw();
  }
  $('btnUndo').onclick = () => { if (!undoStack.length) return; redoStack.push(snap()); restore(undoStack.pop()); };
  $('btnRedo').onclick = () => { if (!redoStack.length) return; undoStack.push(snap()); restore(redoStack.pop()); };

  // ---------- 사진 넣기 ----------
  const fileIn = $('fileIn');
  $('btnPhoto').onclick = () => fileIn.click();
  fileIn.onchange = async () => {
    const files = [...fileIn.files];
    fileIn.value = '';
    for (const f of files) {
      try { addImage(await loadImage(f)); } catch (e) { toast(T.loadFail); }
    }
  };
  function loadImage(file) {                        // 긴 변 2048px로 줄여서 메모리 아낌
    return new Promise((ok, fail) => {
      const url = URL.createObjectURL(file), im = new Image();
      im.onload = () => {
        URL.revokeObjectURL(url);
        const k = Math.min(1, 2048 / Math.max(im.naturalWidth, im.naturalHeight));
        if (k >= 1) return ok(im);
        const c = document.createElement('canvas');
        c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        ok(c);
      };
      im.onerror = () => { URL.revokeObjectURL(url); fail(); };
      im.src = url;
    });
  }
  function addImage(img) {
    const before = snap();
    const w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
    const s = Math.min(W * 0.8 / w, H * 0.6 / h);
    const it = { img, w, h, x: W / 2, y: H / 2, s, r: 0, flip: false };
    st.items.push(it);
    st.sel = it;
    commit(before);
  }

  // ---------- 터치 · 마우스 ----------
  const pts = new Map();                            // pointerId → {x, y} (설계 단위)
  let g = null;                                     // 진행 중인 동작

  function toDesign(e) {
    const r = cv.getBoundingClientRect();
    return { x: (e.clientX - r.left) / view.scale, y: (e.clientY - r.top) / view.scale };
  }
  function inside(it, p) {                          // 회전·반전을 풀어서 상자 안인지
    const dx = p.x - it.x, dy = p.y - it.y, cos = Math.cos(-it.r), sin = Math.sin(-it.r);
    const lx = dx * cos - dy * sin, ly = dx * sin + dy * cos;
    return Math.abs(lx) <= it.w * it.s / 2 && Math.abs(ly) <= it.h * it.s / 2;
  }
  function onHandle(it, p) {
    const [hx, hy] = handlePos(it);
    return Math.hypot(p.x - hx, p.y - hy) <= 28 / view.scale;
  }
  function snapAngle(r) {
    const q = Math.PI / 2, n = Math.round(r / q);
    return Math.abs(r - n * q) < SNAP ? n * q : r;
  }
  const minScale = (it) => 24 / Math.max(it.w, it.h);   // 너무 작아져서 못 잡는 일 방지

  cv.addEventListener('pointerdown', (e) => {
    cv.setPointerCapture(e.pointerId);
    const p = toDesign(e);
    pts.set(e.pointerId, p);
    if (pts.size === 1) {
      const sel = st.sel;
      if (sel && onHandle(sel, p)) {
        g = { mode: 'handle', it: sel, before: snap(), a0: Math.atan2(p.y - sel.y, p.x - sel.x), d0: Math.hypot(p.x - sel.x, p.y - sel.y), r0: sel.r, s0: sel.s };
      } else if (sel && inside(sel, p)) {
        g = { mode: 'drag', it: sel, before: snap(), px: p.x, py: p.y, x0: sel.x, y0: sel.y };   // 선택 유지
      } else {
        const hit = [...st.items].reverse().find((it) => inside(it, p));
        st.sel = hit || null;
        g = hit ? { mode: 'drag', it: hit, before: snap(), px: p.x, py: p.y, x0: hit.x, y0: hit.y } : null;
        draw();
      }
    } else if (pts.size === 2 && st.sel) {
      const [a, b] = [...pts.values()], it = st.sel;
      g = { mode: 'pinch', it, before: g ? g.before : snap(), d0: Math.hypot(b.x - a.x, b.y - a.y), a0: Math.atan2(b.y - a.y, b.x - a.x),
            m0: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, s0: it.s, r0: it.r, x0: it.x, y0: it.y };
    }
    g && (g.moved = false);
  });

  cv.addEventListener('pointermove', (e) => {
    if (!pts.has(e.pointerId)) return;
    const p = toDesign(e);
    pts.set(e.pointerId, p);
    if (!g) return;
    const it = g.it;
    if (g.mode === 'drag' && pts.size === 1) {
      it.x = g.x0 + p.x - g.px; it.y = g.y0 + p.y - g.py;
    } else if (g.mode === 'handle') {
      const a = Math.atan2(p.y - it.y, p.x - it.x), d = Math.hypot(p.x - it.x, p.y - it.y);
      it.r = snapAngle(g.r0 + a - g.a0);
      it.s = Math.max(minScale(it), g.s0 * d / Math.max(1, g.d0));
    } else if (g.mode === 'pinch' && pts.size >= 2) {
      const [a, b] = [...pts.values()];
      const d = Math.hypot(b.x - a.x, b.y - a.y), ang = Math.atan2(b.y - a.y, b.x - a.x);
      const m = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      it.s = Math.max(minScale(it), g.s0 * d / Math.max(1, g.d0));
      it.r = snapAngle(g.r0 + ang - g.a0);
      it.x = g.x0 + m.x - g.m0.x; it.y = g.y0 + m.y - g.m0.y;
    } else return;
    g.moved = true;
    draw();
  });

  function end(e) {
    if (!pts.has(e.pointerId)) return;
    pts.delete(e.pointerId);
    if (!g) return;
    if (pts.size === 0) {
      if (g.moved) commit(g.before);
      g = null;
    } else if (g.mode === 'pinch' && pts.size === 1) {
      // 손가락 하나 남음 → 그 손가락으로 계속 끌기 (되돌리기는 손을 다 뗄 때 한 번)
      const p = [...pts.values()][0], it = g.it;
      g = { mode: 'drag', it, before: g.before, moved: g.moved, px: p.x, py: p.y, x0: it.x, y0: it.y };
    }
  }
  cv.addEventListener('pointerup', end);
  cv.addEventListener('pointercancel', end);

  // 마우스 휠 = 확대/축소 (PC)
  cv.addEventListener('wheel', (e) => {
    const it = st.sel;
    if (!it) return;
    e.preventDefault();
    const before = snap();
    it.s = Math.max(minScale(it), it.s * (e.deltaY < 0 ? 1.06 : 1 / 1.06));
    clearTimeout(cv._wheelT);
    if (!cv._wheelBefore) cv._wheelBefore = before;
    cv._wheelT = setTimeout(() => { commit(cv._wheelBefore); cv._wheelBefore = null; }, 400);
    draw();
  }, { passive: false });

  // ---------- 아래 도구줄 ----------
  function act(fn) { return () => { if (!st.sel) return; const before = snap(); fn(st.sel); commit(before); }; }
  $('btnDone').onclick = () => { st.sel = null; draw(); };
  $('btnDel').onclick = act((it) => { st.items.splice(st.items.indexOf(it), 1); st.sel = null; });
  $('btnDup').onclick = act((it) => { const c = { ...it, x: it.x + 40, y: it.y + 40 }; st.items.splice(st.items.indexOf(it) + 1, 0, c); st.sel = c; });
  $('btnFlip').onclick = act((it) => { it.flip = !it.flip; });
  const move = (to) => act((it) => {
    const a = st.items, i = a.indexOf(it), j = to(i, a.length);
    a.splice(i, 1); a.splice(j, 0, it);
  });
  $('btnFront').onclick = move((i, n) => n - 1);
  $('btnForward').onclick = move((i, n) => Math.min(n - 1, i + 1));
  $('btnBackward').onclick = move((i) => Math.max(0, i - 1));
  $('btnBack').onclick = move(() => 0);

  // ---------- 비율 · 배경 ----------
  const sheetBack = $('sheetBack'), sheet = $('sheet');
  function openSheet(title, build) {
    sheet.innerHTML = '';
    const h = document.createElement('h3'); h.textContent = title; sheet.appendChild(h);
    const row = document.createElement('div'); row.className = 'chips'; sheet.appendChild(row);
    build(row);
    sheetBack.classList.add('open');
  }
  const closeSheet = () => sheetBack.classList.remove('open');
  sheetBack.onclick = (e) => { if (e.target === sheetBack) closeSheet(); };

  $('btnRatio').onclick = () => openSheet(T.ratioTitle, (row) => {
    [['916', T.ratio916], ['45', T.ratio45], ['11', T.ratio11]].forEach(([k, label]) => {
      const b = document.createElement('button');
      b.className = 'chip' + (st.ratio === k ? ' on' : ''); b.textContent = label;
      b.onclick = () => {
        closeSheet();
        if (st.ratio === k) return;
        const before = snap(), oldH = H;
        st.ratio = k; H = RATIOS[k];
        st.items.forEach((it) => { it.y = it.y * H / oldH; });   // 세로 위치 비율 유지
        fit(); commit(before);
      };
      row.appendChild(b);
    });
  });
  $('btnBg').onclick = () => openSheet(T.bgTitle, (row) => {
    BG_COLORS.forEach((c) => {
      const b = document.createElement('button');
      b.className = 'swatch' + (st.bg === c ? ' on' : ''); b.style.background = c; b.setAttribute('aria-label', c);
      b.onclick = () => { closeSheet(); if (st.bg === c) return; const before = snap(); st.bg = c; commit(before); };
      row.appendChild(b);
    });
  });

  // ---------- 저장 ----------
  const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  $('btnSave').onclick = () => {
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    paint(c.getContext('2d'));                      // 선택 표시 없이
    c.toBlob(async (blob) => {
      if (!blob) return toast(T.saveFail);
      const name = `avaticon-deco-${Date.now()}.jpg`;
      const file = new File([blob], name, { type: 'image/jpeg' });
      try {
        // iPhone은 내려받기보다 공유 시트의 "이미지 저장"이 사진 앱으로 바로 감
        if (isIOS && navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file] });
        } else {
          const a = document.createElement('a');
          a.href = URL.createObjectURL(blob); a.download = name;
          document.body.appendChild(a); a.click(); a.remove();
          setTimeout(() => URL.revokeObjectURL(a.href), 4000);
        }
        toast(T.saved);
      } catch (e) {
        if (e && e.name === 'AbortError') return;   // 공유 창을 닫음
        toast(T.saveFail);
      }
    }, 'image/jpeg', 0.92);
  };

  // ---------- 기타 ----------
  let toastT;
  function toast(msg) {
    const t = $('toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2200);
  }
  window.addEventListener('beforeunload', (e) => { if (st.items.length) { e.preventDefault(); e.returnValue = T.leave; } });
  window.addEventListener('resize', fit);
  window.visualViewport && window.visualViewport.addEventListener('resize', fit);
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); (e.shiftKey ? $('btnRedo') : $('btnUndo')).click(); }
    else if ((e.key === 'Delete' || e.key === 'Backspace') && st.sel && document.activeElement === document.body) $('btnDel').click();
    else if (e.key === 'Escape') { st.sel = null; draw(); closeSheet(); }
  });

  fit();
})();
