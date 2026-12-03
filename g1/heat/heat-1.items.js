// 열 1차시 「온도와 입자 운동」에서 학생 기기로 보내는 활동과 정답
import { makeGrade, makeScore } from '../../items-core.js?v=20261202i';

export const LESSON_ID = 'heat-1';
export const LESSON_TITLE = '열 1차시 · 온도와 입자 운동';

const OX = [
  { t: '뜨거운 물을 이루는 입자는 찬물을 이루는 입자보다 활발하게 움직인다.', a: true },
  { t: '얼음물 속의 물 입자는 움직이지 않는다.', a: false },
  { t: '물을 가열하면 물 입자 하나하나의 크기가 커진다.', a: false },
  { t: '동전을 망치로 여러 번 두드리면 동전의 온도가 올라간다.', a: true },
];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-temp': { type: 'predict', title: '예상하기 · 입자는 어떻게 움직일까?', guide: '카드마다 하나씩 골라 보세요.', cards: [
    { k: 'A', t: '뜨거운 물의 입자는 찬물의 입자보다', options: ['더 활발하게 움직인다', '더 둔하게 움직인다', '똑같이 움직인다'], a: ['더 활발하게 움직인다'] },
    { k: 'B', t: '아주 차가운 물의 입자는', options: ['멈춰 있다', '느리지만 계속 움직인다'], a: ['느리지만 계속 움직인다'] },
    { k: 'C', t: '잉크 한 방울을 떨어뜨리면 더 빨리 퍼지는 쪽은', options: ['뜨거운 물', '찬물', '똑같다'], a: ['뜨거운 물'] },
  ] },
  'q-model': { type: 'choice', title: '확인 문제 · 입자 모형', guide: '화살표가 길수록 빠르게 움직여요. 온도가 높은 것부터 차례로 나열하면?', choices: ['① (가) > (나) > (다)', '② (나) > (가) > (다)', '③ (다) > (가) > (나)', '④ 모두 같다'], a: 1 },
  'q-fridge': { type: 'choice', title: '확인 문제 · 냉장고 속 음료', guide: '실온에 있던 음료수를 냉장고에 넣어 두었다. 음료수를 이루는 입자는?', choices: ['① 입자 운동이 활발해진다.', '② 입자 운동이 둔해진다.', '③ 입자가 움직임을 멈춘다.', '④ 입자의 크기가 작아진다.'], a: 1 },
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': { type: 'exit', title: '나가기 질문', guide: '오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.', fields: [
    { k: 'learn', label: '오늘 새로 알게 된 것', ph: '예) 온도는 입자 운동이 활발한 정도를 나타낸다.' },
    { k: 'change', label: '생각이 바뀐 점', ph: '예) 처음엔 찬물 속 입자는 멈춰 있다고 생각했는데, 지금은 ~라고 생각해요.' },
    { k: 'wonder', label: '아직 궁금한 것', ph: '예) 입자가 완전히 멈추는 온도도 있을까?' }] },
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
