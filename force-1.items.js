// 1차시 「힘의 표현」에서 학생 기기로 보내는 활동과 정답
// 수업 화면(TV), 학생 화면, 리모컨이 모두 이 파일 하나를 함께 씁니다.
// 문항을 고칠 때는 이 파일만 고치면 세 화면에 모두 반영돼요.

export const LESSON_ID = 'force-1';
export const LESSON_TITLE = '힘의 작용 1차시 · 힘의 표현';

const OX = [
  { t: '힘이 작용하면 물체의 모양만 변한다.', a: false },
  { t: '움직이는 방향만 바뀌어도 물체에 힘이 작용한 것이다.', a: true },
  { t: '힘은 크기만 알면 충분히 나타낼 수 있다.', a: false },
  { t: '크기가 같은 힘이면 어디에, 어느 쪽으로 작용해도 효과가 같다.', a: false },
];

export const ITEMS = {
  'ox-pre': {
    type: 'ox', title: '내 생각 점검 (수업 전)',
    guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.',
    statements: OX,
  },
  'predict': {
    type: 'predict', title: '예상하기 · 무엇이 변할까?',
    guide: '힘을 받으면 무엇이 가장 크게 변할지 예상해서 카드마다 하나씩 고르세요.',
    cards: [
      { k: 'A', t: '알루미늄 캔을 세게 쥔다', a: ['모양'] },
      { k: 'B', t: '정지한 골프공을 살짝 친다', a: ['운동'] },
      { k: 'C', t: '날아오는 야구공을 받는다', a: ['운동'] },
      { k: 'D', t: '날아오는 배구공을 받아친다', a: ['모양'] },
    ],
    options: ['모양', '운동'],
  },
  'sim-arrow': {
    type: 'sim-arrow', title: '실험 · 힘을 화살표로',
    guide: '슬라이더로 화살표를 바꿔 보세요. 미션 화살표를 만들고 「제출」을 누르세요.',
    target: { mag: 5, dir: 0, text: '오른쪽으로 5 N' },
  },
  'q-basic': {
    type: 'choice', title: '확인 문제 · 기본',
    guide: '야구 방망이로 공을 치는 순간 공이 받는 힘을 화살표로 나타냈다. 옳지 않은 것은?',
    choices: [
      '① 힘의 단위는 N(뉴턴)이다.',
      '② 화살표의 방향이 힘의 방향이다.',
      '③ 야구공의 빠르기는 변하지 않는다.',
      '④ 힘을 작용한 순간 야구공의 모양이 변한다.',
      '⑤ 화살표의 길이로 힘의 크기를 표현할 수 있다.',
    ],
    a: 2,
  },
  'q-apply': {
    type: 'numbers', title: '확인 문제 · 적용',
    guide: '1칸이 1 N인 모눈에 힘 A는 2칸, 힘 B는 6칸 길이의 화살표로 그렸다.',
    fields: [
      { label: 'B의 크기', unit: 'N', a: 6 },
      { label: 'B는 A의 몇 배', unit: '배', a: 3 },
    ],
  },
  'ox-post': {
    type: 'ox', title: '내 생각 점검 (수업 후)',
    guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.',
    statements: OX,
  },
};

// 학생 답을 채점합니다. 맞으면 true, 틀리면 false, 채점이 없는 활동은 null.
export function grade(id, value) {
  const it = ITEMS[id];
  if (!it || value == null) return null;
  if (it.type === 'ox') return it.statements.every((s, i) => value[i] === s.a);
  if (it.type === 'predict') return it.cards.every((c) => {
    const v = (value[c.k] || []).slice().sort().join(',');
    return v === c.a.slice().sort().join(',');
  });
  if (it.type === 'sim-arrow') return value.mag === it.target.mag && value.dir === it.target.dir;
  if (it.type === 'choice') return value === it.a;
  if (it.type === 'numbers') return it.fields.every((f, i) => Number(value[i]) === f.a);
  return null;
}

// 여러 칸짜리 활동은 몇 개 맞았는지 셉니다. { ok: 맞은 개수, total: 전체 } · 한 칸짜리는 null
export function score(id, value) {
  const it = ITEMS[id];
  if (!it || value == null) return null;
  if (it.type === 'ox') return { ok: it.statements.filter((s, i) => value[i] === s.a).length, total: it.statements.length };
  if (it.type === 'predict') return { ok: it.cards.filter((c) => (value[c.k] || []).join() === c.a.join()).length, total: it.cards.length };
  if (it.type === 'numbers') return { ok: it.fields.filter((f, i) => Number(value[i]) === f.a).length, total: it.fields.length };
  return null;
}
