/* ---------- 태양계 2차시 탐사선 관제소 ----------
   탐사선이 행성으로 날아간다. 단서를 보고 지구형이면 「착륙」, 목성형이면 「대기 탐사」.
   10번 임무 · 틀리면 +5초 · 기록 = 걸린 시간 (짧을수록 위) · 결과를 보여 주는 동안은 시간이 멈춤 */
const LAND_C = {
  me: ['운석 구덩이가 많고 대기가 거의 없어요', '위성이 없고 반지름이 지구의 약 0.4배'],
  ve: ['두꺼운 이산화 탄소 대기 아래 뜨거운 암석 땅', '크기가 지구와 비슷하고 위성이 없어요'],
  ea: ['바다와 땅이 있는 행성', '위성 1개, 고리가 없어요'],
  ma: ['붉은 흙, 화산과 협곡이 있어요', '위성 2개, 고리가 없어요'],
  ju: ['줄무늬와 대적점, 위성이 아주 많아요', '질량이 지구의 약 300배, 주로 수소와 헬륨'],
  sa: ['뚜렷한 고리, 평균 밀도가 물보다 작아요', '위성이 200개가 넘어요'],
  ur: ['청록색, 누운 채로 자전해요', '희미한 고리, 반지름이 지구의 약 4배'],
  ne: ['푸른색, 대기에 큰 소용돌이(대흑점)', '희미한 고리, 반지름이 지구의 약 4배'] };
const S2 = { gate: true, id: 'land', n: 2, title: '탐사선 관제소', link: '2차시 행성 관측과 분류',
  how: '탐사선이 행성으로 날아가요. 단서를 보고 표면이 단단한 지구형 행성이면 「착륙」, 기체로 된 목성형 행성이면 「대기 탐사」를 눌러요. 이름이 숨겨진 행성도 있어요.',
  note: '기록 기준: 10번 임무를 마친 시간이에요. 틀리면 탐사선을 잃고 5초가 더해져요.',
  better: 'low', fmt: (v) => v.toFixed(1) + '초',
  ui() { return '<button class="gb" data-r="a">착륙 (지구형)</button><button class="gb" data-r="b">대기 탐사 (목성형)</button>'; },
  bind() { CTL.querySelector('[data-r=a]').onclick = () => this.pick(0); CTL.querySelector('[data-r=b]').onclick = () => this.pick(1); },
  init() {
    const ks = PL.map((p) => p.k), d = ks.slice().sort(() => Math.random() - .5); while (d.length < 10) d.push(ks[Math.floor(Math.random() * 8)]);
    this.deck = d.slice(0, 10).map((k) => ({ k: k, c: LAND_C[k][Math.floor(Math.random() * 2)], hide: Math.random() < .5 }));
    this.i = 0; this.t = 0; this.pen = 0; this.no = 0; this.fb = null; this.lock = false; this.clk = 0; this.inT = 0;
    let last = performance.now();
    loop(() => { const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.clk += dt; this.inT += dt; if (!this.lock && !this.done) this.t += dt; this.draw(); if (this.done && this.clk - this.endT > 1.5) return false; });
  },
  pick(ch) {
    if (this.done || this.lock || this.inT < .3) return; const q = this.deck[this.i], gas = PLK[q.k].t === '목성형', ok = (ch === 1) === gas;
    if (!ok) { this.pen += 5; this.no++; } this.fb = { ok: ok, ch: ch, t: this.clk }; this.lock = true;
    setTimeout(() => { this.fb = null; this.lock = false; this.i++; this.inT = 0;
      if (this.i >= 10) { this.done = true; this.endT = this.clk; finish(Math.round((this.t + this.pen) * 10) / 10, '걸린 시간 ' + this.t.toFixed(1) + '초 + 잃은 탐사선 ' + this.no + '대 × 5초'); } }, 1700);
  },
  draw() {
    const S = window.SA, t = this.clk || 0; cx.clearRect(0, 0, W, H); cx.fillStyle = '#000'; cx.fillRect(0, 0, W, H); if (S) S.stars(cx, W, H, t, 150, 5, t * 30);
    if (this.done) { text('임무 완료!', W / 2, H / 2 - 20, '#FFD60A', 56, 'center'); text('기록 ' + (this.t + this.pen).toFixed(1) + '초', W / 2, H / 2 + 40, '#fff', 34, 'center'); return; }
    const q = this.deck && this.deck[this.i]; if (!q || !S) return; const P = PLK[q.k], gas = P.t === '목성형', px = 840, py = 300, pr = gas ? 150 : 110;
    S.body(cx, q.k, px, py, pr, t, Math.PI * .95, { tilt: -.25, per: 10 });
    /* 탐사선: 왼쪽에서 날아옴 */
    const f = this.fb, u = Math.min(1, this.inT / 4), sx = 80 + u * (px - pr - 140), sy = 140 + u * 100;
    let qx = sx, qy = sy, show = true;
    if (f) { const v = this.clk - f.t;
      if (f.ok && f.ch === 0) { qx = sx + Math.min(1, v * 1.4) * (px - pr - 20 - sx) * .9; qy = sy + Math.min(1, v * 1.4) * (py - pr * .7 - sy); if (v > .7) { cx.fillStyle = 'rgba(210,170,130,' + Math.max(0, .6 - (v - .7)) + ')'; cx.beginPath(); cx.ellipse(qx + 10, qy + 14, 30 + v * 30, 8, -.5, 0, 6.2832); cx.fill(); } text('착륙 성공!', W / 2, 560, '#30D158', 34, 'center'); }
      else if (f.ok) { qx = sx + Math.min(1, v) * (px - sx - 40); qy = sy + Math.min(1, v) * (py - sy - 40); if (v > .8) show = false; text('대기 속 자료 수신!', W / 2, 560, '#30D158', 34, 'center'); }
      else { const k = Math.min(1, v * 1.5); qx = sx + k * (px - pr - sx); qy = sy + k * (py - sy - 30); if (v > .6) { show = false; S.glow(cx, qx, qy, 60, 'rgba(255,90,20,.8)'); }
        text(gas ? '앗! 목성형 행성은 착륙할 땅이 없어요 (+5초)' : '앗! 지구형 행성이에요. 착륙해야 해요 (+5초)', W / 2, 560, '#FF6A3D', 30, 'center'); } }
    if (show) { const g = cx.createLinearGradient(qx - 70, qy, qx, qy); g.addColorStop(0, 'rgba(255,160,60,0)'); g.addColorStop(1, 'rgba(255,190,90,.8)'); cx.fillStyle = g; cx.fillRect(qx - 70, qy - 3, 60, 6);
      cx.fillStyle = '#d8d8dc'; cx.beginPath(); cx.roundRect(qx - 14, qy - 9, 28, 18, 4); cx.fill(); cx.fillStyle = '#FFD60A'; cx.fillRect(qx - 40, qy - 2, 26, 4); cx.fillRect(qx + 14, qy - 2, 26, 4); }
    /* 단서 카드 */
    cx.fillStyle = 'rgba(28,28,30,.9)'; cx.beginPath(); cx.roundRect(40, 360, 540, 160, 20); cx.fill();
    text(q.hide ? '이름을 숨겼어요' : P.n, 64, 402, q.hide ? '#8e8e93' : '#FFD60A', 30); q.c.split(', ').forEach((l, k) => text(l + (k < q.c.split(', ').length - 1 ? ',' : ''), 64, 446 + k * 34, '#f5f5f7', 24));
    hud('<b>' + (this.t + this.pen).toFixed(1) + '초</b>', '임무 <b>' + Math.min(this.i + 1, 10) + '</b> / 10 · 잃은 탐사선 <b>' + this.no + '</b>');
  } };
