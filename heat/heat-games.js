/* 열 단원 기록 게임 (수업 화면 안 게임 장면) · 힘 단원 games.js 와 같은 틀
   - 장면 안 <div class="gm" data-game="temp|..."> 에 게임을 그림
   - 학생 혼자 해 보기(solo)에서는 한 판이 끝날 때마다 기록을 학생 앱으로 보냄 → TV 순위표 · 수업 기록
   - 주소의 tries=N 이면 N판까지만 (선생님이 보낼 때 고른 기회 수)
   만든 사람: 주례중학교 박재국 · 무단 복제·배포 금지 */
(function () {
var root = document.querySelector('.gm[data-game]'); if (!root) return;
var css = document.createElement('style');
css.textContent = ".gm{display:flex;gap:24px;color:#fff;align-items:flex-start}.gm *{box-sizing:border-box}" +
  ".gm .gst{position:relative;width:1100px;height:619px;background:#000;border-radius:18px;overflow:hidden;flex:none;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;box-shadow:0 0 0 2px #2c2c2e}" +
  ".gm canvas{position:absolute;inset:0;width:100%;height:100%}.gm .ghud{position:absolute;left:16px;top:12px;right:16px;display:flex;justify-content:space-between;font-size:22px;pointer-events:none}.gm .ghud b{font-size:26px}" +
  ".gm .gside{flex:1;min-width:0;display:flex;flex-direction:column;gap:14px;font-size:22px;max-height:760px;overflow:auto;padding-right:4px}" +
  ".gm .ghow{line-height:1.5;color:#d6d6db}.gm .gnote{font-size:20px;font-weight:700;color:#FFD60A;line-height:1.45}" +
  ".gm .gctl{display:flex;flex-wrap:wrap;gap:10px;align-items:center}.gm .gb{min-height:60px;padding:10px 22px;border-radius:16px;border:0;background:#0A84FF;color:#fff;font-size:24px;font-weight:700;line-height:1.2;font-family:inherit;cursor:pointer}" +
  ".gm .gb.gh{background:transparent;border:2px solid #0A84FF;color:#64aaff;min-width:60px}.gm .gb:disabled{opacity:.4;cursor:default}" +
  ".gm input[type=range]{flex:1;min-width:150px;height:50px;accent-color:#0A84FF}.gm .val{font-weight:800;font-size:28px;font-variant-numeric:tabular-nums}" +
  ".gm .gmsg{min-height:30px;font-weight:700;line-height:1.45}.gm .gmsg.ok{color:#30d158}.gm .gmsg.no{color:#ff6b6b}" +
  ".gm .gres{background:#1c1c1f;border-radius:16px;padding:16px 18px;line-height:1.45}.gm .gres:empty{display:none}.gm .gres textarea{width:100%;min-height:90px;font-size:22px;line-height:1.4;font-family:inherit;border-radius:12px;background:#000;color:#fff;border:1px solid #3a3a3c;padding:10px;margin-top:8px}" +
  ".gm .chipb{background:#FFD60A;color:#000;border-radius:12px;padding:8px 14px;font-weight:800;font-size:24px}.gm .qtx{font-size:26px;font-weight:600;line-height:1.45;margin:0 0 12px}" +
  ".gm .opts{display:grid;grid-template-columns:1fr 1fr;gap:12px}.gm .opts .gb{background:#2c2c2e;border:2px solid #48484a}.gm .new{background:#FFD60A;color:#000;border-radius:8px;padding:0 8px;margin-left:8px;font-weight:800}" +
  ".gm .grow{display:flex;gap:10px;align-items:center;width:100%}.gm .mute{color:#a1a1a8}.gm .small{font-size:19px}";
document.head.appendChild(css);
root.innerHTML = '<div class="gst"><canvas></canvas><div class="ghud"><span class="hl"></span><span class="hr"></span></div></div>' +
  '<div class="gside"><div class="ghow"></div><div class="gctl"></div><div class="gmsg"></div><div class="gres"></div><div class="gnote"></div></div>';
var $ = function (s) { return root.querySelector(s); };
var stage = $('.gst'), cv = $('canvas'), cx = cv.getContext('2d'), CTL = $('.gctl');
var W = stage.clientWidth || 1100, H = stage.clientHeight || 619, RW = 0;
var UQ = new URLSearchParams(location.search), SOLO = UQ.get('s') === '1' && UQ.get('solo') === '1', LIM = SOLO && UQ.has('tries'), T = +UQ.get('tries') || 0, used = 0;
// 무대는 1920×1080 장면 안에서 축소되어 보이므로, 그리기는 장면 좌표(1100×619)로 하고 화면 크기에 맞춰 선명하게
function fit() { var r = cv.getBoundingClientRect(); if (!r.width) return; RW = r.width; W = stage.clientWidth; H = stage.clientHeight; var k = r.width / W * (devicePixelRatio || 1); cv.width = Math.round(W * k); cv.height = Math.round(H * k); cx.setTransform(k, 0, 0, k, 0, 0); }
function ensureFit() { var r = cv.getBoundingClientRect(); if (r.width && Math.abs(r.width - RW) > .5) fit(); }
addEventListener('resize', function () { RW = 0; if (G && G.ready) G.draw(); });
const g = 9.8, esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const hud = (l, r) => { $('.hl').innerHTML = l; $('.hr').innerHTML = r || ''; };
const msg = (t, k) => { const m = $('.gmsg'); m.textContent = t; m.className = 'gmsg ' + (k || ''); };
function arrow(x1, y1, x2, y2, col, w, label) {
  const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return;
  cx.strokeStyle = cx.fillStyle = col; cx.lineWidth = w || 4; cx.beginPath(); cx.moveTo(x1, y1); cx.lineTo(x2 - Math.cos(a) * 10, y2 - Math.sin(a) * 10); cx.stroke();
  cx.beginPath(); cx.moveTo(x2, y2); cx.lineTo(x2 - Math.cos(a - .45) * 16, y2 - Math.sin(a - .45) * 16); cx.lineTo(x2 - Math.cos(a + .45) * 16, y2 - Math.sin(a + .45) * 16); cx.fill();
  if (label) { cx.font = '600 15px system-ui'; cx.textAlign = 'center'; const nx = -Math.sin(a), ny = Math.cos(a); cx.fillText(label, (x1 + x2) / 2 + nx * 18, (y1 + y2) / 2 + ny * 18 + 5); }
}
const text = (t, x, y, col, size, al) => { cx.fillStyle = col || '#fff'; cx.font = (size ? '600 ' + size : '600 15') + 'px system-ui'; cx.textAlign = al || 'left'; cx.fillText(t, x, y); };
let raf = 0; const loop = (f) => { cancelAnimationFrame(raf); let t0 = performance.now(); const step = (t) => { const dt = Math.min(.05, (t - t0) / 1000); t0 = t; if (f(dt) !== false) raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step); };
const pt = (e) => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; };
const post = (o) => { try { parent.postMessage(o, '*'); } catch (e) {} };

/* 한 판이 끝났을 때: 기록 보내기 · 돌아보기 · 다시 하기 */
function finish(v, line) {
  const R = $('.gres'), low = G.better === 'low';
  if (SOLO) { used++; post({ type: 'game', game: G.id, v: v, low: low, txt: G.fmt(v) }); }
  const left = LIM ? T - used : null, more = !LIM || left > 0;
  R.innerHTML = '<b style="font-size:26px">내 기록 ' + esc(G.fmt(v)) + '</b><div class="mute small">' + esc(line) + '</div>' +
    (SOLO ? '<div style="margin-top:12px">다음에 한다면 무엇을 바꿔 볼까? 왜?</div><textarea maxlength="200" placeholder="예) 얼음에서는 너무 멀리 가서 미는 속력을 줄여 볼래요. 마찰력이 작으니까요."></textarea><div class="gctl" style="margin-top:8px"><button class="gb" data-r="send">돌아보기 보내기</button></div>' : '') +
    '<div class="gctl" style="margin-top:10px"><button class="gb gh" data-r="again"' + (more ? '' : ' disabled') + '>' + (more ? '다시 하기' + (LIM ? ' (남은 기회 ' + left + '번)' : '') : '기회를 다 썼어요') + '</button></div>';
  const sb = R.querySelector('[data-r=send]');
  if (sb) sb.onclick = () => { const t = R.querySelector('textarea').value.trim(); if (!t) { R.querySelector('textarea').focus(); return; } post({ type: 'gamerefl', game: G.id, refl: t.slice(0, 200) }); sb.disabled = true; sb.textContent = '보냈어요'; };
  R.querySelector('[data-r=again]').onclick = () => start();
}
/* ---------- 열 1차시 온도 탐정 ----------
   상자 세 개에 같은 기체(질소)가 들어 있고 온도만 다르다. 입자 속력은 실제 비율(√T) 그대로.
   온도가 높은 상자부터 차례로 누른다. 5단계 · 틀리면 +5초 · 기록 = 걸린 시간 (짧을수록 위) */
const KB = 1.380649e-23, MN2 = 28.014 * 1.66054e-27;
const vMean = (Tc) => Math.sqrt(8 * KB * (Tc + 273.15) / (Math.PI * MN2));
const randn = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.2832 * Math.random());
const H1 = { gate: true, id: 'temp', n: 1, title: '온도 탐정', link: '1차시 온도와 입자 운동',
  how: '세 상자에 같은 기체가 들어 있고 온도만 달라요. 입자의 움직임을 보고 온도가 가장 높은 상자부터 차례로 눌러요. 「자취 보기」를 켜면 노란 입자가 지나간 길이 보여요. 같은 시간에 더 먼 길을 가면 더 빠른 거예요.',
  note: '기록 기준: 5단계를 모두 맞히는 데 걸린 시간이에요. 틀리면 5초가 더해져요. 입자의 빠르기는 실제 비율 그대로예요.',
  better: 'low', fmt: (v) => v.toFixed(1) + '초',
  rounds: [[-170, 30, 400], [-100, 50, 300], [-50, 60, 220], [-20, 70, 200], [0, 80, 180]],
  ui() { return '<button class="gb gh" data-r="trail">자취 보기</button><button class="gb gh" data-r="undo">다시 고르기</button>'; },
  bind() {
    CTL.querySelector('[data-r=trail]').onclick = (e) => { this.trail = !this.trail; e.target.style.background = this.trail ? '#0A84FF' : ''; e.target.style.color = this.trail ? '#fff' : ''; this.B.forEach((b) => (b.tr = [])); };
    CTL.querySelector('[data-r=undo]').onclick = () => { if (!this.lock) { this.pick = []; this.draw(); } };
  },
  init() { this.r = 0; this.t = 0; this.pen = 0; this.trail = this.trail || false; this.lock = false; this.newRound(); this.timer(); },
  geo(i) { const w = (W - 80) / 3; return { x: 20 + i * (w + 20), y: 70, w: w, h: H - 160 }; },
  newRound() {
    const T = this.rounds[this.r].slice(); for (let i = 2; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [T[i], T[j]] = [T[j], T[i]]; }
    this.pick = []; this.reveal = false; this.lock = false;
    this.B = T.map((Tc, i) => { const g = this.geo(i), n = 22, r = 8, p = [], s = 95 * vMean(Tc) / vMean(20) / Math.sqrt(Math.PI / 2);
      for (let k = 0; k < n; k++) p.push({ x: r + (k % 5 + .5) * (g.w - 2 * r) / 5, y: r + (Math.floor(k / 5) + .5) * (g.h - 2 * r) / 5, vx: randn() * s, vy: randn() * s });
      return { T: Tc, g: g, p: p, r: r, tr: [] }; });
  },
  timer() { let last = performance.now(); loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.04, (now - last) / 1000); last = now; if (!this.lock) this.t += dt; this.sim(dt); this.draw(); }); },
  sim(dt) {
    this.B.forEach((b) => { const g = b.g, r = b.r, P = b.p; for (let s = 0; s < 2; s++) { const h = dt / 2;
      P.forEach((q) => { q.x += q.vx * h; q.y += q.vy * h; if (q.x < r) { q.x = r; q.vx = Math.abs(q.vx); } if (q.x > g.w - r) { q.x = g.w - r; q.vx = -Math.abs(q.vx); } if (q.y < r) { q.y = r; q.vy = Math.abs(q.vy); } if (q.y > g.h - r) { q.y = g.h - r; q.vy = -Math.abs(q.vy); } });
      for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const a = P[i], c = P[j], dx = c.x - a.x, dy = c.y - a.y, d2 = dx * dx + dy * dy; if (d2 < 4 * r * r && d2 > 1e-6) { const L = Math.sqrt(d2), nx = dx / L, ny = dy / L, ov = (2 * r - L) / 2; a.x -= nx * ov; a.y -= ny * ov; c.x += nx * ov; c.y += ny * ov; const pr = (a.vx - c.vx) * nx + (a.vy - c.vy) * ny; if (pr > 0) { a.vx -= pr * nx; a.vy -= pr * ny; c.vx += pr * nx; c.vy += pr * ny; } } } }
      b.tr.push([P[0].x, P[0].y, performance.now()]); while (b.tr.length && performance.now() - b.tr[0][2] > 1500) b.tr.shift(); });
  },
  down(e) {
    if (this.lock || this.done) return; const q = pt(e);
    for (let i = 0; i < 3; i++) { const g = this.B[i].g; if (q.x > g.x && q.x < g.x + g.w && q.y > g.y && q.y < g.y + g.h && this.pick.indexOf(i) < 0) { this.pick.push(i); break; } }
    if (this.pick.length === 3) this.check();
  },
  check() {
    const ok = this.pick.every((i, k) => k === 0 || this.B[this.pick[k - 1]].T > this.B[i].T);
    if (!ok) { this.pen += 5; msg('틀렸어요! 5초가 더해져요. 다시 골라 보세요.', 'no'); this.lock = true; setTimeout(() => { this.pick = []; this.lock = false; }, 900); return; }
    this.reveal = true; this.lock = true; msg((this.r + 1) + '단계 정답! 실제 온도를 확인해요.', 'ok');
    setTimeout(() => { this.r++; if (this.r >= this.rounds.length) { this.done = true; this.draw(); const v = Math.round((this.t + this.pen) * 10) / 10; finish(v, '걸린 시간 ' + this.t.toFixed(1) + '초 + 틀려서 더한 시간 ' + this.pen + '초'); return; } this.newRound(); msg(''); }, 1800);
  },
  draw() {
    cx.clearRect(0, 0, W, H);
    if (!this.B) return;
    this.B.forEach((b, i) => { const g = b.g, k = this.pick.indexOf(i);
      cx.fillStyle = '#0d2236'; cx.fillRect(g.x, g.y, g.w, g.h); cx.strokeStyle = k >= 0 ? '#FFD60A' : '#3a4a5a'; cx.lineWidth = k >= 0 ? 5 : 3; cx.strokeRect(g.x, g.y, g.w, g.h);
      cx.save(); cx.beginPath(); cx.rect(g.x, g.y, g.w, g.h); cx.clip();
      if (this.trail && b.tr.length > 1) { cx.strokeStyle = '#FFD60A'; cx.lineWidth = 2.5; cx.beginPath(); cx.moveTo(g.x + b.tr[0][0], g.y + b.tr[0][1]); b.tr.forEach((p) => cx.lineTo(g.x + p[0], g.y + p[1])); cx.stroke(); }
      b.p.forEach((q, j) => { cx.fillStyle = (this.trail && j === 0) ? '#FFD60A' : '#9ad3ff'; cx.beginPath(); cx.arc(g.x + q.x, g.y + q.y, b.r, 0, 6.2832); cx.fill(); });
      cx.restore();
      text(String.fromCharCode(65 + i), g.x + 14, g.y - 14, '#a1a1a8', 22);
      if (k >= 0) { cx.fillStyle = '#FFD60A'; cx.beginPath(); cx.arc(g.x + g.w - 30, g.y - 26, 20, 0, 6.2832); cx.fill(); text(String(k + 1), g.x + g.w - 30, g.y - 18, '#000', 22, 'center'); }
      if (this.reveal) text(b.T + ' ℃ · 평균 ' + Math.round(vMean(b.T)) + ' m/s', g.x + g.w / 2, g.y + g.h + 34, '#FFD60A', 22, 'center');
    });
    if (!this.reveal) text('뜨거운 상자부터 1 → 2 → 3 차례로 눌러요', W / 2, H - 22, '#a1a1a8', 18, 'center');
    hud('<b>' + Math.min(5, this.r + 1) + ' / 5단계</b>', '<b>' + (this.t + this.pen).toFixed(1) + '초</b>' + (this.pen ? ' (+' + this.pen + ')' : ''));
  } };

const GAMES = { temp: H1 }; let G = GAMES[root.dataset.game]; if (!G) return;
const draw0 = G.draw; G.draw = function () { ensureFit(); draw0.apply(G, arguments); };
function start() {
  cancelAnimationFrame(raf); G.done = false; G.dr = false; G.drag = null; G.end = false; G.q = null;
  $('.ghow').textContent = G.how; $('.gnote').textContent = G.note; $('.gres').innerHTML = ''; msg('');
  if (LIM && used >= T) { CTL.innerHTML = ''; G.ready = false; fit(); cx.clearRect(0, 0, W, H); text('기회를 다 썼어요', W / 2, H / 2 - 10, '#fff', 34, 'center'); text('선생님이 다시 보내면 새로 할 수 있어요', W / 2, H / 2 + 34, '#a1a1a8', 20, 'center'); hud(''); return; }
  if (G.gate && !G._go) { CTL.innerHTML = '<button class="gb" data-r="go" style="min-width:220px">시작하기' + (LIM ? ' (기회 ' + (T - used) + '번)' : '') + '</button>'; G.ready = false; fit(); cx.clearRect(0, 0, W, H); text(G.title, W / 2, H / 2, '#fff', 40, 'center'); text('시작하기를 누르면 시간이 흘러요', W / 2, H / 2 + 44, '#a1a1a8', 20, 'center'); hud('');
    CTL.querySelector('[data-r=go]').onclick = () => { G._go = true; start(); }; return; }
  G._go = false; CTL.innerHTML = G.ui ? G.ui() : ''; G.ready = false; fit(); G.init(); G.ready = true; if (G.bind) G.bind(); G.draw();
}
cv.addEventListener('pointerdown', (e) => { if (!G.ready) return; e.preventDefault(); cv.setPointerCapture(e.pointerId); G.down && G.down(e); });
cv.addEventListener('pointermove', (e) => G.ready && G.move && G.move(e));
cv.addEventListener('pointerup', (e) => G.ready && G.up && G.up(e));
cv.addEventListener('pointercancel', (e) => G.ready && G.up && G.up(e));
// 장면에 들어올 때 다시 그리기 (축소 배율이 바뀌었을 수 있음)
const sc = root.closest('section');
if (window.LESSON && LESSON.onChange) LESSON.onChange.push(function (i) { if (LESSON.scenes[i] === sc) { RW = 0; if (G.ready) G.draw(); else start(); } });
start();
})();
