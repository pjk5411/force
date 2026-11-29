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
    k = "addEventListener('keydown',function(e){\n  if(e.ctrlKey||e.metaKey||e.altKey)return;"
    assert k in html
    html = html.replace(k, k + "\n  if(SOLO&&/^(home|end|o|r|h|t|n|k|b|w)$/i.test(e.key))return;", 1)
    c = "  var go=t.closest('[data-go]'); if(go){"
    assert c in html
    html = html.replace(c, "  if(SOLO&&t.closest('[data-go],[data-act]'))return;\n" + c, 1)
    return html
