import asyncio,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1560,'height':720})
        errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
        await pg.goto('file:///home/claude/dis/eng/t.html'); await pg.wait_for_timeout(1200)
        scenes=[('cp',"X.S.scr='cp'"),('cpbar',"X.S.bar={type:'bri',t:5}"),('bakim',"X.S.scr='bakim'"),('bakim1',"X.S.scr='bakim';X.S.bk.sub=1"),('bakim3',"X.S.scr='bakim';X.S.bk.sub=3"),('alert',"X.S.bk.sub=0;X.S.scr='home';X.S.bk.state=1;X.S.bk.q=[0];X.S.bk.qi=0;X.S.bk.until=1e9"),('alert2',"X.S.bk.q=[2];"),("home","X.S.scr='home'"),("settings","X.S.scr='settings';X.S.page=0"),("settings_t2","X.S.scr='settings';X.S.tab=2"),("opt","X.S.scr='opt';X.S.optId='f_cycle'"),("theme","X.S.scr='theme'"),("dashsel","X.S.scr='dashsel'"),("night","X.S.scr='night'"),("bsd","X.S.scr='bsd'"),("cam","X.S.scr='cam'")]
        for n,c in scenes:
            await pg.evaluate(c); await pg.wait_for_timeout(250)
            await pg.screenshot(path=f's_{n}.png')
        print(errs[:10])
        await b.close()
asyncio.run(main())
