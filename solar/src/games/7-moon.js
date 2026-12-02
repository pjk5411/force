/* ---------- 태양계 7차시 달력 탐정 ----------
   세 가지 문제: 음력 날짜 → 달 모양 / 달 모양 → 이름 / 보이는 시각·방향 → 달 모양
   4개 중 하나를 누른다. 45초 · 기록 = 맞힌 수 − 틀린 수 · 클수록 위 */
const S7 = { gate: true, id: 'moon', n: 7, title: '달력 탐정', link: '7차시 달의 위상',
  how: '문제를 읽고 아래 네 칸 중 알맞은 달 모양이나 이름을 눌러요. 음력 날짜, 보이는 시각과 방향을 떠올려요.',
  note: '기록 기준: 45초 동안 맞힌 수 − 틀린 수예요. 클수록 좋아요.',
  better: 'high', fmt: (v) => v + '점',
  P: [['초승달', 3, '해 질 무렵 서쪽 하늘', '2~3일'], ['상현달', 7.5, '해 질 무렵 남쪽 하늘', '7~8일'], ['보름달', 15, '해 질 무렵 동쪽 하늘', '15일'], ['하현달', 22.5, '해 뜰 무렵 남쪽 하늘', '22~23일'], ['그믐달', 27, '해 뜰 무렵 동쪽 하늘', '27~28일']],
  ui() { return ''; }, bind() {},
  init() { this.sc = 0; this.ok = 0; this.bad = 0; this.clk = 0; this.fb = null; this.next(); let last = performance.now();
    loop(() => { const now = performance.now(); this.clk += Math.min(.05, (now - last) / 1000); last = now; if (!this.done && this.clk >= 45) { this.done = true; this.endT = this.clk; finish(this.sc, '맞힘 ' + this.ok + ' · 틀림 ' + this.bad); } this.draw(); if (this.done && this.clk - this.endT > 1) return false; }); },
  next() { let a; do { a = Math.floor(Math.random() * 5); } while (this.q && a === this.q.a && Math.random() < .8);
    const o = [a]; while (o.length < 4) { const k = Math.floor(Math.random() * 5); if (o.indexOf(k) < 0) o.push(k); } o.sort(() => Math.random() - .5); this.q = { a: a, o: o, ty: Math.floor(Math.random() * 3) }; },
  ph(d) { return (d - 1) / 29.53 * 6.2832; },
  tile(i) { const w = (W - 100) / 4; return { x: 40 + i * (w + 6.6), y: H * .42, w: w, h: H * .5 }; },
  down(e) { if (this.done || (this.fb && this.clk - this.fb.t < .9)) return; const p = pt(e); for (let i = 0; i < 4; i++) { const b = this.tile(i); if (p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h) { const good = this.q.o[i] === this.q.a; if (good) { this.ok++; this.sc++; } else { this.bad++; this.sc--; } this.fb = { t: this.clk, good: good, i: i, q: this.q }; this.next(); return; } } },
  draw() { const S = window.SA, t = this.clk || 0; cx.clearRect(0, 0, W, H); cx.fillStyle = '#05070f'; cx.fillRect(0, 0, W, H); if (S) S.stars(cx, W, H, t, 70, 106, 0);
    if (this.done) { text('수사 끝!', W / 2, H / 2, '#FFD60A', 50, 'center'); return; }
    const showFb = this.fb && this.clk - this.fb.t < .9, q = showFb ? this.fb.q : this.q, P = this.P[q.a];
    const qs = q.ty === 0 ? ['음력 ' + P[3] + ' 무렵의 달 모양은?', ''] : q.ty === 1 ? ['이 달의 이름은?', ''] : [P[2] + '에', '보이는 달 모양은?'];
    text(qs[0], W / 2, 70, '#fff', 34, 'center'); if (qs[1]) text(qs[1], W / 2, 116, '#fff', 34, 'center');
    if (q.ty === 1 && S) S.moon(cx, W / 2, H * .25, 56, this.ph(P[1]));
    for (let i = 0; i < 4; i++) { const b = this.tile(i), k = q.o[i]; cx.fillStyle = showFb && i === this.fb.i ? (this.fb.good ? 'rgba(48,209,88,.35)' : 'rgba(255,69,58,.35)') : showFb && k === q.a ? 'rgba(48,209,88,.25)' : 'rgba(44,44,50,.9)';
      cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 18); cx.fill();
      if (q.ty === 1) text(this.P[k][0], b.x + b.w / 2, b.y + b.h / 2 + 12, '#fff', 32, 'center'); else if (S) S.moon(cx, b.x + b.w / 2, b.y + b.h / 2, Math.min(b.w, b.h) * .33, this.ph(this.P[k][1])); }
    if (showFb) text(this.fb.good ? '정답!' : '아쉬워요!', W / 2, H * .38, this.fb.good ? '#30D158' : '#FF453A', 28, 'center');
    hud('<b>' + this.sc + '</b>점 · ' + Math.max(0, Math.ceil(45 - t)) + '초', '맞힘 ' + this.ok + ' · 틀림 ' + this.bad);
  } };
