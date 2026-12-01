/* ---------- 태양계 4차시 우주 기상 예보관 ----------
   예보 문장이 위에서 떨어진다. 맞는 문장이면 O, 틀린 문장이면 X. 45초, 점점 빨라짐.
   기록 = 맞힌 수 − 틀린 수(놓친 것도 틀림) · 클수록 위 */
const S4 = { gate: true, id: 'wx', n: 4, title: '우주 기상 예보관', link: '4차시 태양 활동과 지구',
  how: '예보 문장이 위에서 떨어져요. 과학적으로 맞는 문장이면 O, 틀린 문장이면 X를 바닥에 닿기 전에 눌러요. 45초 동안 점점 빨라져요.',
  note: '기록 기준: 맞힌 수 − 틀린 수(바닥에 떨어뜨린 것도 틀린 것)예요. 클수록 좋아요.',
  better: 'high', fmt: (v) => v + '점',
  B: [['흑점 수가 많아지면 태양 활동이 활발하다', 1], ['흑점 수가 많아지면 태양 활동이 약해진다', 0], ['태양 활동이 활발하면 오로라가 자주 생긴다', 1], ['태양 활동이 활발하면 오로라가 사라진다', 0],
    ['플레어의 빛은 약 8분 만에 지구에 온다', 1], ['코로나 물질은 8분 만에 지구에 온다', 0], ['코로나 물질은 2~3일 뒤 지구에 온다', 1], ['태양풍은 태양에서 나오는 입자의 흐름이다', 1],
    ['태양풍은 지구의 바람이 태양으로 부는 것이다', 0], ['태양 활동이 활발하면 인공위성이 고장 날 수 있다', 1], ['태양 활동이 활발하면 무선 통신이 더 잘 된다', 0],
    ['강한 태양풍 때문에 정전이 일어날 수 있다', 1], ['흑점 수는 약 11년 주기로 변한다', 1], ['흑점 수는 해마다 똑같다', 0], ['태양 활동이 활발하면 코로나가 커진다', 1],
    ['태양 활동이 활발하면 홍염과 플레어가 줄어든다', 0], ['오로라는 주로 고위도 지방에서 보인다', 1], ['오로라는 적도에서 가장 잘 보인다', 0],
    ['태양 폭발 때 북극 항로 비행기가 길을 돌아갈 수 있다', 1], ['태양 폭발의 영향은 지구에 오지 않는다', 0]],
  ui() { return '<button class="gb" data-r="o" style="min-width:180px;font-size:34px">O</button><button class="gb" data-r="x" style="min-width:180px;font-size:34px">X</button>'; },
  bind() { CTL.querySelector('[data-r=o]').onclick = () => this.ans(1); CTL.querySelector('[data-r=x]').onclick = () => this.ans(0); },
  init() { this.sc = 0; this.ok = 0; this.bad = 0; this.clk = 0; this.fx = []; this.bag = []; this.spawn(); let last = performance.now();
    loop(() => { const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.clk += dt; this.step(dt); this.draw(); if (this.done && this.clk - this.endT > 1) return false; }); },
  spawn() { if (!this.bag.length) this.bag = this.B.slice().sort(() => Math.random() - .5); const b = this.bag.pop(); this.cur = { s: b[0], a: b[1], y: 40 }; },
  sp() { return 55 + this.clk * 3.2; },
  step(dt) { if (this.done) return; if (this.clk >= 45) { this.done = true; this.endT = this.clk; finish(this.sc, '맞힘 ' + this.ok + ' · 틀림 ' + this.bad); return; }
    this.cur.y += this.sp() * dt; if (this.cur.y > H - 70) { this.res(false); } this.fx = this.fx.filter((f) => this.clk - f.t < .9); },
  ans(a) { if (this.done || !this.cur) return; this.res(a === this.cur.a); },
  res(good) { if (good) { this.ok++; this.sc++; } else { this.bad++; this.sc--; } this.fx.push({ t: this.clk, g: good, s: this.cur.s, y: this.cur.y, a: this.cur.a }); this.spawn(); },
  down(e) { const p = pt(e); this.ans(p.x < W / 2 ? 1 : 0); },
  draw() { const S = window.SA, t = this.clk || 0; cx.clearRect(0, 0, W, H); cx.fillStyle = '#02040a'; cx.fillRect(0, 0, W, H);
    if (S) { S.stars(cx, W, H, t, 90, 66, 0); S.sun(cx, -40, H / 2, 120, t, { noSpots: 1 }); }
    /* 바닥: 지구 대기와 오로라 */ const g = cx.createLinearGradient(0, H - 60, 0, H); g.addColorStop(0, 'rgba(70,255,140,0)'); g.addColorStop(1, 'rgba(70,255,140,' + (.25 + .1 * Math.sin(t * 3)) + ')'); cx.fillStyle = g; cx.fillRect(0, H - 60, W, 60);
    if (this.done) { text('예보 끝!', W / 2, H / 2, '#FFD60A', 50, 'center'); return; }
    const c = this.cur; if (c) { cx.font = '700 30px system-ui'; const w = Math.min(W - 120, cx.measureText(c.s).width + 60); cx.fillStyle = 'rgba(40,40,46,.95)'; cx.strokeStyle = '#FF9F0A'; cx.lineWidth = 3; cx.beginPath(); cx.roundRect(W / 2 - w / 2, c.y - 34, w, 64, 16); cx.fill(); cx.stroke(); text(c.s, W / 2, c.y + 10, '#fff', 30, 'center'); }
    this.fx.forEach((f) => { const k = (this.clk - f.t) / .9; cx.globalAlpha = 1 - k; text(f.g ? '정답!' : (f.a ? '맞는 문장이었어요' : '틀린 문장이었어요'), W / 2, f.y - 40 - k * 40, f.g ? '#30D158' : '#FF453A', 30, 'center'); cx.globalAlpha = 1; });
    text('화면 왼쪽 = O  ·  오른쪽 = X', W / 2, H - 20, '#a1a1a6', 20, 'center');
    hud('<b>' + this.sc + '</b>점 · ' + Math.max(0, Math.ceil(45 - t)) + '초', '맞힘 ' + this.ok + ' · 틀림 ' + this.bad);
  } };
