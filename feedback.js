/* 고칠 곳 메모 · 선생님이 검토하면서 화면을 눌러 짧게 메모하고, 모아서 한 번에 보내기
   도구 상자에 단추 두 개를 더함: 「고칠 곳 메모 (M)」, 「메모 모아 보내기」
   메모는 이 기기 브라우저(localStorage 'fbNotes')에 쌓이고, 단원·차시가 달라도 한곳에 모임 */
(function () {
  const KEY = 'fbNotes';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } };
  const save = (a) => { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} };
  let on = false;

  const css = document.createElement('style');
  css.textContent = `
  #fbLayer{position:fixed;inset:0;z-index:9000;cursor:crosshair;background:rgba(255,214,10,.06);outline:6px solid #FFD60A;outline-offset:-6px}
  #fbLayer .fbTip{position:fixed;top:14px;left:50%;transform:translateX(-50%);background:#FFD60A;color:#000;font:700 22px/1.3 Pretendard Variable,system-ui,sans-serif;padding:10px 22px;border-radius:30px;pointer-events:none}
  .fbPin{position:fixed;z-index:9001;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;background:#FF453A;color:#fff;font:800 18px/34px system-ui;text-align:center;box-shadow:0 2px 8px rgba(0,0,0,.5);pointer-events:none}
  #fbBox{position:fixed;z-index:9002;left:50%;bottom:24px;transform:translateX(-50%);width:min(760px,94vw);background:#1c1c1e;border:2px solid #FFD60A;border-radius:22px;padding:18px;box-shadow:0 10px 40px rgba(0,0,0,.6);font-family:Pretendard Variable,system-ui,sans-serif;color:#f5f5f7}
  #fbBox .h{font:700 18px/1.4 inherit;color:#FFD60A;margin-bottom:8px}
  #fbBox textarea{width:100%;box-sizing:border-box;min-height:90px;font:500 22px/1.5 inherit;border-radius:14px;border:1px solid #48484a;background:#000;color:#fff;padding:12px}
  #fbBox .r{display:flex;gap:10px;margin-top:12px;justify-content:flex-end;flex-wrap:wrap}
  #fbBox button{font:700 20px inherit;padding:10px 22px;border-radius:24px;border:0;background:#0A84FF;color:#fff}
  #fbBox button.g{background:#3a3a3c}
  #fbBox button.d{background:#FF453A}
  #fbFab{position:fixed;z-index:8999;right:28px;bottom:150px;width:84px;height:84px;border-radius:50%;border:0;background:#FFD60A;color:#000;font:800 20px/1.1 Pretendard Variable,system-ui,sans-serif;box-shadow:0 4px 16px rgba(0,0,0,.5)}
  #fbFab b{position:absolute;top:-6px;right:-6px;min-width:30px;height:30px;border-radius:15px;background:#FF453A;color:#fff;font:800 17px/30px system-ui}`;
  document.head.appendChild(css);

  const scenes = () => [...document.querySelectorAll('section.scene')];
  const cur = () => { const s = scenes(), a = document.querySelector('section.scene.active'); return { i: s.indexOf(a) + 1, n: s.length, title: a ? (a.dataset.title || a.id) : '' }; };
  const stage = () => document.getElementById('stage');
  const page = () => { const m = location.pathname.match(/(g[123]\/.*\.html)$/); return m ? m[1] : (location.pathname.split('/').pop() || location.pathname); };
  const lessonName = () => (document.title || page()).trim();

  function box(html, onReady) {
    close();
    const b = document.createElement('div'); b.id = 'fbBox'; b.className = 'nonav ui'; b.innerHTML = html; document.body.appendChild(b);
    b.addEventListener('keydown', (e) => e.stopPropagation()); b.addEventListener('keyup', (e) => e.stopPropagation());
    onReady && onReady(b); return b;
  }
  function close() { const b = document.getElementById('fbBox'); if (b) b.remove(); }
  function pins() {
    document.querySelectorAll('.fbPin').forEach((p) => p.remove());
    if (!on) return;
    const st = stage(), r = st ? st.getBoundingClientRect() : { left: 0, top: 0, width: innerWidth, height: innerHeight }, c = cur(), pg = page();
    load().forEach((m, k) => {
      if (m.page !== pg || m.scene !== c.i) return;
      const p = document.createElement('div'); p.className = 'fbPin'; p.textContent = k + 1;
      p.style.left = (r.left + m.x / 1920 * r.width) + 'px'; p.style.top = (r.top + m.y / 1080 * r.height) + 'px'; document.body.appendChild(p);
    });
  }

  function setOn(v) {
    on = v; let L = document.getElementById('fbLayer');
    if (!on) { if (L) L.remove(); close(); pins(); return; }
    if (!L) {
      L = document.createElement('div'); L.id = 'fbLayer'; L.className = 'nonav ui'; L.innerHTML = '<div class="fbTip">고칠 곳을 누르세요 · 끝내려면 M 또는 Esc</div>'; document.body.appendChild(L);
      L.addEventListener('pointerdown', (e) => {
        e.preventDefault(); e.stopPropagation();
        const st = stage(), r = st ? st.getBoundingClientRect() : { left: 0, top: 0, width: innerWidth, height: innerHeight };
        const x = Math.round((e.clientX - r.left) / r.width * 1920), y = Math.round((e.clientY - r.top) / r.height * 1080), c = cur();
        const p = document.createElement('div'); p.className = 'fbPin'; p.style.background = '#FFD60A'; p.style.color = '#000'; p.textContent = '+'; p.style.left = e.clientX + 'px'; p.style.top = e.clientY + 'px'; document.body.appendChild(p);
        box(`<div class="h">${c.i}번 화면 · ${c.title}</div><textarea placeholder="무엇을 고칠까요? (키보드 마이크로 말해도 돼요)"></textarea>
          <div class="r"><button class="g" data-a="x">취소</button><button data-a="s">저장</button></div>`, (b) => {
          const ta = b.querySelector('textarea'); setTimeout(() => ta.focus(), 50);
          b.addEventListener('click', (ev) => {
            const a = ev.target.dataset.a; if (!a) return;
            if (a === 's' && ta.value.trim()) { const n = load(); n.push({ page: page(), lesson: lessonName(), scene: c.i, sceneTitle: c.title, x, y, text: ta.value.trim(), time: Date.now() }); save(n); }
            close(); setOn(false); fab();
          });
        });
      });
    }
    pins();
  }

  function report() {
    const n = load(); if (!n.length) return '고칠 곳 메모가 없어요.';
    const byPage = {}; n.forEach((m) => { (byPage[m.page] = byPage[m.page] || []).push(m); });
    let s = `고칠 곳 메모 ${n.length}개\n`;
    Object.keys(byPage).forEach((pg) => {
      const a = byPage[pg].sort((p, q) => p.scene - q.scene || p.time - q.time);
      s += `\n■ ${a[0].lesson} (${pg})\n`;
      a.forEach((m) => { const pos = (m.x < 640 ? '왼쪽' : m.x > 1280 ? '오른쪽' : '가운데') + (m.y < 360 ? ' 위' : m.y > 720 ? ' 아래' : ''); s += `- ${m.scene}번 화면 「${m.sceneTitle}」 ${pos} (x${m.x}, y${m.y}): ${m.text}\n`; });
    });
    return s;
  }
  function openList() {
    const txt = report(), n = load().length;
    box(`<div class="h">메모 ${n}개 · 아래 글을 Claude에게 한 번에 붙여 넣으세요</div><textarea readonly style="min-height:260px;font-size:18px">${txt.replace(/</g, '&lt;')}</textarea>
      <div class="r"><button class="d" data-a="clr">모두 지우기</button><button class="g" data-a="dl">파일로 받기</button><button class="g" data-a="x">닫기</button><button data-a="cp">복사하기</button></div>`, (b) => {
      b.addEventListener('click', async (ev) => {
        const a = ev.target.dataset.a; if (!a) return;
        if (a === 'cp') { try { await navigator.clipboard.writeText(txt); ev.target.textContent = '복사했어요!'; } catch (e) { const t = b.querySelector('textarea'); t.select(); document.execCommand('copy'); ev.target.textContent = '복사했어요!'; } return; }
        if (a === 'dl') { const u = URL.createObjectURL(new Blob([txt], { type: 'text/plain' })), l = document.createElement('a'); l.href = u; l.download = '고칠곳메모_' + new Date().toISOString().slice(0, 10) + '.txt'; l.click(); return; }
        if (a === 'clr') { if (ev.target.dataset.sure) { save([]); pins(); close(); fab(); } else { ev.target.dataset.sure = 1; ev.target.textContent = '한 번 더 누르면 지워요'; } return; }
        close();
      });
    });
  }

  /* 검토 모드: 켜 두면 화면에 노란 「메모」 단추가 떠 있음 (수업 때는 꺼 두기) */
  const review = () => { try { return localStorage.getItem('fbReview') === '1'; } catch (e) { return false; } };
  function fab() {
    let f = document.getElementById('fbFab');
    if (!review()) { if (f) f.remove(); return; }
    if (!f) { f = document.createElement('button'); f.id = 'fbFab'; f.className = 'ui'; document.body.appendChild(f); f.addEventListener('click', (e) => { e.stopPropagation(); setOn(!on); }); }
    const n = load().length; f.innerHTML = '메모' + (n ? '<b>' + n + '</b>' : '');
  }
  function addButtons() {
    const t = document.getElementById('tools'); if (!t || t.querySelector('[data-fb]')) return;
    const b1 = document.createElement('button'); b1.dataset.fb = 'rev';
    const lab = () => { b1.textContent = review() ? '검토 모드 끄기' : '검토 모드 켜기 (메모 단추)'; };
    const b2 = document.createElement('button'); b2.dataset.fb = 'list'; b2.textContent = '메모 모아 보내기';
    b1.addEventListener('click', (e) => { e.stopPropagation(); try { localStorage.setItem('fbReview', review() ? '0' : '1'); } catch (er) {} lab(); fab(); });
    b2.addEventListener('click', (e) => { e.stopPropagation(); setOn(false); openList(); });
    lab(); t.appendChild(b1); t.appendChild(b2); fab();
  }
  addEventListener('keydown', (e) => {
    if (e.target.closest && e.target.closest('input,textarea,#fbBox')) return;
    if (e.key === 'm' || e.key === 'M' || e.key === 'ㅡ') { setOn(!on); e.preventDefault(); }
    else if (e.key === 'Escape' && on) setOn(false);
  }, true);
  /* 장면이 바뀌면 그 장면의 핀만 보이게 */
  new MutationObserver(() => on && pins()).observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ['class'] });
  addEventListener('resize', () => on && pins());
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addButtons); else addButtons();
  window.FEEDBACK = { report, open: openList, toggle: () => setOn(!on) };
})();
