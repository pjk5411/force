/* ---------- 태양계 6차시 황도 12궁 찾기 ----------
   달과 질문(태양이 있는 별자리 / 한밤중 남쪽 하늘의 별자리)을 보고 고리에서 별자리를 누른다.
   태양 쪽: 1월 궁수 … 12월 전갈 · 한밤중: 그 반대쪽(6개 건너)
   45초 · 기록 = 맞힌 수 − 틀린 수 · 클수록 위 */
const S6 = { gate: true, id: 'zodiac', n: 6, title: '황도 12궁 찾기', link: '6차시 지구의 공전과 별자리 변화',
  how: '몇 월인지와 질문을 읽고, 고리에서 알맞은 별자리를 눌러요. 태양 쪽 별자리는 낮이라 안 보이고, 한밤중에는 반대쪽 별자리가 보여요.',
  note: '기록 기준: 45초 동안 맞힌 수 − 틀린 수예요. 클수록 좋아요.',
  better: 'high', fmt: (v) => v + '점',
  Z: ['궁수', '염소', '물병', '물고기', '양', '황소', '쌍둥이', '게', '사자', '처녀', '천칭', '전갈'],
  ui() { return ''; }, bind() {},
  init() { this.sc = 0; this.ok = 0; this.bad = 0; this.clk = 0; this.fb = null; this.next(); let last = performance.now();
    loop(() => { const now = performance.now(); this.clk += Math.min(.05, (now - last) / 1000); last = now; if (!this.done && this.clk >= 45) { this.done = true; this.endT = this.clk; finish(this.sc, '맞힘 ' + this.ok + ' · 틀림 ' + this.bad); } this.draw(); if (this.done && this.clk - this.endT > 1) return false; }); },
  next() { let m; do { m = Math.floor(Math.random() * 12); } while (this.q && m === this.q.m); this.q = { m: m, night: Math.random() < .5 }; },
  G() { return { x: W * .36, y: H * .52, R: Math.min(W * .3, H * .4) }; },
  ang(i) { return Math.PI + (i + .5) * Math.PI / 6; },
  down(e) { if (this.done) return; const p = pt(e), g = this.G(); if (Math.hypot(p.x - g.x, p.y - g.y) < g.R * .6) return;
    let a = Math.atan2(-(p.y - g.y), p.x - g.x) - Math.PI; a = ((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI); const i = Math.floor(a / (Math.PI / 6)) % 12;
    const ans = this.q.night ? (this.q.m + 6) % 12 : this.q.m, good = i === ans; if (good) { this.ok++; this.sc++; } else { this.bad++; this.sc--; }
    this.fb = { t: this.clk, good: good, i: i, ans: ans, m: this.q.m, night: this.q.night }; this.next(); },
  draw() { const S = window.SA, t = this.clk || 0, g = this.G(); cx.clearRect(0, 0, W, H); const bg = cx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#020617'); bg.addColorStop(1, '#0c1d3a'); cx.fillStyle = bg; cx.fillRect(0, 0, W, H);
    if (S) S.stars(cx, W, H, t, 80, 92, 0);
    for (let i = 0; i < 12; i++) { const a0 = this.ang(i) - Math.PI / 12, a1 = a0 + Math.PI / 6; cx.fillStyle = i % 2 ? 'rgba(90,120,200,.16)' : 'rgba(90,120,200,.26)';
      if (this.fb && this.clk - this.fb.t < 1.2) { if (i === this.fb.ans) cx.fillStyle = 'rgba(48,209,88,.5)'; else if (i === this.fb.i) cx.fillStyle = 'rgba(255,69,58,.5)'; }
      cx.beginPath(); cx.arc(g.x, g.y, g.R, -a0, -a1, true); cx.arc(g.x, g.y, g.R * .62, -a1, -a0, false); cx.closePath(); cx.fill();
      const am = this.ang(i); text(this.Z[i], g.x + Math.cos(am) * g.R * .81, g.y - Math.sin(am) * g.R * .81 + 8, '#e5e5ea', 22, 'center'); }
    if (S) S.sun(cx, g.x, g.y, g.R * .16, t, { noProm: 1 });
    if (this.fb && this.clk - this.fb.t < 1.2) { const f = this.fb, ea = this.ang(f.m) + Math.PI - Math.PI / 12, r = g.R * .42, ex = g.x + Math.cos(ea) * r, ey = g.y - Math.sin(ea) * r;
      cx.strokeStyle = f.night ? '#64D2FF' : '#FF9F0A'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(ex, ey); const ta = f.night ? ea : ea + Math.PI; cx.lineTo(g.x + Math.cos(ta) * g.R * .6, g.y - Math.sin(ta) * g.R * .6); cx.stroke();
      if (S) S.body(cx, 'ea', ex, ey, 12, t, ea + Math.PI); else { cx.fillStyle = '#3b78c4'; cx.beginPath(); cx.arc(ex, ey, 12, 0, 6.2832); cx.fill(); } }
    if (this.done) { text('끝!', W * .8, H / 2, '#FFD60A', 50, 'center'); return; }
    const bx = W * .7, q = this.q; cx.fillStyle = 'rgba(28,28,30,.92)'; cx.beginPath(); cx.roundRect(bx, 70, W * .27, 230, 20); cx.fill();
    text((q.m + 1) + '월', bx + 24, 130, '#fff', 46); text(q.night ? '한밤중 남쪽 하늘에' : '태양이 있는 방향의', bx + 24, 190, q.night ? '#64D2FF' : '#FF9F0A', 26); text('보이는 별자리는?', bx + 24, 230, '#fff', 26);
    if (!q.night) text('(낮이라 실제로는 안 보여요)', bx + 24, 270, '#a1a1a6', 18);
    if (this.fb && this.clk - this.fb.t < 1.2) text(this.fb.good ? '정답!' : '정답은 ' + this.Z[this.fb.ans] + '자리', bx + 24, 350, this.fb.good ? '#30D158' : '#FF453A', 30);
    hud('<b>' + this.sc + '</b>점 · ' + Math.max(0, Math.ceil(45 - t)) + '초', '맞힘 ' + this.ok + ' · 틀림 ' + this.bad);
  } };
