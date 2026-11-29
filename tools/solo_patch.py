"""학생 기기에 장면 하나만 띄우는 '혼자 해 보기' 모드 (?s=1&solo=1#장면.단계)
- 이전/다음 넘기기, 목록, 처음/끝 이동을 막고 그 장면에서 직접 조작만 할 수 있게 한다.
- 화면 아래 막대, 도구, 저작권 줄 같은 수업용 장치는 숨긴다."""

CSS = ('\n.solo #bar,.solo #toolbtn,.solo #tools,.solo #kw,.solo #help,.solo #overview,.solo #script,.solo #timer,.solo #rot,.solo .copy,.solo .pushbox,.solo #lvConnect{display:none!important}\n'
       '.solo .ansbtn{display:none!important}\n')

def apply(html):
    assert "STU=Q.get('s')==='1';" in html
    html = html.replace("</style>", CSS + "</style>", 1)
    html = html.replace("STU=Q.get('s')==='1';",
                        "STU=Q.get('s')==='1', SOLO=STU&&Q.get('solo')==='1';\nif(SOLO) document.body.classList.add('solo');", 1)
    html = html.replace("function next(){", "function next(){ if(SOLO)return;", 1)
    html = html.replace("function prev(){", "function prev(){ if(SOLO)return;", 1)
    # 글자 입력 칸에서 누른 키(Backspace·Enter 등)로 화면이 넘어가지 않게
    k = "var tg=e.target&&e.target.tagName, key=e.key;"
    assert k in html
    html = html.replace(k, k + "if(tg==='TEXTAREA'||(tg==='INPUT'&&e.target.type!=='range'))return;", 1)
    k = "addEventListener('keydown',function(e){\n  if(e.ctrlKey||e.metaKey||e.altKey)return;"
    assert k in html
    html = html.replace(k, k + "\n  if(SOLO&&/^(home|end|o|r|h|t|n|k|b|w)$/i.test(e.key))return;", 1)
    c = "  var go=t.closest('[data-go]'); if(go){"
    assert c in html
    html = html.replace(c, "  if(SOLO&&t.closest('[data-go],[data-act]'))return;\n" + c, 1)
    m = "/* ---------- 시작"
    assert m in html
    html = html.replace(m, RULER_SOLO + m, 1)
    return html

# 자 잡기: 학생 기기에서 기회 수 제한 + 기록을 학생 화면(부모 창)에 알림
RULER_SOLO = r"""
/* 학생 혼자 해 보기 · 자 잡기 기회 */
(function(){ if(!SOLO)return;
  var lim=Q.has('tries'), T=+Q.get('tries')||0, used=0, recs=[];
  function btn(){var b=$('#gameBtn');if(!b||!lim)return;b.textContent=used>=T?'기회를 다 썼어요':(used?'다시 (남은 기회 '+(T-used)+'번)':'준비 (기회 '+T+'번)');b.disabled=used>=T}
  window.__rulerBlock=function(){return lim&&used>=T};
  window.__rulerResult=function(cm){used++;recs.push(cm);try{parent.postMessage({type:'ruler',cm:cm},'*')}catch(e){}btn()};
  btn();
})();
"""
