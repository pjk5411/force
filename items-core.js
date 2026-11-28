// 모든 차시가 함께 쓰는 채점 도구
// 각 차시 문항 파일(force-N.items.js)이 이 파일을 불러서 grade, score 를 만듭니다.

const sameSet = (a, b) => (a || []).slice().sort().join(',') === (b || []).slice().sort().join(',');
const cardOptions = (it, c) => c.options || it.options;

export function makeGrade(ITEMS) {
  // 맞으면 true, 틀리면 false, 채점이 없는 활동은 null
  return function grade(id, value) {
    const it = ITEMS[id];
    if (!it || value == null) return null;
    if (it.type === 'ox') return it.statements.every((s, i) => value[i] === s.a);
    if (it.type === 'predict') return it.cards.every((c) => sameSet(value[c.k], c.a));
    if (it.type === 'choice') return value === it.a;
    if (it.type === 'numbers') return it.fields.every((f, i) => Math.abs(Number(value[i]) - f.a) < 1e-9);
    if (it.type.startsWith('sim-') && typeof it.ok === 'function') return !!it.ok(value);
    return null;
  };
}

export function makeScore(ITEMS) {
  // 여러 칸짜리 활동은 몇 개 맞았는지 셉니다. { ok, total } · 한 칸짜리는 null
  return function score(id, value) {
    const it = ITEMS[id];
    if (!it || value == null) return null;
    if (it.type === 'ox') return { ok: it.statements.filter((s, i) => value[i] === s.a).length, total: it.statements.length };
    if (it.type === 'predict') return { ok: it.cards.filter((c) => sameSet(value[c.k], c.a)).length, total: it.cards.length };
    if (it.type === 'numbers') return { ok: it.fields.filter((f, i) => Math.abs(Number(value[i]) - f.a) < 1e-9).length, total: it.fields.length };
    return null;
  };
}

export { cardOptions };
