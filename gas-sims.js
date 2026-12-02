// 기체의 성질 단원 · 학생 기기에서 직접 조작하는 시뮬레이션
// 각 함수는 (문항, 그릴 곳, 지난번 답)을 받아서 화면을 그리고, 「제출」 때 보낼 값을 돌려주는 함수를 돌려줍니다.
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const R = '#d93025', B = '#1a73e8', G = '#1e8e3e', O = '#FF9F0A', GR = '#5f6368';
function mission(it) { return '<div class="mission">미션 : ' + esc(it.target.text) + '</div>'; }
function slider(id, label, min, max, step) {
  return '<div class="ro"><span>' + label + '</span><span id="' + id + 'O"></span></div><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '">';
}
function arrow(x1, y1, x2, y2, c, w) {
  const L = Math.hypot(x2 - x1, y2 - y1); if (L < 4) return '';
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(16, L * .6), bx = x2 - ux * h, by = y2 - uy * h;
  return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + bx + '" y2="' + by + '" stroke="' + c + '" stroke-width="' + (w || 6) + '" stroke-linecap="round"/>' +
    '<polygon points="' + x2 + ',' + y2 + ' ' + (bx - uy * 10) + ',' + (by + ux * 10) + ' ' + (bx + uy * 10) + ',' + (by - ux * 10) + '" fill="' + c + '"/>';
}
function text(x, y, t, c, s, a) { return '<text x="' + x + '" y="' + y + '" fill="' + (c || '#1d1d1f') + '" font-size="' + (s || 22) + '" font-weight="700" text-anchor="' + (a || 'middle') + '">' + t + '</text>'; }
function chips(name, opts, cur) {
  return '<div class="row" style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">' + opts.map((o) => '<button class="chip' + (o === cur ? ' sel' : '') + '" data-g="' + name + '" data-o="' + esc(o) + '">' + esc(o) + '</button>').join('') + '</div>';
}
/* 장면이 화면에 있는 동안만 도는 애니메이션 */
function anim(el, fn) { let rf = 0; const loop = (t) => { if (!el.isConnected) return; fn(t); rf = requestAnimationFrame(loop); }; rf = requestAnimationFrame(loop); }
/* 상자 속 입자 (그림용) */
function box(n, sp) { return Array.from({ length: n }, () => ({ x: Math.random(), y: Math.random(), a: Math.random() * 6.283, k: .7 + Math.random() * .6 })); }
function moveBox(ps, w, h, sp) { ps.forEach((p) => { p.x += Math.cos(p.a) * sp * p.k / w; p.y += Math.sin(p.a) * sp * p.k / h; if (p.x < 0 || p.x > 1) { p.x = Math.max(0, Math.min(1, p.x)); p.a = Math.PI - p.a; } if (p.y < 0 || p.y > 1) { p.y = Math.max(0, Math.min(1, p.y)); p.a = -p.a; } }); }

/* 1차시 · 스펀지와 벽돌 */
function simPress(it, el, prev) {
  const st = { n: prev ? prev.n : 1, or: prev ? prev.or : '눕히기' };
  el.innerHTML = mission(it) + '<div class="sim" style="margin-top:12px"><svg id="sv" viewBox="0 0 600 360"></svg></div>' +
    '<div class="ro" style="margin-top:8px"><span>벽돌 개수</span></div>' + chips('n', ['1개', '2개', '3개'], st.n + '개') +
    '<div class="ro" style="margin-top:8px"><span>놓는 방법</span></div>' + chips('or', ['눕히기', '세우기'], st.or) +
    '<div class="card" style="padding:12px 16px;margin-top:12px;background:#f5f5f7" id="res"></div>';
  const sv = el.querySelector('#sv'); let d = 0;
  const tgt = () => Math.min(80, 10 * st.n * (st.or === '세우기' ? 2.6 : 1));
  anim(el, () => {
    d += (tgt() - d) * .12; const up = st.or === '세우기', w = up ? 90 : 240, h = up ? 110 : 50, top = 250 + d, cx = 300;
    let s = '<rect x="80" y="250" width="440" height="90" rx="10" fill="#FFE27A"/>';
    s += '<path d="M' + (cx - w / 2 - 30) + ' 250 Q' + (cx - w / 2) + ' 250 ' + (cx - w / 2) + ' ' + top + ' H' + (cx + w / 2) + ' Q' + (cx + w / 2) + ' 250 ' + (cx + w / 2 + 30) + ' 250 V255 H' + (cx - w / 2 - 30) + 'z" fill="#f5f5f7"/>';
    for (let i = 0; i < st.n; i++) s += '<rect x="' + (cx - w / 2) + '" y="' + (top - h * (i + 1)) + '" width="' + w + '" height="' + h + '" rx="5" fill="#C8553D" stroke="#8c3a28" stroke-width="3"/>';
    s += '<rect x="' + (cx - w / 2) + '" y="' + (top - 3) + '" width="' + w + '" height="6" fill="#1a73e8"/>';
    s += text(470, 40, '깊이 ' + (d / 10).toFixed(1) + ' cm', R, 26) + text(130, 40, '누르는 힘 ×' + st.n, B, 22, 'start');
    sv.innerHTML = s;
  });
  function res() { el.querySelector('#res').innerHTML = '누르는 힘 : 벽돌 <b>' + st.n + '개</b>의 무게 · 닿는 면적 : <b>' + (st.or === '세우기' ? '좁다' : '넓다') + '</b><br><span class="mute small">파란 선 = 스펀지에 닿는 면</span>'; }
  el.addEventListener('click', (e) => { const b = e.target.closest('.chip'); if (!b) return; if (b.dataset.g === 'n') st.n = parseInt(b.dataset.o, 10); else st.or = b.dataset.o;
    el.querySelectorAll('.chip[data-g="' + b.dataset.g + '"]').forEach((x) => x.classList.toggle('sel', x === b)); res(); });
  res();
  return () => ({ n: st.n, or: st.or });
}

/* 2차시 · 가상 압력 센서 : 손으로 쥐지 않은 그래프(파랑)와 쥔 그래프(빨강)를 따로 그려 비교 */
function simBoyle(it, el, prev) {
  const st = { V: 20, Vd: 20, recs: prev && prev.recs ? prev.recs.slice() : [], warm: false, T: 20 };
  el.innerHTML = mission(it) + '<div class="sim" style="margin-top:12px"><svg id="sv" viewBox="0 0 600 290"></svg></div>' +
    '<div class="row" style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button class="chip" id="bm">피스톤 밀기 (−1 mL)</button><button class="chip" id="bp">당기기 (+1 mL)</button><button class="chip" id="bw">주사기 손으로 감싸 쥐기</button></div>' +
    '<div class="row" style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button class="chip sel" id="rec">이 값 기록하기</button><button class="chip" id="clr">기록 모두 지우기</button></div>' +
    '<div class="sim" style="margin-top:12px"><svg id="gr" viewBox="0 0 600 360"></svg></div><div id="tb" class="small" style="margin-top:8px"></div>';
  const sv = el.querySelector('#sv'), gr = el.querySelector('#gr'), tb = el.querySelector('#tb');
  /* 센서 값 : 보일 법칙 P = 20/V (온도 일정). 손으로 쥐면 기체 온도가 올라 같은 부피에서도 압력이 커짐 */
  const P = () => (20 / st.Vd) * ((st.T + 273) / 293);
  let shown = P();
  const ps = box(16);
  function draw() {
    /* 몸통·눈금·날개는 고정, 피스톤(고무 헤드 + 막대 + 누름판)은 한 덩어리로 같은 만큼 움직임 */
    st.Vd += (st.V - st.Vd) * .2; if (Math.abs(st.V - st.Vd) < .01) st.Vd = st.V;
    const x0 = 60, mlpx = 12, BW = 21 * mlpx, RL = BW + 10, xp = x0 + st.Vd * mlpx, s = [];
    s.push(text(300, 28, '주사기 속 공기 ' + st.V + ' mL', B, 24));
    s.push('<rect x="' + x0 + '" y="70" width="' + BW + '" height="90" rx="8" fill="#f1f6fb" stroke="#8e8e93" stroke-width="3"/>');
    for (let v = 0; v <= 20; v++) s.push('<line x1="' + (x0 + v * mlpx) + '" y1="70" x2="' + (x0 + v * mlpx) + '" y2="' + (v % 5 ? 80 : 88) + '" stroke="' + GR + '" stroke-width="2"/>' + (v % 5 || v === 0 ? '' : text(x0 + v * mlpx, 60, v, GR, 14)));
    moveBox(ps, xp - x0 - 20, 66, 2.2 * Math.sqrt((st.T + 273) / 293));
    ps.forEach((p) => s.push('<circle cx="' + (x0 + 10 + (xp - x0 - 20) * p.x).toFixed(1) + '" cy="' + (82 + 66 * p.y).toFixed(1) + '" r="6" fill="' + B + '" opacity=".75"/>'));
    s.push('<g><rect x="' + xp + '" y="72" width="10" height="86" rx="3" fill="' + O + '"/><rect x="' + (xp + 10) + '" y="108" width="' + RL + '" height="12" fill="#FFB340"/><rect x="' + (xp + 10 + RL) + '" y="64" width="12" height="100" rx="4" fill="' + O + '"/></g>');
    s.push('<rect x="' + (x0 + BW) + '" y="56" width="8" height="118" rx="3" fill="#8e8e93"/>');
    s.push('<line x1="' + xp + '" y1="44" x2="' + xp + '" y2="70" stroke="' + R + '" stroke-width="3"/>');
    s.push('<rect x="20" y="102" width="40" height="24" fill="' + GR + '"/><rect x="0" y="180" width="200" height="90" rx="12" fill="#1d1d1f"/>' + text(100, 208, '압력 센서', '#a1a1a6', 16) + '<line x1="40" y1="126" x2="40" y2="180" stroke="' + GR + '" stroke-width="5"/>');
    s.push(text(100, 252, shown.toFixed(2) + ' 기압', '#30d158', 30));
    if (st.warm) s.push('<ellipse cx="' + (x0 + 110) + '" cy="115" rx="100" ry="56" fill="#F2C49B" opacity=".6"/>' + text(400, 215, '손으로 감싸 쥐는 중', R, 18));
    s.push(text(400, 252, '주사기 속 기체 온도 ' + st.T.toFixed(1) + ' °C', st.T > 21 ? R : GR, 18));
    sv.innerHTML = s.join('');
  }
  function graph() {
    const ox = 70, oy = 300, sx = 60, sy = 300, s = [];
    s.push('<path d="M' + ox + ' 40 V' + oy + ' H575" fill="none" stroke="' + GR + '" stroke-width="3"/>' + text(585, 352, '부피(mL)', GR, 16, 'end') + text(40, 26, '압력(기압)', GR, 16, 'start'));
    for (let v = 12; v <= 20; v++) s.push(text(ox + (v - 12) * sx, oy + 22, v, GR, 14));
    for (let p = 1; p <= 1.81; p += .2) s.push('<line x1="' + (ox - 6) + '" y1="' + (oy - (p - 1) * sy) + '" x2="' + ox + '" y2="' + (oy - (p - 1) * sy) + '" stroke="' + GR + '"/>' + text(ox - 10, oy - (p - 1) * sy + 5, p.toFixed(1), GR, 14, 'end'));
    [[0, B], [1, R]].forEach(([f, c]) => {
      const pts = st.recs.filter((r) => r[2] === f).sort((a, b) => a[0] - b[0]);
      const xy = (r) => (ox + (r[0] - 12) * sx) + ',' + (oy - (Math.min(1.85, r[1]) - 1) * sy);
      if (pts.length > 1) s.push('<polyline points="' + pts.map(xy).join(' ') + '" fill="none" stroke="' + c + '" stroke-width="3"' + (f ? ' stroke-dasharray="8 5"' : '') + '/>');
      pts.forEach((r) => { const [x, y] = xy(r).split(','); s.push(f ? '<rect x="' + (x - 7) + '" y="' + (y - 7) + '" width="14" height="14" fill="' + c + '"/>' : '<circle cx="' + x + '" cy="' + y + '" r="8" fill="' + c + '"/>'); });
    });
    s.push('<circle cx="380" cy="60" r="7" fill="' + B + '"/>' + text(394, 66, '손으로 쥐지 않음', B, 16, 'start') + '<rect x="373" y="80" width="14" height="14" fill="' + R + '"/>' + text(394, 93, '손으로 쥐고 잼', R, 16, 'start'));
    gr.innerHTML = s.join('');
    const row = (f) => st.recs.filter((r) => r[2] === f).sort((a, b) => b[0] - a[0]).map((r) => r[0] + ' → ' + r[1].toFixed(2)).join(' · ');
    const a = row(0), b = row(1);
    tb.innerHTML = a || b ? (a ? '<b style="color:' + B + '">쥐지 않음</b> ' + a + '<br>' : '') + (b ? '<b style="color:' + R + '">손으로 쥠</b> ' + b : '') : '<span class="mute">「이 값 기록하기」를 누르면 그래프에 점이 찍혀요. 손으로 쥐고 기록한 값은 빨간 그래프로 따로 그려져요.</span>';
  }
  anim(el, () => { const goal = st.warm ? 33 : 20; st.T += (goal - st.T) * (st.warm ? .012 : .03); shown += (P() + (Math.random() - .5) * .006 - shown) * .2; draw(); });
  el.querySelector('#bm').onclick = () => { st.V = Math.max(12, st.V - 1); };
  el.querySelector('#bp').onclick = () => { st.V = Math.min(20, st.V + 1); };
  el.querySelector('#bw').onclick = (e) => { st.warm = !st.warm; e.target.classList.toggle('sel', st.warm); e.target.textContent = st.warm ? '손 떼기' : '주사기 손으로 감싸 쥐기'; };
  el.querySelector('#rec').onclick = () => { const f = st.T > 21 ? 1 : 0; st.recs = st.recs.filter((r) => !(r[0] === st.V && r[2] === f)); st.recs.push([st.V, Math.round(shown * 100) / 100, f]); graph(); };
  el.querySelector('#clr').onclick = () => { st.recs = []; graph(); };
  graph();
  return () => ({ recs: st.recs });
}

/* 3차시 · 추를 올려 압력 높이기 : 바깥 압력 = 1 + 추 수(기압), 부피 = 20 / 압력 */
function simWeights(it, el, prev) {
  const st = { w: prev ? prev.w : 0 }; let V = 20 / (1 + st.w);
  const ps = box(14);
  el.innerHTML = mission(it) + '<div class="sim" style="margin-top:12px"><svg id="sv" viewBox="0 0 600 400"></svg></div>' +
    '<div class="row" style="display:flex;gap:8px;margin-top:10px"><button class="chip" id="wm">추 내리기</button><button class="chip sel" id="wp">추 올리기</button></div>' +
    '<div class="card" style="padding:12px 16px;margin-top:12px;background:#f5f5f7" id="res"></div>';
  const sv = el.querySelector('#sv');
  anim(el, () => {
    const tgt = 20 / (1 + st.w); V += (tgt - V) * .08;
    const x0 = 160, w = 180, yb = 370, pxml = 14, top = yb - V * pxml, s = [];
    s.push('<rect x="' + x0 + '" y="' + (yb - 20 * pxml - 20) + '" width="' + w + '" height="' + (20 * pxml + 20) + '" fill="#f1f6fb" stroke="#8e8e93" stroke-width="3"/>');
    for (let v = 0; v <= 20; v += 5) s.push('<line x1="' + (x0 + w) + '" y1="' + (yb - v * pxml) + '" x2="' + (x0 + w + 14) + '" y2="' + (yb - v * pxml) + '" stroke="' + GR + '" stroke-width="2"/>' + text(x0 + w + 20, yb - v * pxml + 6, v, GR, 15, 'start'));
    moveBox(ps, w - 20, yb - top - 20, 2.2);
    ps.forEach((p) => s.push('<circle cx="' + (x0 + 10 + (w - 20) * p.x).toFixed(1) + '" cy="' + (top + 10 + (yb - top - 20) * p.y).toFixed(1) + '" r="7" fill="' + B + '"/>'));
    s.push('<rect x="' + x0 + '" y="' + (top - 12) + '" width="' + w + '" height="12" fill="' + O + '"/>');
    for (let i = 0; i < st.w; i++) s.push('<rect x="' + (x0 + 40) + '" y="' + (top - 12 - 30 * (i + 1)) + '" width="' + (w - 80) + '" height="28" rx="5" fill="#8e8e93" stroke="#5f6368" stroke-width="2"/>' + text(x0 + w / 2, top - 12 - 30 * i - 8, '추', '#fff', 16));
    s.push(text(470, 60, '추 ' + st.w + '개', '#1d1d1f', 26) + text(470, 100, '압력 ' + (1 + st.w) + ' 기압', R, 24) + text(470, 140, '부피 ' + V.toFixed(1) + ' mL', B, 24));
    sv.innerHTML = s.join('');
  });
  const res = () => { el.querySelector('#res').innerHTML = '압력 <b>' + (1 + st.w) + '배</b> → 부피 <b>' + (st.w ? '1/' + (1 + st.w) : '처음 그대로') + '</b><br><span class="mute small">추 1개를 올릴 때마다 기체가 받는 압력이 1기압씩 커진다고 해요. 온도는 일정해요.</span>'; };
  el.querySelector('#wm').onclick = () => { st.w = Math.max(0, st.w - 1); res(); };
  el.querySelector('#wp').onclick = () => { st.w = Math.min(4, st.w + 1); res(); };
  res();
  return () => ({ w: st.w });
}

/* 4차시 · 바닷속 공기 방울 : 수심 10 m마다 물의 압력 1기압 증가, 온도 일정 → 부피 ∝ 1/압력 */
function simBubble(it, el, prev) {
  const st = { d: prev ? prev.d : 5 }; let y = 1, run = false, best = null;
  el.innerHTML = mission(it) + '<div class="sim" style="margin-top:12px"><svg id="sv" viewBox="0 0 600 440"></svg></div>' +
    slider('sd', '공기 방울이 출발하는 깊이', 0, 30, 5) + '<div class="row" style="display:flex;gap:8px;margin-top:10px"><button class="chip sel" id="go">공기 방울 내보내기</button></div>' +
    '<div class="card" style="padding:12px 16px;margin-top:12px;background:#f5f5f7" id="res"></div>';
  const sv = el.querySelector('#sv'), sd = el.querySelector('#sd'); sd.value = st.d;
  const top = 50, bot = 420, depthAt = (u) => st.d * u; /* u: 0 수면 ~ 1 출발 깊이 */
  anim(el, () => {
    if (run) { y = Math.max(0, y - .006); if (y === 0) { run = false; best = 1 + st.d / 10; res(); } }
    const s = ['<rect x="0" y="' + top + '" width="600" height="' + (bot - top) + '" fill="#4fa3d9"/><rect x="0" y="0" width="600" height="' + top + '" fill="#e8f4fb"/>'];
    for (let m = 0; m <= 30; m += 10) { const yy = top + (bot - top) * m / 30; s.push('<line x1="0" y1="' + yy + '" x2="30" y2="' + yy + '" stroke="#fff" stroke-width="2"/>' + text(36, yy + 6, m + ' m', '#fff', 15, 'start')); }
    const sy = top + (bot - top) * st.d / 30;
    s.push('<ellipse cx="480" cy="' + sy + '" rx="34" ry="16" fill="#1d1d1f"/><circle cx="444" cy="' + (sy - 4) + '" r="13" fill="#F2C49B"/><rect x="432" y="' + (sy - 12) + '" width="22" height="9" rx="3" fill="#64D2FF"/>');
    const dd = depthAt(y), P = 1 + dd / 10, V = (1 + st.d / 10) / P, r = 12 * Math.cbrt(V), by = top + (bot - top) * dd / 30;
    s.push('<circle cx="390" cy="' + by + '" r="' + r + '" fill="rgba(255,255,255,.35)" stroke="#fff" stroke-width="3"/>');
    s.push(text(250, 30, '물의 압력 ' + P.toFixed(1) + ' 기압 · 공기 방울 부피 ×' + V.toFixed(2), '#1d1d1f', 20));
    sv.innerHTML = s.join('');
  });
  function res() { el.querySelector('#sdO').textContent = st.d + ' m';
    el.querySelector('#res').innerHTML = best ? '수면에 도착! 부피가 출발할 때의 <b>' + best.toFixed(1) + '배</b>가 되었어요.<br><span class="mute small">수심 10 m마다 물이 누르는 압력이 약 1기압씩 커져요. 온도는 같다고 해요.</span>' : '<span class="mute">깊이를 정하고 공기 방울을 내보내 보세요.</span>'; }
  sd.oninput = () => { st.d = +sd.value; y = 1; run = false; best = null; res(); };
  el.querySelector('#go').onclick = () => { y = 1; best = null; run = true; res(); };
  res();
  return () => ({ d: st.d, k: best });
}

/* 6차시 · 탐구 1 : 끝을 막은 주사기를 뜨거운 물과 얼음물에. 피스톤은 기체가 데워지거나 식는 만큼 천천히 움직임 */
function simHotCold(it, el, prev) {
  const st = { hot: prev ? prev.hot : null, ice: prev ? prev.ice : null, w: 'room' };
  const TW = { room: 20, hot: 70, ice: 0 }; let T = 20;
  const ps = box(14);
  el.innerHTML = mission(it) + '<div class="sim" style="margin-top:12px"><svg id="sv" viewBox="0 0 600 420"></svg></div>' +
    chips('w', ['실온', '뜨거운 물 (70 °C)', '얼음물 (0 °C)'], '실온') +
    '<div class="row" style="display:flex;gap:8px;margin-top:10px"><button class="chip sel" id="rec">지금 피스톤 위치 기록</button></div>' +
    '<div class="card" style="padding:12px 16px;margin-top:12px;background:#f5f5f7" id="res"></div>';
  const sv = el.querySelector('#sv');
  const V = () => 10 * (T + 273) / 293;
  anim(el, () => {
    T += (TW[st.w] - T) * .012; const v = V(), x0 = 230, w = 140, yb = 330, pxml = 22, top = yb - v * pxml, s = [];
    const wc = st.w === 'hot' ? '#ff8a65' : st.w === 'ice' ? '#b3e5fc' : '#e3f2fd';
    s.push('<rect x="150" y="200" width="300" height="200" rx="14" fill="' + wc + '" opacity=".8" stroke="#90a4ae" stroke-width="3"/>');
    if (st.w === 'ice') for (let i = 0; i < 6; i++) s.push('<rect x="' + (170 + i * 45) + '" y="' + (220 + (i % 2) * 20) + '" width="30" height="26" rx="5" fill="#fff" opacity=".9"/>');
    if (st.w === 'hot') for (let i = 0; i < 5; i++) s.push('<path d="M' + (180 + i * 55) + ' 195 q10 -20 0 -40" stroke="#ff7043" stroke-width="3" fill="none" opacity=".6"/>');
    s.push('<rect x="' + x0 + '" y="' + (yb - 14 * pxml) + '" width="' + w + '" height="' + (14 * pxml) + '" fill="rgba(255,255,255,.55)" stroke="#8e8e93" stroke-width="3"/><rect x="' + (x0 + w / 2 - 8) + '" y="' + yb + '" width="16" height="20" fill="#5f6368"/>');
    for (let m = 8; m <= 13; m++) s.push('<line x1="' + (x0 + w) + '" y1="' + (yb - m * pxml) + '" x2="' + (x0 + w + 12) + '" y2="' + (yb - m * pxml) + '" stroke="' + GR + '" stroke-width="2"/>' + text(x0 + w + 18, yb - m * pxml + 6, m, GR, 14, 'start'));
    moveBox(ps, w - 20, yb - top - 20, 1.6 * Math.sqrt((T + 273) / 293));
    ps.forEach((p) => s.push('<circle cx="' + (x0 + 10 + (w - 20) * p.x).toFixed(1) + '" cy="' + (top + 10 + (yb - top - 20) * p.y).toFixed(1) + '" r="6" fill="' + B + '"/>'));
    s.push('<rect x="' + x0 + '" y="' + (top - 10) + '" width="' + w + '" height="10" fill="' + O + '"/><rect x="' + (x0 + w / 2 - 6) + '" y="' + (top - 70) + '" width="12" height="60" fill="' + O + '"/>');
    s.push(text(110, 60, '기체 온도 ' + T.toFixed(0) + ' °C', T > 25 ? R : T < 15 ? B : GR, 22) + text(110, 92, '부피 ' + v.toFixed(1) + ' mL', '#1d1d1f', 22));
    sv.innerHTML = s.join('');
  });
  function res() { const f = (v) => (v == null ? '아직 안 함' : v.toFixed(1) + ' mL');
    el.querySelector('#res').innerHTML = '처음(실온) 10.0 mL · 뜨거운 물 <b style="color:' + R + '">' + f(st.hot) + '</b> · 얼음물 <b style="color:' + B + '">' + f(st.ice) + '</b><br><span class="mute small">물에 넣자마자 바로 움직이지 않아요. 기체가 데워지거나 식을 때까지 기다렸다가 기록해요.</span>'; }
  el.addEventListener('click', (e) => { const b = e.target.closest('.chip[data-g="w"]'); if (!b) return; st.w = { '실온': 'room', '뜨거운 물 (70 °C)': 'hot', '얼음물 (0 °C)': 'ice' }[b.dataset.o]; el.querySelectorAll('.chip[data-g="w"]').forEach((x) => x.classList.toggle('sel', x === b)); });
  el.querySelector('#rec').onclick = () => { if (st.w === 'room') return; if (Math.abs(T - TW[st.w]) > 3) { el.querySelector('#res').innerHTML = '<b style="color:' + R + '">아직 기체 온도가 변하는 중이에요. 피스톤이 멈출 때까지 기다려요.</b>'; return; } st[st.w] = Math.round(V() * 10) / 10; res(); };
  res();
  return () => ({ hot: st.hot, ice: st.ice });
}

/* 6차시 · 탐구 2 : 자료로 그래프 그리기 (압력 일정) */
const CH_T = [20, 30, 40, 50, 60, 70, 80], CH_V = [27.2, 28.1, 29.1, 30.0, 30.9, 31.8, 32.8];
function simCharles(it, el, prev) {
  const st = { pts: prev && prev.pts ? prev.pts.slice() : [] };
  el.innerHTML = mission(it) + '<div class="row" style="display:flex;gap:6px;margin-top:10px;flex-wrap:wrap" id="tbl"></div>' +
    '<div class="sim" style="margin-top:12px"><svg id="gr" viewBox="0 0 600 380"></svg></div><div class="card" style="padding:12px 16px;margin-top:12px;background:#f5f5f7" id="res"></div>';
  const gr = el.querySelector('#gr'), tbl = el.querySelector('#tbl');
  function draw() {
    tbl.innerHTML = CH_T.map((t, i) => '<button class="chip' + (st.pts.includes(i) ? ' sel' : '') + '" data-i="' + i + '">' + t + ' °C · ' + CH_V[i] + ' mL</button>').join('');
    const ox = 80, oy = 330, sx = 7, sy = 40, s = [];
    s.push('<path d="M' + ox + ' 30 V' + oy + ' H580" fill="none" stroke="' + GR + '" stroke-width="3"/>' + text(560, 366, '온도(°C)', GR, 16) + text(30, 22, '부피(mL)', GR, 16, 'start'));
    for (let t = 0; t <= 90; t += 10) s.push(text(ox + t * 5.5, oy + 22, t, GR, 14));
    for (let v = 26; v <= 33; v++) s.push('<line x1="' + (ox - 6) + '" y1="' + (oy - (v - 26) * sy) + '" x2="' + ox + '" y2="' + (oy - (v - 26) * sy) + '" stroke="' + GR + '"/>' + text(ox - 10, oy - (v - 26) * sy + 5, v, GR, 14, 'end'));
    s.push('<path d="M' + (ox - 12) + ' ' + (oy - 8) + ' l8 -6 l8 6" stroke="' + GR + '" fill="none" stroke-width="2"/>');
    const xy = (i) => [ox + CH_T[i] * 5.5, oy - (CH_V[i] - 26) * sy];
    if (st.pts.length >= 7) { const a = xy(0), b = xy(6); s.push('<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="' + R + '" stroke-width="3"/>'); }
    st.pts.forEach((i) => { const p = xy(i); s.push('<circle cx="' + p[0] + '" cy="' + p[1] + '" r="8" fill="' + B + '"/>'); });
    gr.innerHTML = s.join('');
    el.querySelector('#res').innerHTML = st.pts.length >= 7 ? '점들이 거의 <b>한 직선</b> 위에 있어요. 온도가 10 °C 오를 때마다 부피가 약 <b>0.9 mL씩</b> 늘어나요.<br><span class="mute small">세로축은 26 mL부터 그렸어요(물결 표시).</span>' : '<span class="mute">표의 값을 눌러 점을 찍어 보세요. (' + st.pts.length + ' / 7)</span>';
  }
  tbl.addEventListener('click', (e) => { const b = e.target.closest('.chip'); if (!b) return; const i = +b.dataset.i; if (!st.pts.includes(i)) st.pts.push(i); draw(); });
  draw();
  return () => ({ pts: st.pts });
}

/* 7차시 · 온도와 입자 운동 : 압력 일정, 부피 ∝ 절대 온도, 빠르기 ∝ √절대 온도 */
function simTemp(it, el, prev) {
  const st = { T: prev ? prev.T : 20 }; let V = 1;
  const ps = box(16);
  el.innerHTML = mission(it) + '<div class="sim" style="margin-top:12px"><svg id="sv" viewBox="0 0 600 400"></svg></div>' + slider('sT', '기체의 온도', 0, 100, 10) +
    '<div class="card" style="padding:12px 16px;margin-top:12px;background:#f5f5f7" id="res"></div>';
  const sv = el.querySelector('#sv'), sT = el.querySelector('#sT'); sT.value = st.T;
  anim(el, () => {
    const tgt = (st.T + 273) / 293; V += (tgt - V) * .06;
    const x0 = 180, w = 200, yb = 380, h = 220 * V, top = yb - h, sp = 2.6 * Math.sqrt((st.T + 273) / 293), s = [];
    s.push('<rect x="' + x0 + '" y="80" width="' + w + '" height="300" fill="#f1f6fb" stroke="#8e8e93" stroke-width="3"/>');
    moveBox(ps, w - 20, h - 20, sp);
    const u = st.T / 100, col = 'rgb(' + Math.round(26 + 200 * u) + ',' + Math.round(115 - 60 * u) + ',' + Math.round(232 - 200 * u) + ')';
    ps.forEach((p) => { const X = x0 + 10 + (w - 20) * p.x, Y = top + 10 + (h - 20) * p.y, L = 6 + sp * 5 * p.k; s.push('<circle cx="' + X.toFixed(1) + '" cy="' + Y.toFixed(1) + '" r="7" fill="' + col + '"/>' + arrow(X + Math.cos(p.a) * 7, Y + Math.sin(p.a) * 7, X + Math.cos(p.a) * (7 + L), Y + Math.sin(p.a) * (7 + L), col, 3)); });
    s.push('<rect x="' + x0 + '" y="' + (top - 12) + '" width="' + w + '" height="12" fill="' + O + '"/>');
    s.push('<line x1="' + (x0 - 20) + '" y1="' + (yb - 220) + '" x2="' + (x0 + w + 20) + '" y2="' + (yb - 220) + '" stroke="' + GR + '" stroke-dasharray="6 5" stroke-width="2"/>' + text(x0 + w + 26, yb - 214, '20 °C 높이', GR, 15, 'start'));
    s.push(text(480, 60, st.T + ' °C', st.T > 20 ? R : B, 30) + text(100, 60, '부피 ×' + V.toFixed(2), '#1d1d1f', 22));
    sv.innerHTML = s.join('');
  });
  const res = () => { el.querySelector('#sTO').textContent = st.T + ' °C'; el.querySelector('#res').innerHTML = '화살표 길이 = 입자 운동의 빠르기 · 입자 개수 <b>16개 그대로</b> · 입자 크기 <b>그대로</b><br><span class="mute small">피스톤 위 바깥 압력은 일정해요.</span>'; };
  sT.oninput = () => { st.T = +sT.value; res(); };
  res();
  return () => ({ T: st.T });
}

export const GAS_SIMS = {
  'sim-press': simPress, 'sim-boyle': simBoyle, 'sim-weights': simWeights, 'sim-bubble': simBubble,
  'sim-hotcold': simHotCold, 'sim-charles': simCharles, 'sim-temp': simTemp,
};
