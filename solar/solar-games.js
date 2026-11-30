/* 태양계 단원 기록 게임 (수업 화면 안 게임 장면) · 힘 단원 games.js 와 같은 틀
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
/* ---------- 태양계 1차시 천체 분류 레이스 ----------
   천체 그림과 단서를 보고 태양 · 행성 · 왜소 행성 · 소행성 · 혜성 · 위성 중 고른다.
   10문제 · 틀리면 +5초 · 기록 = 걸린 시간 (짧을수록 위) · 정답을 보여 주는 동안은 시간이 멈춤 */
const KIND_N = ['태양', '행성', '왜소 행성', '소행성', '혜성', '위성'];
const KIND_Q = [
  ['태양', '흑점과 플레어가 나타나는 뜨거운 기체 덩어리', '태양계에서 스스로 빛을 내는 천체는 태양뿐이에요.', 0, 'sun'],
  ['???', '스스로 빛을 내고, 태양계 질량의 대부분을 차지해요', '스스로 빛을 내는 천체는 태양뿐이에요.', 0, 'sun'],
  ['화성', '표면이 붉고, 극지방에 흰 극관이 있어요', '태양을 도는 크고 둥근 천체, 행성이에요.', 1, 'ma'],
  ['토성', '뚜렷한 고리와 줄무늬가 있는 아주 큰 천체', '태양을 도는 크고 둥근 천체, 행성이에요.', 1, 'sa'],
  ['수성', '태양에 가장 가깝고 운석 구덩이가 많아요', '태양을 도는 크고 둥근 천체, 행성이에요.', 1, 'me'],
  ['천왕성', '청록색이고, 누운 채로 자전하며 태양을 돌아요', '태양을 도는 크고 둥근 천체, 행성이에요.', 1, 'ur'],
  ['명왕성', '태양을 돌고 둥글지만, 달보다도 작아요', '둥글지만 행성보다 훨씬 작아 왜소 행성이에요.', 2, 'dw'],
  ['세레스', '소행성이 많은 곳에 있지만 자기 중력으로 둥글어요', '둥글지만 행성보다 훨씬 작아 왜소 행성이에요.', 2, 'dw'],
  ['에리스', '해왕성보다 먼 곳에서 태양을 도는 둥근 천체, 명왕성과 크기가 비슷해요', '둥글지만 행성보다 훨씬 작아 왜소 행성이에요.', 2, 'dw'],
  ['이토카와', '길이 약 500 m, 땅콩처럼 울퉁불퉁해요', '작고 모양이 불규칙해서 소행성이에요.', 3, 'as'],
  ['베누', '지구 근처를 지나는 지름 약 500 m의 돌덩이, 탐사선이 흙을 가져왔어요', '작고 모양이 불규칙해서 소행성이에요.', 3, 'as'],
  ['???', '화성과 목성 궤도 사이에서 태양을 도는 울퉁불퉁한 천체', '작고 모양이 불규칙해서 소행성이에요.', 3, 'as'],
  ['핼리 혜성', '약 76년마다 태양 가까이 와서 긴 꼬리를 보여요', '얼음과 먼지로 되어 있고 꼬리가 생기는 천체는 혜성이에요.', 4, 'co'],
  ['???', '얼음과 먼지 덩어리, 태양에 다가오면 꼬리가 길어져요', '태양에 가까워지면 꼬리가 생기는 천체는 혜성이에요.', 4, 'co'],
  ['달', '지구 주위를 약 한 달에 한 바퀴 돌아요', '행성 주위를 돌면 위성이에요.', 5, 'mo'],
  ['타이탄', '수성보다 크지만, 토성 주위를 돌아요', '크기와 상관없이 행성 주위를 돌면 위성이에요.', 5, 'ti'],
  ['이오', '화산이 많은 천체, 목성 주위를 돌아요', '행성 주위를 돌면 위성이에요.', 5, 'io'],
  ['가니메데', '태양계에서 가장 큰 위성, 목성 주위를 돌아요', '행성 주위를 돌면 위성이에요.', 5, 'io']];
const S1 = { gate: true, id: 'kind', n: 1, title: '천체 분류 레이스', link: '1차시 태양계 구성 천체',
  how: '천체의 그림과 단서가 나와요. 태양 · 행성 · 왜소 행성 · 소행성 · 혜성 · 위성 중 알맞은 것을 빨리 눌러요. 무엇의 주위를 도는지, 모양이 어떤지 단서를 꼼꼼히 읽어요.',
  note: '기록 기준: 10문제를 푸는 데 걸린 시간이에요. 틀리면 5초가 더해져요. 정답을 보여 주는 동안은 시간이 멈춰요.',
  better: 'low', fmt: (v) => v.toFixed(1) + '초',
  ui() { return KIND_N.map((n, i) => '<button class="gb" data-r="k' + i + '" style="min-width:150px">' + n + '</button>').join(''); },
  bind() { KIND_N.forEach((n, i) => { CTL.querySelector('[data-r=k' + i + ']').onclick = () => this.pick(i); }); },
  init() {
    /* 종류마다 하나 이상 들어가게 10문제 뽑기 */
    const by = KIND_N.map((n, i) => KIND_Q.filter((q) => q[3] === i).sort(() => Math.random() - .5));
    const deck = by.map((a) => a.pop()); const rest = [].concat(...by).sort(() => Math.random() - .5);
    while (deck.length < 10) deck.push(rest.pop());
    this.deck = deck.sort(() => Math.random() - .5); this.i = 0; this.t = 0; this.pen = 0; this.no = 0; this.fb = null; this.lock = false;
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; if (!this.lock) this.t += dt; this.draw(); });
  },
  pick(i) {
    if (this.done || this.lock) return; const q = this.deck[this.i], ok = q[3] === i;
    if (!ok) { this.pen += 5; this.no++; }
    this.fb = { ok: ok, q: q }; this.lock = true;
    setTimeout(() => { this.fb = null; this.lock = false; this.i++;
      if (this.i >= this.deck.length) { this.done = true; const v = Math.round((this.t + this.pen) * 10) / 10; this.draw(); finish(v, '걸린 시간 ' + this.t.toFixed(1) + '초 + 틀린 ' + this.no + '개 × 5초'); } }, ok ? 700 : 1800);
  },
  art(kind, x, y) {
    const C = cx, ball = (px, py, r, col, dark) => { const g = C.createRadialGradient(px - r * .35, py - r * .35, r * .1, px, py, r); g.addColorStop(0, '#fff'); g.addColorStop(.3, col); g.addColorStop(1, dark || col); C.fillStyle = g; C.beginPath(); C.arc(px, py, r, 0, 6.2832); C.fill(); };
    if (kind === 'sun') { const g = C.createRadialGradient(x, y, 8, x, y, 110); g.addColorStop(0, '#fff6c8'); g.addColorStop(.5, '#FFD60A'); g.addColorStop(.75, '#FF9F0A'); g.addColorStop(1, 'rgba(255,120,0,0)'); C.fillStyle = g; C.beginPath(); C.arc(x, y, 110, 0, 6.2832); C.fill(); return; }
    if (kind === 'dw') { ball(x, y, 46, '#c9b39a', '#6d5d4c'); return; }
    if (kind === 'as') { C.fillStyle = '#8a7f74'; C.strokeStyle = '#5e554c'; C.lineWidth = 3; C.beginPath(); for (let k = 0; k < 11; k++) { const a = k / 11 * 6.2832, r = 50 * (.72 + .4 * Math.abs(Math.sin(k * 2.7))); const px = x + Math.cos(a) * r * 1.3, py = y + Math.sin(a) * r * .8; k ? C.lineTo(px, py) : C.moveTo(px, py); } C.closePath(); C.fill(); C.stroke(); return; }
    if (kind === 'co') { const g = C.createLinearGradient(x, y, x + 200, y - 60); g.addColorStop(0, 'rgba(230,246,255,.95)'); g.addColorStop(1, 'rgba(124,196,255,0)'); C.fillStyle = g; C.beginPath(); C.moveTo(x, y - 5); C.lineTo(x + 210, y - 100); C.lineTo(x + 230, y - 20); C.lineTo(x, y + 5); C.fill(); ball(x, y, 12, '#e8f6ff', '#9fd4ff'); text('태양 쪽 ←', x - 150, y + 8, '#FFD60A', 20); return; }
    if (kind === 'mo' || kind === 'ti' || kind === 'io') { const host = { mo: ['#3d7fd6', 40], ti: ['#e5d09c', 60], io: ['#d9b58b', 66] }[kind]; ball(x - 50, y, host[1], host[0], '#1b2a44');
      C.strokeStyle = 'rgba(255,255,255,.3)'; C.lineWidth = 2; C.beginPath(); C.ellipse(x - 50, y, host[1] + 70, (host[1] + 70) * .35, 0, 0, 6.2832); C.stroke();
      ball(x - 50 + (host[1] + 70) * .8, y - (host[1] + 70) * .35 * .6, kind === 'ti' ? 16 : 12, kind === 'io' ? '#e3d27a' : '#c9c6bf', '#555'); return; }
    const P = { ma: ['#c4532f', 50], sa: ['#e5d09c', 50], me: ['#a39e98', 40], ur: ['#93d9df', 52] }[kind];
    if (kind === 'sa') { C.strokeStyle = '#d8c49a'; C.lineWidth = 10; C.beginPath(); C.ellipse(x, y, 115, 26, -.2, 0, 6.2832); C.stroke(); }
    ball(x, y, P[1], P[0], '#3a2a20'); if (kind === 'ma') { C.fillStyle = '#fff'; C.beginPath(); C.ellipse(x, y - 42, 22, 8, 0, 0, 6.2832); C.fill(); }
  },
  draw() {
    cx.clearRect(0, 0, W, H); cx.fillStyle = '#000'; cx.fillRect(0, 0, W, H);
    for (let i = 0; i < 70; i++) { const v = Math.sin(i * 91.7) * 43758.5 % 1, u = Math.sin(i * 17.3) * 24634.6 % 1; cx.fillStyle = 'rgba(255,255,255,.45)'; cx.fillRect(Math.abs(v) * W, Math.abs(u) * H, 1.4, 1.4); }
    const q = this.deck && this.deck[this.i]; if (!q) return;
    this.art(q[4], 270, 290);
    cx.fillStyle = '#1c1c1e'; cx.beginPath(); cx.roundRect(520, 150, 540, 280, 24); cx.fill();
    text(q[0] === '???' ? '이름을 숨겼어요' : q[0], 550, 205, q[0] === '???' ? '#8e8e93' : '#FFD60A', 32);
    const w = q[1];
    const lines = []; let s = w.replace(/^\s+/, ''); while (s.length) { let c = s.length > 17 ? s.lastIndexOf(' ', 17) : s.length; if (c < 6) c = Math.min(17, s.length); lines.push(s.slice(0, c).trim()); s = s.slice(c).trim(); }
    lines.slice(0, 4).forEach((l, k) => text(l, 550, 265 + k * 44, '#f5f5f7', 30));
    if (this.fb) { const f = this.fb; text(f.ok ? '정답!' : '아쉬워요 · 답은 ' + KIND_N[f.q[3]] + ' (+5초)', W / 2, 500, f.ok ? '#30D158' : '#FF6A3D', 32, 'center'); text(f.q[2], W / 2, 545, '#d6d6db', 24, 'center'); }
    hud('<b>' + (this.t + this.pen).toFixed(1) + '초</b>', '문제 <b>' + Math.min(this.i + 1, 10) + '</b> / 10 · 틀림 <b>' + this.no + '</b>');
  } };

const GAMES = { kind: S1 }; let G = GAMES[root.dataset.game]; if (!G) return;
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
