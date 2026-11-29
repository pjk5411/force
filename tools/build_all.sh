#!/bin/bash
# 수업 화면과 활동지를 한 번에 다시 만든다. 사용: ./build_all.sh 버전
set -e
V=${1:?버전}; SRC=/mnt/user-data/uploads/33016233-index.html; B=/home/claude/build
cd /home/claude/science-class
python3 $B/build_force1.py $SRC lesson1.html $V
python3 $B/build_lessons.py $SRC . $V >/dev/null
python3 $B/build_worksheets.py /home/claude/ws/v2m.docx . /home/claude/ws/out $SRC >/dev/null
OLD=$(grep -o "v=2026[0-9a-z]*" live-tv.js | head -1 | cut -c3-); [ -n "$OLD" ] && sed -i "s/$OLD/$V/g" live-tv.js student.html remote.html student-sims.js force-1.items.js names.js records.html lessons.html grade.html xlsx-lite.js
echo "수업 화면 · 활동지 다시 만듦 ($V)"
