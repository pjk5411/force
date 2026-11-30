/* 수업 화면 그림 (일러스트 · 움직이는 그래픽)
   - 장면 안 <svg class="ill" data-ill="이름" viewBox="…"> 에 그림을 그림 (출판사 그림 대신 직접 그린 그림)
   - 색 규칙: 중력 빨강, 그 밖의 힘 파랑, 운동 방향·속도 초록, 상황 그림의 '움직이는 방향'은 회색 점선
   - 움직이는 그림은 실제 물리로 계산하고, 그 장면이 화면에 보일 때만 움직임
   만든 사람: 주례중학교 박재국 · 무단 복제·배포 금지 */
(function () {
var NS = 'http://www.w3.org/2000/svg';
var RED = '#D93025', BLUE = '#1A66D9', GREEN = '#1E8E3E', GRAY = '#8E8E93', INK = '#1d1d1f';
var SKIN = '#F2C29B', HAIR = '#3B2A20';
var uid = 0;
function el(tag, a, p) { var e = document.createElementNS(NS, tag); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
function txt(p, x, y, s, o) { o = o || {}; var t = el('text', { x: x, y: y, fill: o.c || INK, 'font-size': o.s || 16, 'font-weight': o.w || 700, 'text-anchor': o.a || 'start' }, p); t.textContent = s; return t; }
function grad(svg, type, stops, attrs) { var id = 'g' + (++uid), d = svg.querySelector('defs') || el('defs', {}, svg); var g = el(type, Object.assign({ id: id }, attrs || {}), d); stops.forEach(function (s, i) { el('stop', { offset: s[0], 'stop-color': s[1] }, g); }); return 'url(#' + id + ')'; }
/* 화살표(머리 포함) 경로 */
function ap(x1, y1, x2, y2, w) {
  var L = Math.hypot(x2 - x1, y2 - y1); if (L < 3) return '';
  var ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(16, L * .55), bx = x2 - ux * h, by = y2 - uy * h, nx = -uy, ny = ux, q = w / 2;
  return 'M' + (x1 + nx * q) + ' ' + (y1 + ny * q) + 'L' + (bx + nx * q) + ' ' + (by + ny * q) + 'L' + (bx + nx * w * 1.6) + ' ' + (by + ny * w * 1.6) + 'L' + x2 + ' ' + y2 + 'L' + (bx - nx * w * 1.6) + ' ' + (by - ny * w * 1.6) + 'L' + (bx - nx * q) + ' ' + (by - ny * q) + 'L' + (x1 - nx * q) + ' ' + (y1 - ny * q) + 'Z';
}
function arrow(p, x1, y1, x2, y2, c, w) { return el('path', { d: ap(x1, y1, x2, y2, w || 6), fill: c }, p); }
/* 회색 점선 '움직이는 방향' */
function moveDir(p, x1, y1, x2, y2, label, lx, ly) {
  var L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
  el('path', { d: 'M' + x1 + ' ' + y1 + 'L' + (x2 - ux * 14) + ' ' + (y2 - uy * 14), stroke: GRAY, 'stroke-width': 4, 'stroke-dasharray': '8 7', fill: 'none' }, p);
  arrow(p, x2 - ux * 18, y2 - uy * 18, x2, y2, GRAY, 4);
  if (label) txt(p, lx, ly, label, { c: '#6e6e73', s: 15 });
}
function shadow(p, x, y, rx) { el('ellipse', { cx: x, cy: y, rx: rx, ry: rx * .16, fill: 'rgba(0,0,0,.13)' }, p); }
function bg(svg, w, h, c) { el('rect', { width: w, height: h, fill: c || '#fff' }, svg); }
/* 서 있는 사람: (x, y) = 발밑, 팔은 [어깨→팔꿈치→손] 좌표(머리 기준 상대) */
function person(p, x, y, o) {
  o = o || {}; var s = o.s || 1, g = el('g', { transform: 'translate(' + x + ' ' + y + ') scale(' + (o.flip ? -s : s) + ' ' + s + ')' }, p);
  var shirt = o.shirt || '#2F6FB0', pants = o.pants || '#33415C';
  shadow(g, 0, 2, 30);
  var lg = o.legs || [[-8, 0, -6, -48], [8, 0, 6, -48]];
  lg.forEach(function (l) { el('path', { d: 'M' + l[2] + ' ' + l[3] + 'L' + l[0] + ' ' + l[1], stroke: pants, 'stroke-width': 12, 'stroke-linecap': 'round' }, g); el('ellipse', { cx: l[0] + 4, cy: l[1] - 2, rx: 9, ry: 5, fill: '#2B2B2B' }, g); });
  var tilt = o.lean || 0;
  var tg = el('g', { transform: 'rotate(' + tilt + ' 0 -48)' }, g);
  el('rect', { x: -16, y: -100, width: 32, height: 56, rx: 13, fill: shirt }, tg);
  (o.arms || [[-14, -92, -26, -66, -24, -46], [14, -92, 26, -66, 24, -46]]).forEach(function (a) { el('path', { d: 'M' + a[0] + ' ' + a[1] + 'Q' + a[2] + ' ' + a[3] + ' ' + a[4] + ' ' + a[5], stroke: SKIN, 'stroke-width': 9, 'stroke-linecap': 'round', fill: 'none' }, tg); el('circle', { cx: a[4], cy: a[5], r: 5.5, fill: SKIN }, tg); });
  el('rect', { x: -5, y: -110, width: 10, height: 12, fill: SKIN }, tg);
  el('circle', { cx: 0, cy: -122, r: 16, fill: SKIN }, tg);
  el('path', { d: o.hairD || 'M-16 -122 Q-16 -142 0 -142 Q16 -142 16 -122 Q10 -132 0 -132 Q-10 -132 -16 -122 Z', fill: o.hair || HAIR }, tg);
  if (o.face !== false) el('circle', { cx: 7, cy: -122, r: 1.8, fill: INK }, tg);
  return g;
}
/* 번지점프 하는 사람 (머리가 아래, 발목이 원점) */
function jumper(g, flail) {
  g.innerHTML = ''; var a = flail || 0;
  el('rect', { x: -9, y: -6, width: 18, height: 10, rx: 4, fill: '#F5B400' }, g);
  el('path', { d: 'M-8 0 L-6 30 L-1 30 L-2 2 Z M8 0 L6 30 L1 30 L2 2 Z', fill: '#33415C' }, g);
  el('rect', { x: -12, y: 28, width: 24, height: 30, rx: 9, fill: '#2F6FB0' }, g);
  el('path', { d: 'M-10 34 Q' + (-26 - a) + ' 46 ' + (-24 - a * 1.4) + ' 64', stroke: SKIN, 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' }, g);
  el('path', { d: 'M10 34 Q' + (26 + a) + ' 46 ' + (24 + a * 1.4) + ' 64', stroke: SKIN, 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' }, g);
  el('circle', { cx: 0, cy: 68, r: 10, fill: SKIN }, g);
  el('path', { d: 'M-10 70 Q0 82 10 70 L10 74 Q0 86 -10 74 Z', fill: HAIR }, g);
  el('rect', { x: -9, y: -10, width: 7, height: 6, rx: 2, fill: '#E9EEF5' }, g); el('rect', { x: 2, y: -10, width: 7, height: 6, rx: 2, fill: '#E9EEF5' }, g);
}
function ball(p, x, y, r, kind) {
  var c = { base: ['#FFC08A', '#E06A1A'], golf: ['#FFFFFF', '#CFD4DA'], volley: ['#FFFFFF', '#D9DEE6'], yel: ['#FFE29A', '#F0A020'] }[kind || 'yel'];
  var g = el('g', {}, p), f = grad(p.ownerSVGElement || p, 'radialGradient', [[0, c[0]], [1, c[1]]], { cx: '.35', cy: '.35', r: '.75' });
  el('circle', { cx: x, cy: y, r: r, fill: f }, g);
  if (kind === 'base') { el('path', { d: 'M' + (x - r) + ' ' + y + 'h' + 2 * r + 'M' + x + ' ' + (y - r) + 'v' + 2 * r, stroke: '#8A3A0A', 'stroke-width': 1.4, opacity: .55 }, g); }
  if (kind === 'volley') { el('path', { d: 'M' + (x - r * .9) + ' ' + (y - r * .3) + 'Q' + x + ' ' + (y + r * .2) + ' ' + (x + r * .9) + ' ' + (y - r * .3) + 'M' + (x - r * .2) + ' ' + (y - r * .95) + 'Q' + (x + r * .3) + ' ' + y + ' ' + (x - r * .1) + ' ' + (y + r * .95), stroke: '#2F6FB0', 'stroke-width': 2, fill: 'none', opacity: .8 }, g); }
  if (kind === 'golf') { for (var i = 0; i < 7; i++) el('circle', { cx: x + Math.cos(i) * r * .5, cy: y + Math.sin(i * 1.7) * r * .5, r: 1.1, fill: '#B8BEC6' }, g); }
  return g;
}
function speedLines(p, x, y, dx, dy, n) { for (var i = 0; i < (n || 3); i++) { var o = (i - 1) * 9; el('path', { d: 'M' + (x - dy * o / 20) + ' ' + (y + dx * o / 20) + 'l' + dx + ' ' + dy, stroke: '#9AA6B2', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: .7 }, p); } }

var DRAW = {};
var ANIM = [];   // 움직이는 그림: {svg, step(dt), draw()}

/* ===== 1차시 도입 · 번지점프 (움직이는 그래픽: 줄이 늘어나 있을 때만 탄성력) ===== */
DRAW.bungee = function (svg) {
  el('rect', { width: 580, height: 330, fill: grad(svg, 'linearGradient', [[0, '#9CC7F0'], [1, '#DCEEFB']], { x1: 0, y1: 0, x2: 0, y2: 1 }) }, svg);
  var cl = grad(svg, 'linearGradient', [[0, '#5E7D54'], [1, '#7C9C6E']], { x1: 0, y1: 0, x2: 1, y2: 0 });
  el('path', { d: 'M0 330 L0 70 Q40 90 60 140 Q80 200 70 330 Z', fill: cl }, svg);
  el('path', { d: 'M580 330 L580 60 Q540 90 525 150 Q505 220 520 330 Z', fill: cl }, svg);
  el('path', { d: 'M60 312 Q290 300 520 312 L520 330 L60 330 Z', fill: grad(svg, 'linearGradient', [[0, '#5BB6C9'], [1, '#3A8FA6']], { x1: 0, y1: 0, x2: 0, y2: 1 }) }, svg);
  el('rect', { x: 0, y: 34, width: 580, height: 14, fill: '#5B4636' }, svg); el('rect', { x: 0, y: 46, width: 580, height: 4, fill: '#3E2F24' }, svg);
  for (var x = 6; x < 580; x += 26) el('rect', { x: x, y: 18, width: 4, height: 16, fill: '#6E5644' }, svg);
  el('rect', { x: 0, y: 16, width: 580, height: 4, fill: '#6E5644' }, svg);
  var AX = 250, AY = 48, S = 6.2;        // 1 m = 6.2 px
  el('rect', { x: AX - 8, y: AY - 2, width: 16, height: 8, rx: 3, fill: '#F5B400' }, svg);
  var cord = el('path', { fill: 'none', stroke: '#E8402F', 'stroke-width': 4, 'stroke-linecap': 'round' }, svg), man = el('g', {}, svg);
  var fG = el('path', { fill: RED }, svg), fE = el('path', { fill: BLUE }, svg);
  var tG = txt(svg, 0, 0, '중력', { c: RED, s: 18, w: 800 }), tE = txt(svg, 0, 0, '탄성력', { c: BLUE, s: 18, w: 800, a: 'end' });
  var note = txt(svg, 566, 300, '', { s: 15, a: 'end' });
  // 질량 60 kg, 줄 자연 길이 12 m, 용수철 상수 141 N/m, 약한 공기 저항
  var m = 60, g = 9.8, L0 = 12, k = 141, c = 22, d = 0, v = 0, t = 0, GPX = 34;
  function draw() {
    var ankY = AY + d * S, comY = ankY + 40, st = Math.max(0, d - L0), eL = GPX * k * st / (m * g);
    if (st > 0) cord.setAttribute('d', 'M' + AX + ' ' + AY + ' L' + AX + ' ' + ankY);
    else { var sag = (L0 - d) * S * .5; cord.setAttribute('d', 'M' + AX + ' ' + AY + ' C' + (AX + 30 + sag * .35) + ' ' + (AY + sag * .9 + d * S * .25) + ' ' + (AX + 26 + sag * .35) + ' ' + (ankY - 10) + ' ' + AX + ' ' + ankY); }
    jumper(man, Math.max(0, Math.min(10, -v * 1.2))); man.setAttribute('transform', 'translate(' + AX + ' ' + ankY + ')');
    fG.setAttribute('d', ap(AX + 28, comY, AX + 28, comY + GPX, 7)); tG.setAttribute('x', AX + 40); tG.setAttribute('y', comY + GPX - 4);
    fE.setAttribute('d', eL > 2 ? ap(AX - 26, ankY, AX - 26, ankY - eL, 7) : ''); tE.setAttribute('x', AX - 36); tE.setAttribute('y', ankY - Math.max(eL, 14) + 14); tE.style.opacity = eL > 2 ? 1 : 0;
    note.textContent = st > 0 ? '줄이 늘어나 있어요' : '줄이 처져 있어요';
  }
  function step(dt) { for (var i = 0; i < 8; i++) { var h = dt / 8, Fe = d > L0 ? k * (d - L0) : 0; v += (g - Fe / m - c / m * v) * h; d += v * h; } t += dt; if (t > 14) { d = 0; v = 0; t = 0; } }
  ANIM.push({ svg: svg, step: step, draw: draw, still: function () { d = 16.2; v = 0; draw(); } }); draw();
};

/* ===== 1차시 p.156 예상 카드 (상황만) ===== */
DRAW.can = function (svg) {
  bg(svg, 360, 220, '#F7F7F9'); shadow(svg, 180, 196, 46);
  var cg = grad(svg, 'linearGradient', [[0, '#9AA3AD'], [.35, '#F1F3F5'], [.6, '#C9CED4'], [1, '#8C949D']], { x1: 0, y1: 0, x2: 1, y2: 0 });
  el('rect', { x: 146, y: 52, width: 68, height: 144, rx: 10, fill: cg }, svg);
  el('ellipse', { cx: 180, cy: 54, rx: 34, ry: 8, fill: '#D8DCE1', stroke: '#9AA3AD', 'stroke-width': 2 }, svg);
  el('rect', { x: 146, y: 100, width: 68, height: 44, fill: '#E8402F', opacity: .85 }, svg);
  // 양쪽에서 쥐는 손
  [-1, 1].forEach(function (sd) {
    var x = 180 + sd * 34, g = el('g', { transform: 'translate(' + x + ' 122) scale(' + sd + ' 1)' }, svg);
    el('path', { d: 'M0 -40 Q30 -44 70 -30 L110 -22 L110 26 L70 30 Q30 42 0 36 Q-6 0 0 -40 Z', fill: SKIN }, g);
    for (var i = 0; i < 4; i++) el('path', { d: 'M2 ' + (-30 + i * 18) + ' Q-10 ' + (-24 + i * 18) + ' 2 ' + (-16 + i * 18), stroke: '#D9A47E', 'stroke-width': 2, fill: 'none' }, g);
    el('path', { d: 'M110 -22 L150 -22 L150 26 L110 26 Z', fill: '#4A6FA5' }, g);
  });
  [[118, 60], [242, 60]].forEach(function (q, i) { el('path', { d: 'M' + q[0] + ' ' + q[1] + ' l' + (i ? -12 : 12) + ' 10 M' + q[0] + ' ' + (q[1] + 120) + ' l' + (i ? -12 : 12) + ' -10', stroke: GRAY, 'stroke-width': 3, 'stroke-linecap': 'round' }, svg); });
};
DRAW.golf = function (svg) {
  el('rect', { width: 360, height: 220, fill: grad(svg, 'linearGradient', [[0, '#CFE8FA'], [1, '#EEF7FD']], { x1: 0, y1: 0, x2: 0, y2: 1 }) }, svg);
  el('path', { d: 'M0 168 Q180 156 360 168 L360 220 L0 220 Z', fill: '#6DBB5A' }, svg); el('path', { d: 'M0 176 Q180 164 360 176', stroke: '#5AA548', 'stroke-width': 3, fill: 'none' }, svg);
  el('rect', { x: 236, y: 160, width: 4, height: 12, fill: '#F5F5F5' }, svg); ball(svg, 238, 152, 9, 'golf');
  // 골프채 (공 바로 뒤에서 막 치려는 순간)
  el('path', { d: 'M110 10 L212 150', stroke: '#5A5F66', 'stroke-width': 5, 'stroke-linecap': 'round' }, svg);
  el('path', { d: 'M200 140 Q206 132 222 138 L230 154 Q222 162 206 158 Z', fill: '#3A3F46' }, svg);
  el('path', { d: 'M104 2 L120 24', stroke: '#1d1d1f', 'stroke-width': 9, 'stroke-linecap': 'round' }, svg);
  moveDir(svg, 150, 120, 196, 150, '', 0, 0);
  txt(svg, 300, 120, '정지한 공', { c: '#4b5563', s: 15, a: 'middle' });
};
DRAW.catch = function (svg) {
  bg(svg, 360, 220, '#F3F6EE'); el('rect', { x: 0, y: 186, width: 360, height: 34, fill: '#C9A27A' }, svg);
  // 포수 미트 (오른쪽)
  var mg = grad(svg, 'radialGradient', [[0, '#C8743C'], [1, '#7A3E17']], { cx: '.4', cy: '.4', r: '.8' });
  el('path', { d: 'M270 70 Q330 60 336 112 Q338 160 290 166 Q252 166 248 128 Q246 84 270 70 Z', fill: mg }, svg);
  el('path', { d: 'M262 96 Q290 88 312 100', stroke: '#4E250C', 'stroke-width': 3, fill: 'none' }, svg);
  el('path', { d: 'M318 150 L350 196', stroke: '#2F6FB0', 'stroke-width': 26, 'stroke-linecap': 'round' }, svg);
  ball(svg, 120, 112, 14, 'base'); speedLines(svg, 96, 112, -40, 0, 3);
  moveDir(svg, 150, 140, 236, 140, '날아오는 공', 156, 166);
};
DRAW.volley = function (svg) {
  el('rect', { width: 360, height: 220, fill: grad(svg, 'linearGradient', [[0, '#FFE9C7'], [1, '#FFF6E8']], { x1: 0, y1: 0, x2: 0, y2: 1 }) }, svg);
  el('rect', { x: 0, y: 196, width: 360, height: 24, fill: '#E7B97A' }, svg);
  person(svg, 270, 198, { s: .95, shirt: '#D93E5B', flip: true, arms: [[14, -92, 40, -110, 58, -132], [-14, -92, 18, -112, 48, -138]], hair: '#2B1B12' });
  ball(svg, 96, 70, 16, 'volley'); speedLines(svg, 74, 60, -30, -14, 3);
  moveDir(svg, 120, 92, 200, 120, '날아오는 공', 112, 132);
};
/* ===== 1차시 확인 문제 · 방망이에 맞는 공 (공에 작용하는 힘 화살표) ===== */
DRAW.bat = function (svg) {
  bg(svg, 460, 400, '#FFFFFF'); el('rect', { x: 0, y: 340, width: 460, height: 60, fill: '#EFE6DA' }, svg);
  // 타자: 오른쪽, 방망이를 휘둘러 왼쪽의 공을 맞히는 순간
  person(svg, 330, 340, { s: 1.45, shirt: '#E8EEF5', pants: '#E8EEF5', lean: 8, flip: true, arms: [[14, -92, 36, -88, 60, -86], [-14, -92, 20, -80, 56, -82]], hair: '#2B5FA8', hairD: 'M-17 -124 Q-17 -146 0 -146 Q19 -146 19 -126 L26 -124 L18 -120 Q10 -134 0 -134 Q-10 -134 -17 -124 Z' });
  var bg2 = grad(svg, 'linearGradient', [[0, '#E6C9A0'], [1, '#B98C57']], { x1: 0, y1: 0, x2: 1, y2: 0 });
  el('path', { d: 'M248 214 L150 196 Q140 194 140 204 L142 212 Q144 220 154 220 L250 222 Z', fill: bg2 }, svg);    // 방망이
  el('ellipse', { cx: 128, cy: 206, rx: 13, ry: 15, fill: '#fff', stroke: '#C9CED6', 'stroke-width': 1.5 }, svg);   // 맞는 순간 살짝 눌린 공
  el('path', { d: 'M120 196 q6 10 0 20', stroke: '#C0392B', 'stroke-width': 1.4, fill: 'none' }, svg);
  // 공에 작용하는 힘: 공에서 시작, 방망이가 미는 쪽(왼쪽)
  arrow(svg, 128, 206, 44, 206, RED, 7); txt(svg, 50, 190, '힘', { c: RED, s: 20, w: 800 });
  [[150, 180], [148, 236]].forEach(function (q) { el('path', { d: 'M' + q[0] + ' ' + q[1] + ' l-10 ' + (q[1] < 206 ? -8 : 8), stroke: GRAY, 'stroke-width': 3, 'stroke-linecap': 'round' }, svg); });
};

/* ===== 2차시 힘의 평형의 예 (두 힘은 같은 직선 위, 물체 가운데에서) ===== */
DRAW.eq3 = function (svg) {
  bg(svg, 800, 260, '#fff');
  function lab(x, y, s, c, a) { txt(svg, x, y, s, { c: c, s: 16, a: a || 'start' }); }
  // 책상 위의 책
  el('rect', { x: 30, y: 150, width: 210, height: 12, rx: 3, fill: '#A0703F' }, svg); el('rect', { x: 44, y: 162, width: 10, height: 80, fill: '#8A5D33' }, svg); el('rect', { x: 216, y: 162, width: 10, height: 80, fill: '#8A5D33' }, svg);
  el('rect', { x: 80, y: 124, width: 110, height: 26, rx: 4, fill: '#2F6FB0' }, svg); el('rect', { x: 84, y: 128, width: 102, height: 18, rx: 2, fill: '#F2F2F2' }, svg); el('rect', { x: 80, y: 124, width: 12, height: 26, rx: 3, fill: '#24588F' }, svg);
  el('circle', { cx: 135, cy: 137, r: 4, fill: INK }, svg);
  arrow(svg, 135, 137, 135, 62, BLUE, 6); arrow(svg, 135, 137, 135, 212, RED, 6);
  lab(143, 76, '떠받치는 힘', BLUE); lab(143, 210, '중력', RED); txt(svg, 135, 254, '책상 위의 책', { s: 15, a: 'middle', c: '#4b5563' });
  // 물 위에 뜬 오리 인형
  el('rect', { x: 290, y: 150, width: 210, height: 92, fill: '#BFE3F4' }, svg); el('path', { d: 'M290 150 q26 -6 52 0 t52 0 t52 0 t52 0', stroke: '#7CC3E3', 'stroke-width': 3, fill: 'none' }, svg);
  var dk = el('g', { transform: 'translate(395 148)' }, svg);
  el('path', { d: 'M-40 -6 Q-42 22 0 22 Q40 22 44 -8 Q20 -4 6 -18 Q-20 -20 -40 -6 Z', fill: '#FFD23F' }, dk);
  el('circle', { cx: 22, cy: -30, r: 17, fill: '#FFD23F' }, dk); el('path', { d: 'M36 -30 L52 -26 L36 -22 Z', fill: '#F28C28' }, dk); el('circle', { cx: 27, cy: -34, r: 2.4, fill: INK }, dk);
  el('rect', { x: 290, y: 150, width: 210, height: 92, fill: 'rgba(120,190,225,.35)' }, svg);
  el('circle', { cx: 395, cy: 150, r: 4, fill: INK }, svg);
  arrow(svg, 395, 150, 395, 84, BLUE, 6); arrow(svg, 395, 150, 395, 216, RED, 6);
  lab(403, 96, '부력', BLUE); lab(403, 214, '중력', RED); txt(svg, 395, 254, '물 위에 뜬 오리 인형', { s: 15, a: 'middle', c: '#4b5563' });
  // 멈춰 있는 스프링 놀이기구
  el('rect', { x: 600, y: 226, width: 120, height: 14, rx: 3, fill: '#6B7280' }, svg);
  var sp = 'M660 226'; for (var i = 1; i <= 8; i++) sp += ' L' + (660 + (i % 2 ? 16 : -16)) + ' ' + (226 - i * 9); el('path', { d: sp + ' L660 150', stroke: '#9CA3AF', 'stroke-width': 6, fill: 'none', 'stroke-linejoin': 'round' }, svg);
  el('path', { d: 'M616 150 Q660 126 704 150 L700 160 L620 160 Z', fill: '#F28CB1' }, svg); el('circle', { cx: 700, cy: 132, r: 9, fill: '#F28CB1' }, svg);
  el('circle', { cx: 660, cy: 128, r: 4, fill: INK }, svg);
  arrow(svg, 660, 128, 660, 60, BLUE, 6); arrow(svg, 660, 128, 660, 200, RED, 6);
  lab(668, 72, '탄성력', BLUE); lab(668, 196, '중력', RED); txt(svg, 660, 254, '멈춰 있는 스프링 놀이기구', { s: 15, a: 'middle', c: '#4b5563' });
};

/* ===== 4차시 생활 속 탄성력 (상황만) ===== */
DRAW.key = function (svg) {
  bg(svg, 480, 230, '#F5F6F8');
  el('path', { d: 'M40 150 L440 150 L470 210 L10 210 Z', fill: '#3A3F46' }, svg);
  for (var r = 0; r < 2; r++) for (var c = 0; c < 9; c++) { var x = 40 + c * 44 + r * 14, y = 160 + r * 24; el('rect', { x: x, y: y, width: 38, height: 18, rx: 4, fill: '#565C64' }, svg); }
  el('rect', { x: 206, y: 120, width: 64, height: 34, rx: 7, fill: '#E9ECF0' }, svg); el('rect', { x: 206, y: 148, width: 64, height: 8, rx: 3, fill: '#B9BFC7' }, svg);
  // 누르는 손가락
  el('path', { d: 'M226 0 L226 92 Q226 116 238 116 Q252 116 252 92 L252 0 Z', fill: SKIN }, svg); el('path', { d: 'M230 100 Q239 110 248 100', stroke: '#E6B48E', 'stroke-width': 3, fill: 'none' }, svg);
  moveDir(svg, 300, 40, 300, 110, '누른다', 312, 80);
};
DRAW.watch = function (svg) {
  bg(svg, 480, 230, '#FFFFFF');
  el('path', { d: 'M0 96 Q240 70 480 96 L480 168 Q240 142 0 168 Z', fill: SKIN }, svg);     // 손목
  el('path', { d: 'M0 96 Q240 70 480 96', stroke: '#E6B48E', 'stroke-width': 2, fill: 'none' }, svg);
  var bd = grad(svg, 'linearGradient', [[0, '#2E3A59'], [1, '#4A5B85']], { x1: 0, y1: 0, x2: 0, y2: 1 });
  el('path', { d: 'M170 76 Q240 66 310 76 L310 164 Q240 154 170 164 Z', fill: bd }, svg);
  for (var i = 0; i < 7; i++) el('path', { d: 'M' + (178 + i * 20) + ' 82 v76', stroke: '#6B7BA8', 'stroke-width': 2 }, svg);
  el('rect', { x: 206, y: 82, width: 68, height: 76, rx: 18, fill: '#1F2937' }, svg); el('rect', { x: 214, y: 90, width: 52, height: 60, rx: 13, fill: '#93C5FD' }, svg);
  txt(svg, 240, 126, '10:28', { s: 15, a: 'middle', c: '#0b2545' });
  txt(svg, 240, 208, '늘어나는 밴드', { s: 15, a: 'middle', c: '#4b5563' });
};
DRAW.band = function (svg) {
  bg(svg, 480, 230, '#F4F1FA'); el('rect', { x: 0, y: 206, width: 480, height: 24, fill: '#DCD5EA' }, svg);
  // 발로 밴드를 밟고 두 손으로 위로 당기는 사람
  person(svg, 240, 208, { s: 1.15, shirt: '#16A34A', arms: [[-14, -92, -40, -112, -46, -150], [14, -92, 40, -112, 46, -150]] });
  var bx = 240, by = 208, s = 1.15;
  el('path', { d: 'M' + (bx - 53) + ' ' + (by - 172) + ' Q' + (bx - 40) + ' ' + (by - 80) + ' ' + (bx - 12) + ' ' + (by - 2) + ' M' + (bx + 53) + ' ' + (by - 172) + ' Q' + (bx + 40) + ' ' + (by - 80) + ' ' + (bx + 12) + ' ' + (by - 2), stroke: '#F59E0B', 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' }, svg);
  moveDir(svg, 330, 140, 330, 50, '당긴다', 342, 100);
};
/* ===== 4차시 스틱밤 만드는 순서 (4단계) ===== */
DRAW.stick = function (svg) {
  bg(svg, 1680, 228, '#F3EEE6');
  var cols = ['#2563EB', '#16A34A', '#F97316', '#7C3AED', '#EAB308', '#0EA5E9'];
  function st(p, x, y, a, c, L) { var g = el('g', { transform: 'translate(' + x + ' ' + y + ') rotate(' + a + ')' }, p); el('rect', { x: -L / 2, y: -9, width: L, height: 18, rx: 9, fill: c }, g); el('rect', { x: -L / 2 + 6, y: -6, width: L - 12, height: 4, rx: 2, fill: 'rgba(255,255,255,.35)' }, g); }
  for (var k = 0; k < 4; k++) {
    var ox = k * 420, g = el('g', {}, svg);
    el('rect', { x: ox + 10, y: 10, width: 400, height: 208, rx: 14, fill: '#FBF8F3', stroke: '#E5DCCD' }, g);
    el('circle', { cx: ox + 34, cy: 34, r: 15, fill: '#0066cc' }, g); txt(g, ox + 34, 40, String(k + 1), { c: '#fff', s: 16, a: 'middle' });
    if (k === 0) { st(g, ox + 210, 130, -12, cols[1], 220); st(g, ox + 180, 118, -62, cols[0], 200); }
    if (k === 1) { st(g, ox + 210, 120, -12, cols[1], 220); st(g, ox + 230, 150, -12, cols[1], 220); st(g, ox + 170, 120, -62, cols[0], 200); st(g, ox + 250, 124, -62, cols[0], 200); }
    if (k === 2) { for (var i = 0; i < 3; i++) st(g, ox + 150 + i * 60, 124, -62, cols[i % 2 ? 0 : 2], 190); for (var j = 0; j < 3; j++) st(g, ox + 190 + j * 30, 92 + j * 40, -12, cols[1], 200); el('path', { d: 'M' + (ox + 330) + ' 60 q20 10 10 30', stroke: SKIN, 'stroke-width': 12, 'stroke-linecap': 'round', fill: 'none' }, g); }
    if (k === 3) { for (var n = 0; n < 9; n++) { st(g, ox + 70 + n * 34, 114, -60, cols[n % 6], 170); st(g, ox + 86 + n * 34, 114, 60, cols[(n + 3) % 6], 170); } }
  }
};
/* ===== 5차시 겹쳐 끼운 두 책 ===== */
DRAW.books = function (svg) {
  el('rect', { width: 740, height: 440, fill: grad(svg, 'linearGradient', [[0, '#FFF1F4'], [1, '#FFFFFF']], { x1: 0, y1: 0, x2: 0, y2: 1 }) }, svg);
  el('rect', { x: 0, y: 400, width: 740, height: 40, fill: '#F3E5E8' }, svg);
  person(svg, 170, 402, { s: 1.6, shirt: '#2F6FB0', lean: -10, arms: [[14, -92, 50, -80, 84, -78], [10, -88, 46, -70, 84, -70]], hair: '#7A3E1D' });
  person(svg, 570, 402, { s: 1.6, shirt: '#F59E0B', lean: 10, flip: true, arms: [[14, -92, 50, -80, 84, -78], [10, -88, 46, -70, 84, -70]], hair: '#2B1B12' });
  // 가운데 두 책: 책장이 번갈아 겹쳐 있음
  el('rect', { x: 296, y: 262, width: 70, height: 40, rx: 4, fill: '#8B5CF6' }, svg); el('rect', { x: 374, y: 262, width: 70, height: 40, rx: 4, fill: '#10B981' }, svg);
  for (var i = 0; i < 8; i++) { var y = 266 + i * 4.4; el('path', { d: 'M330 ' + y + ' L410 ' + (y + 2), stroke: i % 2 ? '#F8FAFC' : '#E2E8F0', 'stroke-width': 3 }, svg); }
  arrow(svg, 300, 236, 236, 236, GRAY, 4); arrow(svg, 440, 236, 504, 236, GRAY, 4); txt(svg, 370, 232, '양쪽에서 당긴다', { s: 17, a: 'middle', c: '#4b5563' });
  // 확대: 책장이 한 장씩 번갈아 끼워진 모습
  el('circle', { cx: 370, cy: 110, r: 82, fill: '#fff', stroke: '#E5DCCD', 'stroke-width': 3 }, svg);
  for (var j = 0; j < 7; j++) { var yy = 64 + j * 14; el('path', { d: 'M302 ' + yy + ' L392 ' + yy, stroke: '#8B5CF6', 'stroke-width': 5, 'stroke-linecap': 'round' }, svg); el('path', { d: 'M348 ' + (yy + 7) + ' L438 ' + (yy + 7), stroke: '#10B981', 'stroke-width': 5, 'stroke-linecap': 'round' }, svg); }
  el('path', { d: 'M370 192 L370 256', stroke: '#E5DCCD', 'stroke-width': 3, 'stroke-dasharray': '6 6' }, svg);
  txt(svg, 370, 30, '책장을 한 장씩 번갈아 겹침', { s: 16, a: 'middle', c: '#4b5563' });
};

/* ===== 7차시 힘의 방향과 운동 (움직이는 그래픽) ===== */
DRAW.ski = function (svg) {
  el('rect', { width: 880, height: 500, fill: grad(svg, 'linearGradient', [[0, '#BFE0F7'], [1, '#F2F9FE']], { x1: 0, y1: 0, x2: 0, y2: 1 }) }, svg);
  el('path', { d: 'M0 500 L0 380 Q200 330 420 360 Q650 390 880 340 L880 500 Z', fill: '#E7F0F6' }, svg);
  var th = 35 * Math.PI / 180, x0 = 60, y0 = 70, L = 640, x1 = x0 + L * Math.cos(th), y1 = y0 + L * Math.sin(th);
  el('path', { d: 'M' + x0 + ' ' + y0 + ' L' + x1 + ' ' + y1 + ' L' + x1 + ' ' + (y1 + 24) + ' L' + x0 + ' ' + (y0 + 24) + ' Z', fill: '#FFFFFF', stroke: '#B8C7D3', 'stroke-width': 3 }, svg);
  el('path', { d: 'M' + x1 + ' ' + y1 + ' L' + (x1 + 90) + ' ' + (y1 - 14), stroke: '#B8C7D3', 'stroke-width': 6 }, svg);
  for (var i = 0; i < 6; i++) { var px = x0 + 40 + i * 100 * Math.cos(th), py = y0 + 24 + i * 100 * Math.sin(th); el('rect', { x: px - 3, y: py, width: 6, height: 500, fill: '#9AAAB7' }, svg); }
  var sk = el('g', {}, svg), trail = el('g', {}, svg);
  function skier(g) { g.innerHTML = ''; el('rect', { x: -34, y: -4, width: 68, height: 5, rx: 2, fill: '#E8402F' }, g); el('path', { d: 'M-6 -4 L-14 -26 L4 -36 L16 -10', stroke: '#33415C', 'stroke-width': 9, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g); el('path', { d: 'M4 -36 Q14 -48 26 -46', stroke: '#F59E0B', 'stroke-width': 14, 'stroke-linecap': 'round', fill: 'none' }, g); el('circle', { cx: 32, cy: -50, r: 8, fill: '#2563EB' }, g); }
  skier(sk);
  var s = 0, v = 0, S = L / 90, a = 9.8 * Math.sin(th), hold = 0;   // 활강로 90 m, 마찰은 작아서 무시
  function draw() { var d = Math.min(s, 90) * S, x = x0 + 30 + d * Math.cos(th), y = y0 + d * Math.sin(th); sk.setAttribute('transform', 'translate(' + x + ' ' + y + ') rotate(' + (th * 180 / Math.PI) + ')'); }
  function step(dt) { if (s < 88) { v += a * dt; s += v * dt; if (Math.floor(s / 6) !== Math.floor((s - v * dt) / 6)) { var d = s * S; el('circle', { cx: x0 + 30 + d * Math.cos(th), cy: y0 + d * Math.sin(th) - 30, r: 9, fill: 'rgba(37,99,235,.18)' }, trail); } } else { hold += dt; if (hold > 1.6) { s = 0; v = 0; hold = 0; trail.innerHTML = ''; } } }
  txt(svg, 850, 40, '같은 시간 간격의 위치', { s: 18, a: 'end', c: '#4b5563' }); el('circle', { cx: 640, cy: 34, r: 8, fill: 'rgba(37,99,235,.25)' }, svg);
  ANIM.push({ svg: svg, step: step, draw: draw, still: function () { s = 45; draw(); } }); draw();
};
DRAW.wheel = function (svg) {
  el('rect', { width: 880, height: 500, fill: grad(svg, 'linearGradient', [[0, '#FFD9B0'], [1, '#FFF4E6']], { x1: 0, y1: 0, x2: 0, y2: 1 }) }, svg);
  el('rect', { x: 0, y: 460, width: 880, height: 40, fill: '#D6C2A8' }, svg);
  var cx = 440, cy = 230, R = 172, N = 10;
  el('path', { d: 'M' + (cx - 120) + ' 460 L' + cx + ' ' + cy + ' L' + (cx + 120) + ' 460', stroke: '#6B7280', 'stroke-width': 12, fill: 'none' }, svg);
  var rot = el('g', {}, svg), cars = el('g', {}, svg);
  el('circle', { cx: cx, cy: cy, r: R, fill: 'none', stroke: '#9CA3AF', 'stroke-width': 6 }, rot);
  for (var i = 0; i < N; i++) { var q = i * 2 * Math.PI / N; el('path', { d: 'M' + cx + ' ' + cy + ' L' + (cx + R * Math.cos(q)) + ' ' + (cy + R * Math.sin(q)), stroke: '#C4C9D0', 'stroke-width': 3 }, rot); }
  el('circle', { cx: cx, cy: cy, r: 14, fill: '#4B5563' }, svg);
  var cols = ['#EF4444', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6'];
  var ang = 0, w = 2 * Math.PI / 24;   // 24초에 한 바퀴, 일정한 빠르기
  function draw() {
    rot.setAttribute('transform', 'rotate(' + (ang * 180 / Math.PI) + ' ' + cx + ' ' + cy + ')'); cars.innerHTML = '';
    for (var i = 0; i < N; i++) { var q = ang + i * 2 * Math.PI / N, x = cx + R * Math.cos(q), y = cy + R * Math.sin(q);
      el('path', { d: 'M' + x + ' ' + y + ' L' + x + ' ' + (y + 14), stroke: '#6B7280', 'stroke-width': 3 }, cars);
      el('rect', { x: x - 22, y: y + 12, width: 44, height: 32, rx: 9, fill: cols[i % 5] }, cars); el('rect', { x: x - 16, y: y + 17, width: 32, height: 12, rx: 4, fill: '#E0F2FE' }, cars); }   // 객차는 늘 아래로 매달림
  }
  function step(dt) { ang += w * dt; }
  ANIM.push({ svg: svg, step: step, draw: draw, still: draw }); draw();
};
DRAW.shoot = function (svg) {
  el('rect', { width: 880, height: 500, fill: grad(svg, 'linearGradient', [[0, '#E0E7FF'], [1, '#F8FAFF']], { x1: 0, y1: 0, x2: 0, y2: 1 }) }, svg);
  el('rect', { x: 0, y: 440, width: 880, height: 60, fill: '#D9A066' }, svg); for (var i = 0; i < 12; i++) el('path', { d: 'M' + (i * 80) + ' 440 v60', stroke: '#C98F57', 'stroke-width': 2 }, svg);
  var S = 82, gx = 150, gy = 440;     // 1 m = 82 px
  var hx = gx + 4.6 * S, hy = gy - 3.05 * S;
  el('rect', { x: hx + 40, y: hy - 120, width: 10, height: 120 + 3.05 * S, fill: '#6B7280' }, svg);
  el('rect', { x: hx + 26, y: hy - 110, width: 10, height: 110, fill: '#fff', stroke: '#9CA3AF', 'stroke-width': 3 }, svg);
  el('path', { d: 'M' + (hx - 22) + ' ' + hy + ' L' + (hx + 26) + ' ' + hy, stroke: '#EF4444', 'stroke-width': 5 }, svg);
  el('path', { d: 'M' + (hx - 20) + ' ' + hy + ' L' + (hx - 12) + ' ' + (hy + 34) + ' M' + (hx + 24) + ' ' + hy + ' L' + (hx + 14) + ' ' + (hy + 34) + ' M' + (hx + 2) + ' ' + hy + ' L' + (hx + 1) + ' ' + (hy + 36), stroke: '#CBD5E1', 'stroke-width': 2 }, svg);
  person(svg, gx, gy, { s: 1.45, shirt: '#2563EB', arms: [[-14, -92, -2, -122, 10, -150], [14, -92, 22, -124, 22, -150]] });
  var rx = gx + 16 * 1.45, ry = gy - 150 * 1.45 - 14;   // 두 손 위에서 떠남
  var th = 52 * Math.PI / 180, dx = (hx - rx) / S, dy = (ry - hy) / S, v = Math.sqrt(9.8 * dx * dx / (2 * Math.cos(th) * Math.cos(th) * (dx * Math.tan(th) - dy)));
  var trail = el('g', {}, svg), bl = el('g', {}, svg), t = 0, T = dx / (v * Math.cos(th)), hold = 0, last = -1;
  function pos(tt) { return [rx + v * Math.cos(th) * tt * S, ry - (v * Math.sin(th) * tt - 4.9 * tt * tt) * S]; }
  function draw() { var p = pos(Math.min(t, T)); bl.innerHTML = ''; ball(bl, p[0], p[1], 15, 'base'); }
  function step(dt) { if (t < T) { t += dt; var k = Math.floor(t / .1); if (k !== last && t < T) { last = k; var p = pos(t); el('circle', { cx: p[0], cy: p[1], r: 12, fill: 'rgba(224,106,26,.18)' }, trail); } } else { hold += dt; if (hold > 1.2) { t = 0; hold = 0; last = -1; trail.innerHTML = ''; } } }
  txt(svg, 860, 40, '0.1초마다의 위치', { s: 18, a: 'end', c: '#4b5563' });
  ANIM.push({ svg: svg, step: step, draw: draw, still: function () { t = T * .45; draw(); } }); draw();
};

/* ===== 7차시 무엇이 변할까? (상황만) ===== */
DRAW.slope = function (svg) {
  bg(svg, 480, 220, '#fff'); el('rect', { x: 0, y: 196, width: 480, height: 24, fill: '#EDEBF2' }, svg);
  el('path', { d: 'M40 196 L40 46 L420 196 Z', fill: grad(svg, 'linearGradient', [[0, '#B9A7C9'], [1, '#8E7BA3']], { x1: 0, y1: 0, x2: 0, y2: 1 }) }, svg);
  el('path', { d: 'M40 46 L420 196', stroke: '#6E5A86', 'stroke-width': 3 }, svg);
  var a = Math.atan2(150, 380), bx = 40 + 150 * Math.cos(a), by = 46 + 150 * Math.sin(a), r = 22, nx = Math.sin(a), ny = -Math.cos(a);
  ball(svg, bx + nx * r, by + ny * r, r, 'yel');
  var sx = bx + nx * (r + 34) + 10, sy = by + ny * (r + 34) + 4;
  moveDir(svg, sx, sy, sx + 150 * Math.cos(a), sy + 150 * Math.sin(a), '');
  var t = txt(svg, sx + 70, sy - 4, '움직이는 방향', { c: '#6e6e73', s: 15 }); t.setAttribute('transform', 'rotate(' + (a * 180 / Math.PI) + ' ' + (sx + 70) + ' ' + (sy - 4) + ')');
};
DRAW.fall = function (svg) {
  el('rect', { width: 480, height: 220, fill: grad(svg, 'linearGradient', [[0, '#BFDDF6'], [1, '#EAF5FD']], { x1: 0, y1: 0, x2: 0, y2: 1 }) }, svg);
  el('rect', { x: 0, y: 14, width: 480, height: 12, fill: '#5B4636' }, svg); for (var x = 6; x < 480; x += 26) el('rect', { x: x, y: 2, width: 4, height: 12, fill: '#6E5644' }, svg);
  el('rect', { x: 222, y: 24, width: 16, height: 7, rx: 3, fill: '#F5B400' }, svg);
  el('path', { d: 'M230 28 C320 70 330 120 268 104 C232 96 236 84 240 88', fill: 'none', stroke: '#E8402F', 'stroke-width': 4, 'stroke-linecap': 'round' }, svg);
  var g = el('g', { transform: 'translate(240 92)' }, svg); jumper(g, 6);
  [[-30, 0], [0, -8], [30, 0]].forEach(function (q) { el('path', { d: 'M' + (240 + q[0]) + ' ' + (60 + q[1]) + ' l0 -24', stroke: '#8EA4B8', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: .7 }, svg); });
  moveDir(svg, 370, 70, 370, 205, '움직이는 방향', 382, 130);
  txt(svg, 24, 206, '아직 줄이 처져 있어요', { c: '#6e6e73', s: 14 });
};
DRAW.toss = function (svg) {
  bg(svg, 480, 220, '#fff'); el('rect', { x: 0, y: 200, width: 480, height: 20, fill: '#EDEBF2' }, svg);
  person(svg, 210, 202, { s: .82, shirt: '#D93E5B', arms: [[-14, -92, -22, -120, -12, -150], [14, -92, 22, -120, 12, -150]] });
  ball(svg, 210, 34, 15, 'base');
  moveDir(svg, 280, 150, 280, 22, '곧게 위로', 292, 110);
};

/* ---------- 그리기 · 움직이기 ---------- */
function init() {
  document.querySelectorAll('svg.ill[data-ill]').forEach(function (s) { if (s.__done) return; var f = DRAW[s.dataset.ill]; if (!f) return; s.__done = true; try { f(s); } catch (e) { console.warn('ill', s.dataset.ill, e); } });
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (still) { ANIM.forEach(function (a) { a.still(); }); return; }
  var t0 = performance.now();
  function frame(now) {
    var dt = Math.min(.04, (now - t0) / 1000); t0 = now;
    ANIM.forEach(function (a) { var sc = a.svg.closest('.scene'), panel = a.svg.closest('.panel'); if (sc && !sc.classList.contains('active')) return; if (!a.svg.getBoundingClientRect().width) return; a.step(dt); a.draw(); });
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
window.ILL = { draw: DRAW };
})();
