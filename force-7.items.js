// 7차시 「힘과 운동 · 단원 정리」에서 학생 기기로 보내는 활동과 정답 (build_lessons.py가 만듦)
import { makeGrade, makeScore } from './items-core.js?v=20261129e';

export const LESSON_ID = 'force-7';
export const LESSON_TITLE = '힘의 작용 7차시 · 힘과 운동 · 단원 정리';

const OX = [{"t": "힘이 운동 방향과 같은 방향으로 작용하면 물체는 점점 빨라진다.", "a": true}, {"t": "힘이 운동 방향과 수직으로 작용하면 속력만 변한다.", "a": false}, {"t": "위로 던진 공은 중력 때문에 올라가면서 느려진다.", "a": true}, {"t": "일정한 빠르기로 도는 관람차에는 힘이 작용하지 않는다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  "predict-why": {"type": "predict", "title": "예상하기 · 무엇이 변할까?", "guide": "각 운동에서 무엇이 변하는지 카드마다 골라 보세요.", "options": ["속력만", "방향만", "둘 다"], "cards": [{"k": "A", "t": "빗면을 내려오는 스키 점프 선수", "a": ["속력만"]}, {"k": "B", "t": "일정한 빠르기로 도는 관람차", "a": ["방향만"]}, {"k": "C", "t": "비스듬히 던져 올린 농구공", "a": ["둘 다"]}]},
  "sim-motion": {"type": "sim-motion", "title": "실험 · 힘의 방향과 운동", "guide": "힘의 방향을 바꿔 보며 공의 움직임을 관찰하세요. 미션을 해결하고 「제출」을 누르세요.", "target": {"text": "속력은 그대로이고 운동 방향만 바뀌는 힘을 골라요"}, "ok": (v) => v.dir === '운동 방향과 수직'},
  "q-t1": {"type": "choice", "title": "총정리 1 · 탄성력", "guide": "용수철이 늘어난 길이를 2배로 하면 탄성력의 크기는?", "choices": ["① 그대로", "② 1/2배", "③ 2배", "④ 4배"], "a": 2},
  "q-t2": {"type": "choice", "title": "총정리 2 · 마찰력", "guide": "마찰력의 크기와 관계가 없는 것은?", "choices": ["① 접촉면의 거칠기", "② 물체의 무게", "③ 접촉면의 넓이"], "a": 2},
  "q-t3": {"type": "choice", "title": "총정리 3 · 힘과 운동", "guide": "관람차가 일정한 빠르기로 돌 때 변하는 것은?", "choices": ["① 속력", "② 운동 방향", "③ 질량", "④ 아무것도 변하지 않는다"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
