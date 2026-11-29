// 가짜 한 학기: 3개 학년 × 10반 × 30명 = 900명, 반마다 7차시 수업 = 210개 수업
import fs from 'fs';
const R = (() => { let s = 12345; return () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648; })();
const pick = (a) => a[Math.floor(R() * a.length)];
const SRC = '/home/claude/science-class/';
const L = [];
for (let n = 1; n <= 7; n++) L.push(await import(SRC + 'force-' + n + '.items.js'));
const fam = '김이박최정강조윤장임한오서신권황안송류홍'.split(''), giv = ['민준', '서연', '지호', '유나', '하준', '지우', '도윤', '서윤', '시우', '하은', '주원', '수아', '예준', '지민', '건우', '채원', '현우', '다은', '우진', '소율'];
const WHY = ['같은 크기라도 작용점이 다르면 효과가 달라서 X를 골랐어요', '힘은 방향도 있어야 정확히 나타낼 수 있어서요', '마찰력은 운동 반대 방향으로 작용한다고 배웠어요', '물에 잠긴 부피가 클수록 부력이 커지기 때문이에요', '잘 모르겠어서 찍었어요', '중력은 항상 지구 중심 방향이라서요'];
const MISS = ['공이 멈춘 건 힘이 없어서가 아니라 마찰력이 반대로 작용했기 때문이었어요', '캔은 움직이지 않고 모양만 바뀌어서 운동 상태 변화가 아니었어요', '무거운 물체도 물에 뜰 수 있다는 걸 알았어요'];
const LEARN = ['힘을 화살표로 나타낼 때 시작점이 작용점이라는 것', '용수철이 늘어난 길이는 무게에 비례한다는 것', '부력은 물에 잠긴 부피와 관계있다는 것', '마찰력은 접촉면의 거칠기에 따라 달라진다는 것', '알짜힘이 0이면 운동 상태가 변하지 않는다는 것'];
const CHANGE = ['처음엔 무거우면 무조건 가라앉는다고 생각했는데 아니었어요', '힘이 없으면 물체가 멈춘다고 생각했는데 계속 움직일 수 있어요', '처음엔 힘이 세기만 있다고 생각했는데 방향도 있었어요'];
const WONDER = ['우주에서도 마찰력이 있을까요?', '달에서는 용수철저울 눈금이 어떻게 될까요?', '배는 철로 만들었는데 왜 뜰까요?', '자석의 힘도 화살표로 나타낼 수 있나요?'];
const QS = ['움직이는 방향만 바뀌어도 힘이 작용한 거예요?', '무게와 질량은 왜 단위가 달라요?', '난그만', '매롱', '마찰력이 없으면 걸을 수 없나요?', '부력은 공기 중에서도 생겨요?', 'ㅋㅋㅋㅋ', '빙판에서 미끄러지는 이유가 마찰력 때문이에요?'];
const DB = {}, UID = 'TEACHER1', TERM = '2026-2', T0 = Date.parse('2026-09-07T09:00:00+09:00');
const ts = (m) => ({ __ts: m });
const roster = [], ability = {};
for (let g = 1; g <= 3; g++) for (let c = 1; c <= 10; c++) for (let n = 1; n <= 30; n++) {
  roster.push({ g, c, n, name: pick(fam) + pick(giv) });
  ability[g + String(c).padStart(2, '0') + String(n).padStart(2, '0')] = 0.35 + R() * 0.6;
}
// 평가 계획 (학년마다 같은 틀)
const plan = { areas: [] };
for (let g = 1; g <= 3; g++) plan.areas.push(
  { id: 'a' + g + 'x', grade: g, name: '실험 수행', items: [{ id: 'i' + g + 'set', name: '실험 장비 세팅', unit: 'g', std: '9과05-02', levels: [{ s: 20, d: '스스로 바르게 설치함' }, { s: 15, d: '설치했으나 일부 도움이 필요함' }, { s: 10, d: '시도하지 않음' }] }, { id: 'i' + g + 'mea', name: '측정과 기록', unit: 'i', std: '9과05-02', levels: [{ s: 20, d: '반복 측정하여 정확히 기록함' }, { s: 15, d: '기록에 일부 빠진 값이 있음' }, { s: 10, d: '기록하지 않음' }] }] },
  { id: 'a' + g + 'r', grade: g, name: '탐구 보고서', items: [{ id: 'i' + g + 'hyp', name: '가설 설정과 변인 통제', unit: 'i', std: '9과05-04', levels: [{ s: 30, d: '가설과 변인을 정확히 세움' }, { s: 20, d: '일부 부족함' }, { s: 10, d: '세우지 못함' }] }, { id: 'i' + g + 'con', name: '결론 도출', unit: 'i', std: '9과05-03', levels: [{ s: 30, d: '자료를 근거로 결론을 이끌어 냄' }, { s: 20, d: '근거가 일부 부족함' }, { s: 10, d: '결론을 쓰지 못함' }] }] });
const tags = ['실험 설계를 스스로 제안함', '모둠원에게 원리를 설명함', '측정값을 반복해 확인함'];
DB['teachers/' + UID + '/terms/' + TERM] = { year: 2026, sem: 2, name: '2026학년도 2학기', start: '2026-08-16', end: '2027-02-28', roster, plan, tags, alias: {} };
let code = 1000, nA = 0, nQ = 0, nS = 0;
for (let g = 1; g <= 3; g++) for (let c = 1; c <= 10; c++) {
  for (let li = 0; li < 7; li++) {
    const M = L[li], lid = M.LESSON_ID, created = T0 + (li * 7 + c % 5) * 864e5 + g * 3600e3, sid0 = 'sessions/' + (++code);
    DB[sid0] = { owner: UID, active: false, lesson: lid, lessonTitle: M.LESSON_TITLE, createdAt: ts(created), titles: [] }; nS++;
    for (let n = 1; n <= 30; n++) {
      if (R() < 0.05) continue;   // 결석
      let sid = g + String(c).padStart(2, '0') + String(n).padStart(2, '0');
      const raw = R() < 0.01 ? sid.slice(0, 3) + '9' + sid[4] : sid;   // 1%는 학번 잘못 입력
      const uid = 'u' + raw + li, a = ability[sid], at = (k) => ts(created + k * 60e3 + n * 1000);
      DB[sid0 + '/members/' + uid] = { sid: raw, at: at(0) };
      let k = 1;
      for (const [id, it] of Object.entries(M.ITEMS)) {
        if (R() < 0.07) { k++; continue; }
        let v, extra = null;
        if (it.type === 'ox') { const p = id === 'ox-pre' ? a * 0.6 : Math.min(0.98, a * 1.1); v = it.statements.map((s) => (R() < p ? s.a : !s.a)); extra = { conf: pick(['확실해요', '아마도', '잘 모르겠어요']), why: R() < 0.6 ? pick(WHY) : '' }; if (id === 'ox-post' && R() < 0.4) { extra.miss = ['A']; extra.missWhy = pick(MISS); } }
        else if (it.type === 'predict') { v = {}; it.cards.forEach((cd) => { const opts = cd.options || it.options; v[cd.k] = R() < a ? cd.a.slice() : [pick(opts)]; }); }
        else if (it.type === 'exit') { v = { learn: R() < 0.8 ? pick(LEARN) : '', change: R() < 0.5 ? pick(CHANGE) : '', wonder: R() < 0.6 ? pick(WONDER) : '' }; }
        else if (it.type === 'choice') { v = R() < a ? it.a : (it.a + 1) % it.choices.length; }
        else if (it.type === 'numbers') { v = it.fields.map((f) => (R() < a ? f.a : f.a + 1)); }
        else { v = { sim: 1 }; }
        let correct = null; try { correct = M.grade(id, v); } catch (e) {}
        if (it.type.startsWith('sim-')) correct = R() < a;
        const key = lid + '.' + id;
        DB[sid0 + '/answers/' + key + '__' + uid] = { uid, sid: raw, pushId: key, item: id, lesson: lid, title: it.title, value: v, correct, extra, at: at(k++) }; nA++;
      }
      if (R() < 0.5) { const key = lid + '.scene-' + (5 + li); DB[sid0 + '/answers/' + key + '__' + uid] = { uid, sid: raw, pushId: key, item: 'scene-' + (5 + li), lesson: lid, title: '시뮬레이션 직접 해 보기', value: { done: true }, correct: null, at: at(20) }; nA++; }
      if (R() < 0.18) { DB[sid0 + '/questions/q' + uid] = { uid, sid: raw, text: pick(QS), sceneTitle: '3 · 활동', lesson: lid, seen: false, at: at(15) }; nQ++; }
    }
  }
  // 수행평가 점수
  const cls = g + '-' + c, gm = {};
  for (let n = 1; n <= 30; n++) gm[g + String(c).padStart(2, '0') + String(n).padStart(2, '0')] = 1 + Math.floor((n - 1) / 5);
  DB['teachers/' + UID + '/groups/' + TERM + '__' + cls] = { map: gm, at: T0 };
  plan.areas.filter((x) => x.grade === g).forEach((ar) => ar.items.forEach((it) => {
    const data = {};
    for (let n = 1; n <= 30; n++) {
      const sid = g + String(c).padStart(2, '0') + String(n).padStart(2, '0'), a = ability[sid];
      if (R() < 0.03) { data[sid] = { absent: true, tries: [] }; continue; }
      const lv = a > 0.75 ? 0 : a > 0.5 ? 1 : 2, o = { tries: [{ s: it.levels[lv].s, at: T0 + 40 * 864e5 }] };
      if (R() < 0.15) o.tags = [pick(tags)]; if (R() < 0.08) o.memo = '측정값이 다르게 나오자 다시 재 보자고 제안함';
      data[sid] = o;
    }
    DB['teachers/' + UID + '/scores/' + TERM + '__' + cls + '__' + it.id] = { term: TERM, cls, item: it.id, data };
  }));
}
fs.writeFileSync('mockdb.json', JSON.stringify(DB));
console.log('수업', nS, '답', nA, '질문', nQ, '문서', Object.keys(DB).length, 'MB', (fs.statSync('mockdb.json').size / 1e6).toFixed(1));
