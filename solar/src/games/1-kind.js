/* ---------- 태양계 1차시 천체 분류 레이스 ----------
   천체가 날아 들어오면 그림과 단서를 보고 태양 · 행성 · 왜소 행성 · 소행성 · 혜성 · 위성 중 고른다.
   10문제 · 틀리면 +5초 · 기록 = 걸린 시간 (짧을수록 위) · 정답을 보여 주는 동안은 시간이 멈춤
   그림은 수업 화면의 움직이는 천체 그림(window.SA)을 그대로 씀 */
const KIND_N = ['태양', '행성', '왜소 행성', '소행성', '혜성', '위성'];
// [이름, 단서, 정답 해설, 정답 번호, 그림]  그림: sun | p:행성 | as | co | m:행성:위성
const KIND_Q = [
  ['태양', '흑점과 플레어가 나타나는 뜨거운 기체 덩어리', '태양계에서 스스로 빛을 내는 천체는 태양뿐이에요.', 0, 'sun'],
  ['???', '스스로 빛을 내고, 태양계 질량의 대부분을 차지해요', '스스로 빛을 내는 천체는 태양뿐이에요.', 0, 'sun'],
  ['화성', '표면이 붉고, 극지방에 흰 극관이 있어요', '태양을 도는 크고 둥근 천체, 행성이에요.', 1, 'p:ma'],
  ['토성', '뚜렷한 고리와 줄무늬가 있는 아주 큰 천체', '태양을 도는 크고 둥근 천체, 행성이에요.', 1, 'p:sa'],
  ['수성', '태양에 가장 가깝고 운석 구덩이가 많아요', '태양을 도는 크고 둥근 천체, 행성이에요.', 1, 'p:me'],
  ['목성', '대적점이 있는 태양계에서 가장 큰 천체', '태양을 도는 크고 둥근 천체, 행성이에요.', 1, 'p:ju'],
  ['명왕성', '태양을 돌고 둥글지만, 달보다도 작아요', '둥글지만 행성보다 훨씬 작아 왜소 행성이에요.', 2, 'p:pl'],
  ['세레스', '소행성이 많은 곳에 있지만 자기 중력으로 둥글어요', '둥글지만 행성보다 훨씬 작아 왜소 행성이에요.', 2, 'p:ce'],
  ['에리스', '해왕성보다 먼 곳에서 태양을 도는 둥근 천체, 명왕성과 크기가 비슷해요', '둥글지만 행성보다 훨씬 작아 왜소 행성이에요.', 2, 'p:er'],
  ['이토카와', '길이 약 500 m, 땅콩처럼 울퉁불퉁해요', '작고 모양이 불규칙해서 소행성이에요.', 3, 'as'],
  ['베누', '지구 근처를 지나는 지름 약 500 m의 돌덩이, 탐사선이 흙을 가져왔어요', '작고 모양이 불규칙해서 소행성이에요.', 3, 'as'],
  ['???', '화성과 목성 궤도 사이에서 태양을 도는 울퉁불퉁한 천체', '작고 모양이 불규칙해서 소행성이에요.', 3, 'as'],
  ['핼리 혜성', '약 76년마다 태양 가까이 와서 긴 꼬리를 보여요', '태양에 가까워지면 꼬리가 생기는 천체는 혜성이에요.', 4, 'co'],
  ['???', '얼음과 먼지 덩어리, 태양에 다가오면 꼬리가 길어져요', '태양에 가까워지면 꼬리가 생기는 천체는 혜성이에요.', 4, 'co'],
  ['달', '노란 테두리 천체 · 지구 주위를 약 한 달에 한 바퀴 돌아요', '행성 주위를 돌면 위성이에요.', 5, 'm:ea:mo'],
  ['타이탄', '노란 테두리 천체 · 수성보다 크지만 토성 주위를 돌아요', '크기와 상관없이 행성 주위를 돌면 위성이에요.', 5, 'm:sa:ti'],
  ['이오', '노란 테두리 천체 · 화산이 많고 목성 주위를 돌아요', '행성 주위를 돌면 위성이에요.', 5, 'm:ju:io'],
  ['가니메데', '노란 테두리 천체 · 태양계에서 가장 큰 위성, 목성 주위를 돌아요', '행성 주위를 돌면 위성이에요.', 5, 'm:ju:ga']];
const S1 = { gate: true, id: 'kind', n: 1, title: '천체 분류 레이스', link: '1차시 태양계 구성 천체',
  how: '천체가 날아 들어오면 그림과 단서를 보고 태양 · 행성 · 왜소 행성 · 소행성 · 혜성 · 위성 중 알맞은 것을 빨리 눌러요. 무엇의 주위를 도는지, 모양이 어떤지 단서를 꼼꼼히 읽어요.',
  note: '기록 기준: 10문제를 푸는 데 걸린 시간이에요. 틀리면 5초가 더해져요. 정답을 보여 주는 동안은 시간이 멈춰요.',
  better: 'low', fmt: (v) => v.toFixed(1) + '초',
  ui() { return KIND_N.map((n, i) => '<button class="gb" data-r="k' + i + '" style="min-width:150px">' + n + '</button>').join(''); },
  bind() { KIND_N.forEach((n, i) => { CTL.querySelector('[data-r=k' + i + ']').onclick = () => this.pick(i); }); },
  init() {
    const by = KIND_N.map((n, i) => KIND_Q.filter((q) => q[3] === i).sort(() => Math.random() - .5));
    const deck = by.map((a) => a.pop()); const rest = [].concat(...by).sort(() => Math.random() - .5);
    while (deck.length < 10) deck.push(rest.pop());
    this.deck = deck.sort(() => Math.random() - .5); this.i = 0; this.t = 0; this.pen = 0; this.no = 0; this.fb = null; this.lock = false;
    this.clk = 0; this.inT = 0; this.parts = []; this.streak = 0;
    let last = performance.now();
    loop(() => { const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.clk += dt; this.inT += dt; if (!this.lock && !this.done) this.t += dt;
      this.parts.forEach((p) => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 60 * dt; p.life -= dt; }); this.parts = this.parts.filter((p) => p.life > 0);
      this.draw(); if (this.done && !this.parts.length) return false; });
  },
  pick(i) {
    if (this.done || this.lock || this.inT < .35) return; const q = this.deck[this.i], ok = q[3] === i;
    if (!ok) { this.pen += 5; this.no++; this.streak = 0; } else this.streak++;
    this.fb = { ok: ok, q: q, t: this.clk }; this.lock = true;
    if (ok) for (let k = 0; k < 46; k++) { const a = Math.random() * 6.2832, v = 120 + Math.random() * 320; this.parts.push({ x: 300, y: 300, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: .6 + Math.random() * .6, c: ['#FFD60A', '#30D158', '#64D2FF', '#fff'][k % 4] }); }
    setTimeout(() => { this.fb = null; this.lock = false; this.i++; this.inT = 0;
      if (this.i >= this.deck.length) { this.done = true; const v = Math.round((this.t + this.pen) * 10) / 10; finish(v, '걸린 시간 ' + this.t.toFixed(1) + '초 + 틀린 ' + this.no + '개 × 5초'); } }, ok ? 900 : 2000);
  },
  /* 천체 그림 (x,y 중심, s 배율) */
  art(kind, x, y, s, t) {
    const S = window.SA; if (!S) { text('?', x, y, '#fff', 80, 'center'); return; }
    const L = Math.PI * .85, k = kind.split(':');
    if (k[0] === 'sun') { S.sun(cx, x, y, 120 * s, t); return; }
    if (k[0] === 'as') { S.rock(cx, x, y, 62 * s, t * 1.6, 7, L); return; }
    if (k[0] === 'co') { const sx = x - 330, sy = y + 40; S.glow(cx, sx, sy, 90, 'rgba(255,200,80,.5)'); S.comet(cx, x, y, sx, sy, 230 * s, t, { vx: 0, vy: -1, w: 14 * s }); text('태양 쪽', sx + 40, sy + 70, '#FFD60A', 18); return; }
    if (k[0] === 'p') { const r = { ma: 70, sa: 62, me: 62, ju: 92, pl: 58, ce: 50, er: 56 }[k[1]] * s; S.body(cx, k[1], x, y, r, t, L, { tilt: -.3, per: 9 }); return; }
    if (k[0] === 'm') { const hr = { ea: 62, sa: 66, ju: 74 }[k[1]] * s, mr = { mo: 17, ti: 20, io: 15, ga: 19 }[k[2]] * s, ox = x - 40 * s, th = t * 1.3, R = hr + 85 * s, mx = ox + R * Math.cos(th), my = y + R * .3 * Math.sin(th);
      cx.strokeStyle = 'rgba(255,255,255,.25)'; cx.lineWidth = 1.5; cx.beginPath(); cx.ellipse(ox, y, R, R * .3, 0, 0, 6.2832); cx.stroke();
      const moon = () => { S.body(cx, k[2], mx, my, mr, t, L); cx.strokeStyle = '#FFD60A'; cx.lineWidth = 3; cx.beginPath(); cx.arc(mx, my, mr + 8, 0, 6.2832); cx.stroke(); };
      if (Math.sin(th) < 0) moon(); S.body(cx, k[1], ox, y, hr, t, L, { tilt: -.3 }); if (Math.sin(th) >= 0) moon(); }
  },
  draw() {
    const t = this.clk || 0; cx.clearRect(0, 0, W, H); cx.fillStyle = '#000'; cx.fillRect(0, 0, W, H);
    if (window.SA) window.SA.stars(cx, W, H, t, 150, 3, t * 40);
    const q = this.deck && this.deck[Math.min(this.i, this.deck.length - 1)]; if (!q) return;
    if (!this.done) {
      /* 날아 들어오기 · 맞히면 커졌다 사라지기 · 틀리면 흔들기 */
      const u = Math.min(1, this.inT / .55), e = 1 - Math.pow(1 - u, 3); let x = 300 + (1 - e) * 900, y = 300 - (1 - e) * 120, s = .4 + .6 * e, a = 1;
      const f = this.fb; if (f) { const v = this.clk - f.t; if (f.ok) { s *= 1 + v * 1.2; a = Math.max(0, 1 - v * 1.4); } else x += Math.sin(v * 40) * 14 * Math.max(0, 1 - v * 2); }
      if (u < 1) { cx.strokeStyle = 'rgba(255,255,255,.18)'; cx.lineWidth = 2; for (let k = 0; k < 5; k++) { cx.beginPath(); cx.moveTo(x + 60 + k * 10, y - 40 + k * 20); cx.lineTo(x + 60 + k * 10 + (1 - e) * 400, y - 40 + k * 20 - (1 - e) * 50); cx.stroke(); } }
      cx.save(); cx.globalAlpha = a; this.art(q[4], x, y, s, t); cx.restore();
      if (f && !f.ok) { const g = cx.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, W * .7); g.addColorStop(0, 'rgba(255,60,40,0)'); g.addColorStop(1, 'rgba(255,60,40,.35)'); cx.fillStyle = g; cx.fillRect(0, 0, W, H); }
      /* 단서 카드: 미끄러져 들어옴 */
      const cu = Math.min(1, Math.max(0, (this.inT - .2) / .4)), ce = 1 - Math.pow(1 - cu, 3), kx = 600 + (1 - ce) * 500;
      cx.globalAlpha = ce; cx.fillStyle = 'rgba(28,28,30,.92)'; cx.beginPath(); cx.roundRect(kx, 150, 470, 290, 24); cx.fill(); cx.strokeStyle = '#3a3a3c'; cx.lineWidth = 2; cx.stroke();
      text(q[0] === '???' ? '이름을 숨겼어요' : q[0], kx + 30, 205, q[0] === '???' ? '#8e8e93' : '#FFD60A', 32);
      const lines = []; let s2 = q[1]; while (s2.length) { let c = s2.length > 15 ? s2.lastIndexOf(' ', 15) : s2.length; if (c < 5) c = Math.min(15, s2.length); lines.push(s2.slice(0, c).trim()); s2 = s2.slice(c).trim(); }
      lines.slice(0, 5).forEach((l, k) => text(l, kx + 30, 262 + k * 42, '#f5f5f7', 29)); cx.globalAlpha = 1;
      if (f) { const v = Math.min(1, (this.clk - f.t) * 4); cx.globalAlpha = v; cx.fillStyle = f.ok ? 'rgba(48,209,88,.16)' : 'rgba(255,106,61,.16)'; cx.beginPath(); cx.roundRect(60, 488, W - 120, 104, 20); cx.fill();
        text(f.ok ? '정답!' + (this.streak > 1 ? '  ' + this.streak + '연속' : '') : '아쉬워요 · 답은 ' + KIND_N[f.q[3]] + ' (+5초)', W / 2, 530, f.ok ? '#30D158' : '#FF6A3D', 32, 'center'); text(f.q[2], W / 2, 572, '#e5e5ea', 24, 'center'); cx.globalAlpha = 1; }
    }
    if (this.done) { text('완주!', W / 2, H / 2 - 20, '#FFD60A', 56, 'center'); text('기록 ' + (this.t + this.pen).toFixed(1) + '초', W / 2, H / 2 + 40, '#fff', 34, 'center'); }
    this.parts.forEach((p) => { cx.globalAlpha = Math.min(1, p.life * 2); cx.fillStyle = p.c; cx.beginPath(); cx.arc(p.x, p.y, 4, 0, 6.2832); cx.fill(); }); cx.globalAlpha = 1;
    hud('<b>' + (this.t + this.pen).toFixed(1) + '초</b>', '문제 <b>' + Math.min(this.i + 1, 10) + '</b> / 10 · 틀림 <b>' + this.no + '</b>');
  } };
