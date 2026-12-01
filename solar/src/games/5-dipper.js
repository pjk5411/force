/* ---------- 태양계 5차시 북두칠성 시계 ----------
   북쪽 하늘(북극성 중심 투영)에서 북두칠성은 북극성 둘레를 시계 반대 방향으로 1시간에 15° 돈다.
   N시간 뒤(또는 전) 노란 고리 별의 위치를 눌러 맞힌다. 5번 · 기록 = 평균 각도 오차(°) · 작을수록 위 */
const S5 = { gate: true, id: 'dipper', n: 5, title: '북두칠성 시계', link: '5차시 지구의 자전과 일주 운동',
  how: '북극성 둘레의 북두칠성을 보고, 몇 시간 뒤(또는 전) 노란 고리 별이 어디에 있을지 눌러요. 1시간에 15°, 북쪽 하늘은 시계 반대 방향!',
  note: '기록 기준: 5번의 평균 각도 오차(°)예요. 작을수록 좋아요.',
  better: 'low', fmt: (v) => v.toFixed(1) + '°',
  /* 북극성 기준 [적경(시), 적위(°)] */
  D: [[11.06, 61.75], [11.03, 56.38], [11.9, 53.69], [12.26, 57.03], [12.9, 55.96], [13.4, 54.93], [13.79, 49.31]],
  ui() { return ''; }, bind() {},
  init() { this.r = 0; this.errs = []; this.clk = 0; this.stars = []; const q = window.SA ? window.SA.R(88) : Math.random; for (let i = 0; i < 160; i++) this.stars.push([q() * 6.2832, 30 + q() * 330, .5 + q() * 1.4]); this.next(); let last = performance.now();
    loop(() => { const now = performance.now(); this.clk += Math.min(.05, (now - last) / 1000); last = now; this.draw(); if (this.done && this.clk - this.endT > 1) return false; }); },
  next() { const opts = [-4, -3, -2, 2, 3, 4, 5, 6, 8]; this.q = { a0: Math.random() * 360, h: opts[Math.floor(Math.random() * opts.length)] }; this.guess = null; this.rev = -1; },
  C() { return { x: W * .36, y: H * .5, k: Math.min(W, H) * .0105 }; },
  /* 적경 ra, 적위 de, 회전각 a(°, 시계 반대 +) → 화면 */
  P(ra, de, a) { const c = this.C(), r = (90 - de) * Math.min(W, H) * .0102, th = (-ra * 15 + a) * Math.PI / 180; return { x: c.x + r * Math.cos(th), y: c.y - r * Math.sin(th) }; },
  down(e) { if (this.done || this.guess) return; const p = pt(e), c = this.C(); if (Math.hypot(p.x - c.x, p.y - c.y) < 20) return; this.guess = p; this.rev = this.clk;
    const tg = this.P(this.D[0][0], this.D[0][1], this.q.a0 + this.q.h * 15), at = Math.atan2(-(tg.y - c.y), tg.x - c.x), ag = Math.atan2(-(p.y - c.y), p.x - c.x);
    let d = Math.abs(at - ag) * 180 / Math.PI; if (d > 180) d = 360 - d; this.errs.push(d);
    setTimeout(() => { this.r++; if (this.r >= 5) { this.done = true; this.endT = this.clk; const v = Math.round(this.errs.reduce((s, x) => s + x, 0) / 5 * 10) / 10; finish(v, '평균 오차 ' + v.toFixed(1) + '° (5번)'); } else this.next(); }, 2600); },
  dip(a, col, lw) { const p = this.D.map((s) => this.P(s[0], s[1], a)); cx.strokeStyle = col; cx.lineWidth = lw; cx.beginPath(); [0, 1, 2, 3, 0].forEach((i, j) => j ? cx.lineTo(p[i].x, p[i].y) : cx.moveTo(p[i].x, p[i].y)); [3, 4, 5, 6].forEach((i) => cx.lineTo(p[i].x, p[i].y)); cx.stroke();
    p.forEach((q) => { cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(q.x, q.y, 5, 0, 6.2832); cx.fill(); }); return p; },
  draw() { const t = this.clk || 0, c = this.C(); cx.clearRect(0, 0, W, H); const g = cx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#020617'); g.addColorStop(1, '#0c1d3a'); cx.fillStyle = g; cx.fillRect(0, 0, W, H);
    this.stars.forEach((s) => { const x = c.x + s[1] * Math.cos(s[0]), y = c.y - s[1] * Math.sin(s[0]); cx.fillStyle = 'rgba(220,230,255,.7)'; cx.fillRect(x, y, s[2], s[2]); });
    cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(c.x, c.y, 6, 0, 6.2832); cx.fill(); text('북극성', c.x + 12, c.y + 26, '#ffd479', 18);
    if (this.done) { text('관측 끝!', W * .78, H / 2, '#FFD60A', 46, 'center'); return; }
    const q = this.q; const p = this.dip(q.a0, 'rgba(255,255,255,.55)', 2); cx.strokeStyle = '#FFD60A'; cx.lineWidth = 3; cx.beginPath(); cx.arc(p[0].x, p[0].y, 14, 0, 6.2832); cx.stroke(); text('지금', p[0].x, p[0].y - 22, '#FFD60A', 18, 'center');
    const bx = W * .7; cx.fillStyle = 'rgba(28,28,30,.9)'; cx.beginPath(); cx.roundRect(bx, 60, W * .27, 210, 20); cx.fill();
    text((this.r + 1) + ' / 5번째', bx + 24, 104, '#a1a1a6', 22); text(Math.abs(q.h) + '시간 ' + (q.h > 0 ? '뒤' : '전') + '에는?', bx + 24, 160, '#fff', 34); text('고리 별이 있을 곳을 눌러요', bx + 24, 208, '#d1d1d6', 20); text('1시간에 15°', bx + 24, 246, '#64D2FF', 20);
    if (this.guess) { const v = Math.min(1, (this.clk - this.rev) / 1.4), a = q.a0 + q.h * 15 * v, R0 = Math.hypot(p[0].x - c.x, p[0].y - c.y);
      cx.strokeStyle = 'rgba(100,210,255,.8)'; cx.lineWidth = 3; cx.beginPath(); const s0 = (this.D[0][0] * 15 - q.a0) * Math.PI / 180, s1 = (this.D[0][0] * 15 - a) * Math.PI / 180; cx.arc(c.x, c.y, R0, s0, s1, q.h > 0); cx.stroke();
      const e = this.dip(a, '#64D2FF', 3); cx.fillStyle = '#FFD60A'; cx.beginPath(); cx.arc(e[0].x, e[0].y, 7, 0, 6.2832); cx.fill();
      cx.strokeStyle = '#FF453A'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(this.guess.x - 10, this.guess.y - 10); cx.lineTo(this.guess.x + 10, this.guess.y + 10); cx.moveTo(this.guess.x + 10, this.guess.y - 10); cx.lineTo(this.guess.x - 10, this.guess.y + 10); cx.stroke();
      if (v >= 1) text('오차 ' + this.errs[this.errs.length - 1].toFixed(1) + '°', bx + 24, 320, '#30D158', 32); }
    hud('<b>' + (this.errs.length ? (this.errs.reduce((s, x) => s + x, 0) / this.errs.length).toFixed(1) : '-') + '°</b>', '평균 오차');
  } };
