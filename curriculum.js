// 교육과정 틀: 학년 · 단원 · 차시 · 성취기준 (2022 개정 과학과 교육과정, 교육부 고시 제2022-33호 [별책 9])
// 새 단원을 만들면 여기에 단원과 차시를 더하면 수업 기록 · 세특 초안이 자동으로 따라와요.
// 교과서 쪽수는 출판사가 정해지면 lessons[].pages 에 넣어요.

export const STANDARDS = {
  '9과03-01': '온도와 열평형 과정을 물질을 구성하는 입자들의 배치나 움직임 등으로 설명할 수 있다.',
  '9과03-02': '열은 전도, 대류, 복사로 전달됨을 알고, 열전달 과정을 모형 등을 사용하여 다양하게 표현할 수 있다.',
  '9과03-03': '물질에 따라 비열과 열팽창 정도가 다름을 알고, 이러한 성질이 일상생활에서 유용하게 활용됨을 인식할 수 있다.',
  '9과05-01': '물체에 작용하는 힘을 화살표를 이용하여 나타내고, 힘의 평형을 이루는 조건을 설명할 수 있다.',
  '9과05-02': '중력, 탄성력, 마찰력, 부력을 이해하고, 각 힘의 특징을 크기와 방향으로 설명할 수 있다.',
  '9과05-03': '알짜힘이 0이 아닐 때 물체의 운동 상태가 변함을 알고, 그 예를 조사하여 분류할 수 있다.',
  '9과05-04': '다양한 사례에서 작용하는 힘과 힘의 평형 관계를 설명하고, 일상생활에서 힘의 특징을 이용한 기구나 장치를 설계할 수 있다.',
  '9과06-01': '압력의 의미를 알고, 기체의 압력을 입자의 운동으로 설명할 수 있다.',
  '9과06-02': '기체의 압력과 부피 관계를 실험 결과로부터 알아내고, 이를 입자 모형으로 해석할 수 있다.',
  '9과06-03': '기체의 온도와 부피 관계를 실험 결과로부터 알아내고, 이를 입자 모형으로 해석할 수 있다.',
};
// 세특 문장에 쓰는 짧은 이름
export const STD_SHORT = {
  '9과03-01': '온도와 열평형의 입자 모형 설명',
  '9과03-02': '열의 이동 방식과 모형 표현',
  '9과03-03': '비열과 열팽창의 활용',
  '9과05-01': '힘의 표현과 평형',
  '9과05-02': '여러 가지 힘의 특징',
  '9과05-03': '알짜힘과 운동 상태 변화',
  '9과05-04': '힘의 평형 관계와 장치 설계',
  '9과06-01': '압력과 기체의 압력',
  '9과06-02': '기체의 압력과 부피 관계',
  '9과06-03': '기체의 온도와 부피 관계',
};

export const UNITS = [
  {
    id: 'heat', grade: 1, course: '과학1', no: 3, title: '열', area: '운동과 에너지', dir: 'heat/',
    standards: ['9과03-01', '9과03-02', '9과03-03'],
    lessons: [
      { id: 'heat-1', n: 1, title: '온도와 입자 운동', std: ['9과03-01'] },
      { id: 'heat-2', n: 2, title: '열평형', std: ['9과03-01'] },
      { id: 'heat-3', n: 3, title: '전도', std: ['9과03-02'] },
      { id: 'heat-4', n: 4, title: '대류와 복사', std: ['9과03-02'] },
      { id: 'heat-5', n: 5, title: '열의 이동 정리 · 단열', std: ['9과03-02'] },
      { id: 'heat-6', n: 6, title: '비열', std: ['9과03-03'] },
      { id: 'heat-7', n: 7, title: '열팽창', std: ['9과03-03'] },
      { id: 'heat-8', n: 8, title: '단원 정리 · 열 사용 설명서', std: ['9과03-01', '9과03-02', '9과03-03'] },
    ],
  },
  {
    id: 'force', grade: 1, course: '과학1', no: 5, title: '힘의 작용', area: '운동과 에너지',
    standards: ['9과05-01', '9과05-02', '9과05-03', '9과05-04'],
    lessons: [
      { id: 'force-1', n: 1, title: '힘의 표현', std: ['9과05-01'] },
      { id: 'force-2', n: 2, title: '힘의 평형', std: ['9과05-01'] },
      { id: 'force-3', n: 3, title: '중력', std: ['9과05-02'] },
      { id: 'force-4', n: 4, title: '탄성력', std: ['9과05-02'] },
      { id: 'force-5', n: 5, title: '마찰력', std: ['9과05-02'] },
      { id: 'force-6', n: 6, title: '부력', std: ['9과05-02'] },
      { id: 'force-7', n: 7, title: '힘과 운동 · 단원 정리', std: ['9과05-03', '9과05-04'] },
    ],
  },
  {
    id: 'gas', grade: 1, course: '과학1', no: 6, title: '기체의 성질', area: '물질',
    standards: ['9과06-01', '9과06-02', '9과06-03'],
    // 5차시는 형성평가, 9차시는 대단원 마무리라 수업 화면이 없어요.
    lessons: [
      { id: 'gas-1', n: 1, title: '기체의 압력', std: ['9과06-01'], page: 'gas1.html' },
      { id: 'gas-2', n: 2, title: '기체의 압력과 부피 (탐구)', std: ['9과06-02'], page: 'gas2.html' },
      { id: 'gas-3', n: 3, title: '보일 법칙', std: ['9과06-02'], page: 'gas3.html' },
      { id: 'gas-4', n: 4, title: '생활 속 압력과 부피', std: ['9과06-02'], page: 'gas4.html' },
      { id: 'gas-6', n: 6, title: '기체의 온도와 부피 (탐구)', std: ['9과06-03'], page: 'gas6.html' },
      { id: 'gas-7', n: 7, title: '샤를 법칙', std: ['9과06-03'], page: 'gas7.html' },
      { id: 'gas-8', n: 8, title: '생활 속 온도와 부피 · 단원 정리', std: ['9과06-03'], page: 'gas8.html' },
    ],
  },
];

// 활동마다 따로 정할 때 (없으면 차시의 성취기준을 따라요)
const ITEM_STD = {
  'force-7|sim-motion': ['9과05-03'],
  'force-7|predict-why': ['9과05-03'],
};

export const LESSONS = {};
UNITS.forEach((u) => u.lessons.forEach((l) => { LESSONS[l.id] = { ...l, unit: u }; }));
export const LESSON_IDS = Object.keys(LESSONS);

export function lessonOf(id) { return LESSONS[id] || null; }
export function topicOf(id) { const l = LESSONS[id]; return l ? l.title : ''; }
export function stdOf(lesson, item) { return ITEM_STD[lesson + '|' + item] || (LESSONS[lesson] ? LESSONS[lesson].std : []); }
