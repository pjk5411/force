/* ---------- 태양계 3차시 흑점 추적 ----------
   오늘 흑점 위치와 며칠 뒤를 보고, 그날 흑점이 있을 곳을 태양 위에 눌러 예상한다.
   흑점은 태양 자전으로 동(왼쪽)→서(오른쪽)로 이동, 위도가 높을수록 느림(13.7 − 2.4 sin²φ °/일)
   화면 x = R sin(경도) cos(위도) → 가장자리 가까이에서는 조금만 움직임
   5번 · 기록 = 평균 오차(태양 반지름의 %) · 작을수록 위 */
const S3 = { gate: true, id: 'spot', n: 3, title: '흑점 추적', link: '3차시 태양의 표면과 대기',
  how: '노란 원이 오늘 흑점이에요. 며칠 뒤 흑점이 어디에 있을지 태양 위를 눌러요. 흑점은 동쪽(왼쪽)에서 서쪽(오른쪽)으로 가고, 가장자리 가까이에서는 조금씩만 움직이는 것처럼 보여요.',
  note: '기록 기준: 5번의 평균 오차(태양 반지름을 100으로 했을 때)예요. 작을수록 좋아요.',
  better: 'low', fmt: (v) => v.toFixed(1),
  ui() { return ''; }, bind() {},
  init() { this.r = 0; this.errs = []; this.clk = 0; this.next(); let last = performance.now();
    loop(() => { const now = performance.now(); this.clk += Math.min(.05, (now - last) / 1000); last = now; this.draw(); if (this.done && this.clk - this.endT > 1) return false; }); },
  next() { const lat = (Math.random() < .5 ? -1 : 1) * (5 + Math.random() * 30), d = 3 + Math.floor(Math.random() * 7), rate = 13.7 - 2.4 * Math.pow(Math.sin(lat * Math.PI / 180), 2);
    let lon0 = -75 + Math.random() * 60; if (lon0 + rate * d > 78) lon0 = 78 - rate * d; this.q = { lat: lat, lon0: lon0, d: d, rate: rate }; this.guess = null; this.rev = -1; },
  P(lat, lon) { const cxs = 330, cys = 300, R = 250, la = lat * Math.PI / 180, lo = lon * Math.PI / 180; return { x: cxs + R * Math.sin(lo) * Math.cos(la), y: cys - R * Math.sin(la), z: Math.cos(lo) }; },
  down(e) { if (this.done || this.guess) return; const p = pt(e); if (Math.hypot(p.x - 330, p.y - 300) > 255) return; this.guess = p; this.rev = this.clk;
    const a = this.P(this.q.lat, this.q.lon0 + this.q.rate * this.q.d), err = Math.hypot(p.x - a.x, p.y - a.y) / 250 * 100; this.errs.push(err);
    setTimeout(() => { this.r++; if (this.r >= 5) { this.done = true; this.endT = this.clk; const v = Math.round(this.errs.reduce((s, x) => s + x, 0) / 5 * 10) / 10; finish(v, '평균 오차 ' + v.toFixed(1) + ' (5번)'); } else this.next(); }, 2600); },
  draw() { const S = window.SA, t = this.clk || 0; cx.clearRect(0, 0, W, H); cx.fillStyle = '#000'; cx.fillRect(0, 0, W, H);
    if (S) S.sun(cx, 330, 300, 250, t * .3, { noProm: 1, noSpots: 1 }); else { cx.fillStyle = '#FFB340'; cx.beginPath(); cx.arc(330, 300, 250, 0, 6.2832); cx.fill(); }
    text('동', 50, 306, '#fff', 26, 'center'); text('서', 610, 306, '#fff', 26, 'center');
    if (this.done) { text('추적 완료!', W / 2 + 120, H / 2, '#FFD60A', 46, 'center'); return; }
    const q = this.q; if (!q) return; const a = this.P(q.lat, q.lon0);
    cx.fillStyle = '#1d1208'; cx.beginPath(); cx.ellipse(a.x, a.y, 9 * a.z + 2, 9, 0, 0, 6.2832); cx.fill(); cx.strokeStyle = '#FFD60A'; cx.lineWidth = 3; cx.beginPath(); cx.arc(a.x, a.y, 18, 0, 6.2832); cx.stroke();
    text('오늘', a.x, a.y - 26, '#FFD60A', 20, 'center');
    cx.fillStyle = 'rgba(28,28,30,.9)'; cx.beginPath(); cx.roundRect(640, 150, 420, 200, 20); cx.fill();
    text((this.r + 1) + ' / 5번째', 670, 195, '#a1a1a6', 24); text(q.d + '일 뒤 흑점은 어디에?', 670, 250, '#fff', 34); text('태양 위를 눌러 예상해요', 670, 300, '#d1d1d6', 24);
    if (this.guess) { const v = Math.min(1, (this.clk - this.rev) / 1.4); for (let dd = 1; dd <= q.d * v; dd++) { const b = this.P(q.lat, q.lon0 + q.rate * dd); cx.fillStyle = 'rgba(100,210,255,.8)'; cx.beginPath(); cx.arc(b.x, b.y, 4, 0, 6.2832); cx.fill(); }
      const e = this.P(q.lat, q.lon0 + q.rate * q.d * v); cx.fillStyle = '#1d1208'; cx.beginPath(); cx.ellipse(e.x, e.y, 9 * e.z + 2, 9, 0, 0, 6.2832); cx.fill();
      cx.strokeStyle = '#FF453A'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(this.guess.x - 10, this.guess.y - 10); cx.lineTo(this.guess.x + 10, this.guess.y + 10); cx.moveTo(this.guess.x + 10, this.guess.y - 10); cx.lineTo(this.guess.x - 10, this.guess.y + 10); cx.stroke();
      if (v >= 1) text('오차 ' + this.errs[this.errs.length - 1].toFixed(1), 670, 400, '#30D158', 32); }
    hud('<b>' + (this.errs.length ? (this.errs.reduce((s, x) => s + x, 0) / this.errs.length).toFixed(1) : '-') + '</b>', '평균 오차');
  } };
