// 4차시 「탄성력」에서 학생 기기로 보내는 활동과 정답 (build_lessons.py가 만듦)
import { makeGrade, makeScore } from './items-core.js?v=20261129o';

export const LESSON_ID = 'force-4';
export const LESSON_TITLE = '힘의 작용 4차시 · 탄성력';

const OX = [{"t": "탄성력은 물체를 변형시킨 방향과 같은 방향으로 작용한다.", "a": false}, {"t": "용수철이 늘어난 길이가 2배가 되면 탄성력도 2배가 된다.", "a": true}, {"t": "변형된 물체가 원래 모양으로 되돌아가려는 성질을 탄성이라고 한다.", "a": true}, {"t": "고무공을 눌러도 탄성력은 생기지 않는다.", "a": false}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  "sim-spring": {"type": "sim-spring", "title": "실험 · 용수철의 탄성력", "guide": "손이 당기는 힘을 바꿔 보며 늘어난 길이를 관찰하세요. 미션을 해결하고 「제출」을 누르세요.", "target": {"cmPerN": 2, "text": "용수철이 8 cm 늘어나도록 당겨요"}, "ok": (v) => v.f === 4},
  "q-spring": {"type": "numbers", "title": "확인 문제 · 탄성력 계산", "guide": "2 N의 힘으로 당겼더니 4 cm 늘어난 용수철이 있다.", "fields": [{"label": "6 N으로 당기면 늘어난 길이", "unit": "cm", "a": 12}, {"label": "10 cm 늘어났을 때 탄성력", "unit": "N", "a": 5}]},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
