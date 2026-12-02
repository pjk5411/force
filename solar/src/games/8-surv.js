/* ---------- 태양계 8차시 태양계 서바이벌 ----------
   단원 전체 OX. 왼쪽 = O, 오른쪽 = X. 목숨 3개, 제한 시간은 7초에서 점점 줄어 3초까지.
   기록 = 맞힌 개수 · 클수록 위 */
const S8 = { gate: true, id: 'surv', n: 8, title: '태양계 서바이벌', link: '8차시 일식과 월식 · 단원 정리',
  how: '태양계 단원 전체에서 문장이 나와요. 맞으면 왼쪽 O, 틀리면 오른쪽 X! 틀리거나 시간이 다 되면 목숨이 하나 줄어요. 목숨은 3개예요.',
  note: '기록 기준: 목숨 3개가 다 없어질 때까지 맞힌 개수예요. 클수록 좋아요.',
  better: 'high', fmt: (v) => v + '개',
  B: [['행성은 태양 둘레를 공전한다', 1], ['위성은 태양 둘레를 직접 공전한다', 0], ['혜성의 꼬리는 태양 반대쪽으로 생긴다', 1], ['목성은 지구형 행성이다', 0], ['화성은 지구형 행성이다', 1], ['목성형 행성은 모두 고리가 있다', 1],
    ['지구형 행성은 위성이 많다', 0], ['태양의 표면을 광구라고 한다', 1], ['흑점은 주위보다 온도가 높다', 0], ['흑점이 동쪽에서 서쪽으로 이동하는 것은 태양이 자전하기 때문이다', 1], ['쌀알 무늬는 광구 아래의 대류 때문에 생긴다', 1],
    ['코로나는 개기 일식 때 잘 볼 수 있다', 1], ['태양 활동이 활발하면 흑점 수가 줄어든다', 0], ['태양풍은 태양에서 나오는 입자의 흐름이다', 1], ['태양 활동이 활발하면 오로라가 자주 생긴다', 1],
    ['지구는 동쪽에서 서쪽으로 자전한다', 0], ['별은 1시간에 약 15°씩 일주 운동을 한다', 1], ['북쪽 하늘 별은 북극성을 중심으로 시계 방향으로 돈다', 0], ['태양은 별자리 사이를 하루에 약 1°씩 이동한다', 1],
    ['한밤중 남쪽 하늘에는 태양 쪽 별자리가 보인다', 0], ['달은 스스로 빛을 낸다', 0], ['상현달은 오른쪽 반이 밝다', 1], ['보름달은 음력 15일 무렵에 볼 수 있다', 1], ['그믐달은 저녁 서쪽 하늘에서 보인다', 0],
    ['일식은 달의 위상이 삭일 때 일어난다', 1], ['월식은 태양-달-지구 순서일 때 일어난다', 0], ['개기 월식 때 달은 붉게 보인다', 1], ['일식은 월식보다 넓은 지역에서 볼 수 있다', 0], ['달의 모양이 바뀌는 것은 지구 그림자 때문이다', 0]],
  ui() { return ''; }, bind() {},
  init() { this.sc = 0; this.life = 3; this.clk = 0; this.bag = []; this.fb = null; this.n = 0; this.next(); let last = performance.now();
    loop(() => { const now = performance.now(); this.clk += Math.min(.05, (now - last) / 1000); last = now; if (!this.done && !this.wait() && this.clk - this.qt > this.lim) this.res(false, true); this.draw(); if (this.done && this.clk - this.endT > 1.2) return false; }); },
  wait() { return this.fb && this.clk - this.fb.t < .9; },
  next() { if (!this.bag.length) this.bag = this.B.slice().sort(() => Math.random() - .5); const b = this.bag.pop(); this.cur = { s: b[0], a: b[1] }; this.lim = Math.max(3, 7 - this.n * .2); this.qt = this.clk + (this.fb ? .9 : 0); },
  res(good, late) { if (good) this.sc++; else this.life--; this.n++; this.fb = { t: this.clk, good: good, late: late, a: this.cur.a }; if (this.life <= 0) { this.done = true; this.endT = this.clk; finish(this.sc, '맞힌 개수 ' + this.sc + '개'); return; } this.next(); },
  down(e) { if (this.done || this.wait()) return; const p = pt(e); this.res((p.x < W / 2 ? 1 : 0) === this.cur.a, false); },
  draw() { const S = window.SA, t = this.clk || 0; cx.clearRect(0, 0, W, H); cx.fillStyle = '#05070f'; cx.fillRect(0, 0, W, H); if (S) S.stars(cx, W, H, t, 90, 117, 0);
    cx.fillStyle = 'rgba(48,209,88,.10)'; cx.fillRect(0, H * .45, W / 2, H * .55); cx.fillStyle = 'rgba(255,69,58,.10)'; cx.fillRect(W / 2, H * .45, W / 2, H * .55);
    text('O', W * .25, H * .82, '#30D158', 110, 'center'); text('X', W * .75, H * .82, '#FF453A', 110, 'center');
    
    if (this.done) { text('서바이벌 끝! ' + this.sc + '개', W / 2, H * .3, '#FFD60A', 46, 'center'); return; }
    if (this.wait()) { const f = this.fb; text(f.good ? '정답!' : f.late ? '시간 초과! 정답은 ' + (f.a ? 'O' : 'X') : '아쉬워요! 정답은 ' + (f.a ? 'O' : 'X'), W / 2, H * .25, f.good ? '#30D158' : '#FF453A', 36, 'center'); }
    else { const s = this.cur.s; cx.font = '700 32px system-ui'; if (cx.measureText(s).width > W - 80) { const m = Math.ceil(s.length / 2), k = s.lastIndexOf(' ', m) > 0 ? s.lastIndexOf(' ', m) : m; text(s.slice(0, k), W / 2, H * .2, '#fff', 32, 'center'); text(s.slice(k).trim(), W / 2, H * .2 + 46, '#fff', 32, 'center'); } else text(s, W / 2, H * .24, '#fff', 32, 'center');
      const r = Math.max(0, 1 - (this.clk - this.qt) / this.lim); cx.fillStyle = r > .35 ? '#FFD60A' : '#FF453A'; cx.fillRect(W * .15, H * .36, W * .7 * r, 10); }
    hud('<b>' + this.sc + '</b>개', '목숨 ' + '♥'.repeat(Math.max(0, this.life)) + '♡'.repeat(3 - Math.max(0, this.life)));
  } };
