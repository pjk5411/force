"""수업 화면의 상대경로(src · href · import · url())가 실제 파일로 있는지 전수 검사한다.

사용: python3 tools/check_links.py
검사 대상: 저장소 루트와 g1/<단원>/ 의 .html · .js (실제로 열리는 화면과 모듈)
건너뜀: 빌드 원본(tools/, g1/*/src/) — 완성 파일이 아니라 조각이라서
깨진 링크가 있으면 파일:줄 과 함께 보여 주고, 하나라도 있으면 종료 코드 1.
"""
import re, sys, pathlib

R = pathlib.Path(__file__).resolve().parents[1]
PAT = re.compile(r'''(?:src|href)\s*=\s*["']([^"']+)["']'''
                 r'''|from\s+['"]([^'"]+)['"]'''
                 r'''|import\s*\(\s*['"]([^'"]+)['"]'''
                 r'''|url\(\s*['"]?([^'")]+)''')
SKIP = ('http://', 'https://', '//', 'data:', 'blob:', 'mailto:', 'tel:', 'javascript:', 'about:', '#')


def targets():
    for p in sorted(R.rglob('*')):
        if not p.is_file() or p.suffix not in ('.html', '.js'):
            continue
        rel = p.relative_to(R)
        if rel.parts[0] in ('tools', '.git', 'worksheets_out') or 'src' in rel.parts:
            continue
        yield p


bad, n = [], 0
for f in targets():
    n += 1
    text = f.read_text(encoding='utf-8', errors='replace')
    for m in PAT.finditer(text):
        ref = next(x for x in m.groups() if x)
        if ref.startswith(SKIP):
            continue
        if '+' in ref or '$' in ref or '{' in ref:
            continue    # 스크립트로 조합하는 주소
        path = ref.split('?')[0].split('#')[0]
        if not path or path.endswith('/'):
            continue
        if not (f.parent / path).exists():
            bad.append((f.relative_to(R), text[:m.start()].count('\n') + 1, ref))

if bad:
    for f, line, ref in bad:
        print(f'{f}:{line}  →  {ref}')
    print(f'\n깨진 링크 {len(bad)}건')
    sys.exit(1)
print(f'깨진 링크 0건 · 검사한 파일 {n}개')
