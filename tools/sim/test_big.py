import asyncio, subprocess, sys, json, time, os
from playwright.async_api import async_playwright
ROOT='/home/claude/science-class'; BIG='/home/claude/build/big'; MOCK='/home/claude/build/mock'
async def route(r):
    u=r.request.url
    if 'gstatic.com/firebasejs' in u:
        if 'firestore' in u: return await r.fulfill(path=BIG+'/firestore.js', content_type='text/javascript')
        if 'auth' in u: return await r.fulfill(path=MOCK+'/auth.js', content_type='text/javascript')
        return await r.fulfill(body='export function initializeApp(){return {}}', content_type='text/javascript')
    if u.endswith('/__mockdb.json'): return await r.fulfill(path=BIG+'/mockdb.json', content_type='application/json')
    if u.startswith('http://localhost'): return await r.continue_()
    return await r.fulfill(body='', status=200)
B='http://localhost:8140/'
async def main():
    srv=subprocess.Popen([sys.executable,'-m','http.server','8140','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    await asyncio.sleep(1); errs=[]; res=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        ctx=await b.new_context(viewport={'width':1600,'height':900}); await ctx.route('**/*',route)
        await ctx.grant_permissions(['clipboard-read','clipboard-write'], origin='http://localhost:8140')
        r=await ctx.new_page(); r.set_default_timeout(600000); r.on('pageerror',lambda e:errs.append(str(e)))
        r.on('dialog', lambda d: asyncio.ensure_future(d.accept()))
        async def step(name, fn, done):
            r0=await r.evaluate('window.__reads||0'); t=time.time(); await fn(); await done(); dt=time.time()-t; r1=await r.evaluate('window.__reads||0')
            if '새로고침' in name: r0=0
            res.append((name, round(dt,1), r1-r0)); print(f'{name}: {dt:.1f}초, 읽기 {r1-r0}', flush=True)
        await r.goto(B+'records.html'); await r.wait_for_timeout(1500)
        await step('처음 열기 + 끝난 수업 210개 요약(밀린 것 한꺼번에)', lambda: r.click('#bLogin'), lambda: r.wait_for_function("document.querySelector('#load').textContent.includes('학생 9') && !window.__maint_busy", timeout=900000))
        await r.wait_for_function("!document.querySelector('#load').textContent.includes('정리')", timeout=900000)
        print('  writes:', await r.evaluate('window.__writes'), '| load:', await r.text_content('#load'))
        await step('학생 찾기 1명(요약에서)', lambda: r.fill('#q','10305'), lambda: r.wait_for_selector('#dft'))
        print('  draft len:', len(await r.input_value('#dft')))
        await step('다른 학생', lambda: r.fill('#q','20517'), lambda: r.wait_for_function("document.querySelector('#stuPage h2') && document.querySelector('#stuPage h2').textContent.includes('20517') && document.querySelector('#dft')"))
        await step('학급별 1-1(처음)', lambda: r.click('nav [data-tab="cls"]'), lambda: r.wait_for_selector('#clsT'))
        st=await r.locator('#clsT .st').all_text_contents(); print('  상태:', {k:st.count(k) for k in set(st)})
        await step('학급별 3-7(처음)', lambda: r.click('[data-ck="307"]'), lambda: r.wait_for_function("document.querySelector('#clsT') && document.querySelector('[data-ck=\"307\"]').classList.contains('sel')"))
        async def bk():
            async with r.expect_download(timeout=900000) as dl: await r.click('nav [data-tab="adm"]'); await r.wait_for_timeout(500); await r.click('#bkBtn')
            d=await dl.value; await d.save_as(BIG+'/backup_big.xlsx')
        await step('학기 말 백업(요약으로)', bk, lambda: asyncio.sleep(0))
        await b.close()
    srv.terminate(); print('errors', json.dumps(errs, ensure_ascii=False)[:500])
    json.dump(res, open(BIG+'/res.json','w'), ensure_ascii=False)
asyncio.run(main())
