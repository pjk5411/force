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
