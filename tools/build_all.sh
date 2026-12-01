#!/bin/bash
# 수업 화면(lesson1~7)과 2~7차시 활동지를 한 번에 다시 만든다.
# 사용: tools/build_all.sh 새버전 [활동지_출력_폴더]   (저장소 어디서 실행해도 됨)
# 원본: 저장소의 index.html(힘의 작용 원본 화면), 활동지 틀: tools/worksheet_template.docx
set -e
V=${1:?버전 예: 20261201e}; R=$(cd "$(dirname "$0")/.." && pwd); T=$R/tools; OUT=${2:-$R/../worksheets_out}
mkdir -p "$OUT"; cd "$R"
python3 $T/build_force1.py $R/index.html lesson1.html $V
python3 $T/build_lessons.py $R/index.html . $V >/dev/null
python3 $T/build_worksheets.py $T/worksheet_template.docx . "$OUT" $R/index.html >/dev/null
OLD=$(grep -o "v=2026[0-9a-z]*" live-tv.js | head -1 | cut -c3-); [ -n "$OLD" ] && [ "$OLD" != "$V" ] && sed -i "s/$OLD/$V/g" live-tv.js student.html remote.html student-sims.js force-1.items.js names.js illust.js games.js records.html lessons.html grade.html xlsx-lite.js
echo "수업 화면 · 활동지 다시 만듦 ($V) · 활동지: $OUT"
