"""원본(출판사) 그림을 직접 그린 일러스트로 바꾼다. <img src="data:..."> → <svg class="ill" data-ill="이름"> (illust.js가 그림)"""
import re
MAP = {
    '번지점프 하는 사람에게 작용하는 중력과 탄성력': ('bungee', '0 0 580 330'),
    '알루미늄 캔을 쥐는 손': ('can', '0 0 360 220'),
    '골프공을 치는 장면': ('golf', '0 0 360 220'),
    '포수가 공을 받는 장면': ('catch', '0 0 360 220'),
    '배구공을 치는 선수': ('volley', '0 0 360 220'),
    '야구 방망이로 공을 치는 순간과 힘 화살표': ('bat', '0 0 460 400'),
    '책상 위의 책, 물 위에 뜬 오리 인형, 스프링 놀이기구': ('eq3', '0 0 800 260'),
    '키보드 자판을 누르는 손': ('key', '0 0 480 230'),
    '밴드형 시계': ('watch', '0 0 480 230'),
    '밴드로 운동하는 사람': ('band', '0 0 480 230'),
    '책장을 겹친 두 책을 양쪽에서 당기는 두 사람': ('books', '0 0 740 440'),
    '스키 점프 선수': ('ski', '0 0 880 500'),
    '관람차': ('wheel', '0 0 880 500'),
    '농구공을 던지는 선수': ('shoot', '0 0 880 500'),
    '빗면에서 굴러 내리는 공': ('slope', '0 0 480 220'),
    '번지점프 하는 사람': ('fall', '0 0 480 220'),
    '위로 던져 올린 공': ('toss', '0 0 480 220'),
}
# 선생님이 직접 찍은 사진은 그대로 둔다
KEEP = {'나무 스틱을 엇갈리게 끼워 넣는 순서'}
SCRIPT_TAG = '<script src="illust.js?v=%s"></script>\n'

def apply(html):
    def rep(m):
        tag = m.group(0)
        alt = re.search(r'alt="([^"]*)"', tag); alt = alt.group(1) if alt else ''
        if alt in KEEP:
            return tag
        if alt not in MAP:
            raise SystemExit('그림 대응표에 없는 원본 그림: ' + alt)
        key, vb = MAP[alt]
        cls = re.search(r'class="([^"]*)"', tag); cls = (' ' + cls.group(1)) if cls else ''
        st = re.search(r'style="([^"]*)"', tag); st = st.group(1) if st else ''
        st = re.sub(r'object-fit:[^;]*;?', '', st)
        return '<svg class="ill%s" data-ill="%s" viewBox="%s" role="img" aria-label="%s" style="%s;display:block"></svg>' % (cls, key, vb, alt, st)
    html = re.sub(r'<img\b[^>]*src="data:image[^"]*"[^>]*>', rep, html)
    left = [t for t in re.findall(r'<img\b[^>]*src="data:image[^"]*"[^>]*>', html) if not any('alt="%s"' % k in t for k in KEEP)]
    assert not left, left
    # 힘 색 규칙: 탄성력은 파랑 (초록은 운동 방향·속도)
    html = html.replace('<b style="color:#1E8E3E">탄성력</b>', '<b style="color:var(--f2)">탄성력</b>')
    return html
