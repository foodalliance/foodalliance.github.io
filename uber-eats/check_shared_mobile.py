"""Test the published and historical layouts offline. No external requests, submissions or tag manager."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlsplit,unquote
import os, sys
from check_home_mobile import local_only,HOST,PREFIX,ROOT
WIDTHS={320:620,375:730,390:844,430:900,760:950,860:800,900:885,1020:800,1024:820,1100:830,1280:900,1440:900}
pages=sorted(f.parent.relative_to(ROOT).as_posix() for f in ROOT.rglob("index.html") if 'node_modules' not in f.parts and f.parent.name!='watermark')
main=['.','getting-started','blog/new-branch','frontdesk','menu-editing','bank-setup','privacy-policy','menu-editing/items','order-management','blog/merchant-support','faq','home-a1','tools']
def review(b,width,checks,more=False,router=local_only,domain='https://'+HOST+PREFIX,output=None):
    ctx=b.new_context(viewport={'width':width,'height':WIDTHS[width]},is_mobile=width<=760,has_touch=width<=760,offline=True,service_workers='block',reduced_motion='reduce',locale='zh-TW')
    ctx.route('**/*',router)
    tab=ctx.new_page()
    tab.set_default_timeout(2100)
    tab.add_init_script("""document.addEventListener('submit',e=>e.preventDefault(),true);
      document.addEventListener('click',e=>{const a=e.target.closest('a');if(a){window.tap=a.getAttribute('href');e.preventDefault()}},true)""")
    errs=[];bad=[]
    tab.on("pageerror",lambda e:errs.append(str(e)[:100]))
    def picture(s):
        if output and width in [320,390,1024,1440] and (i<6 or tag in ('privacy-policy','news')):
            tab.screenshot(path=str(output/(str(width)+'-'+str(i)+'-'+s+'.png')),animations='disabled')
    for i,tag in enumerate(checks):
        errs.clear()
        try:
            tab.goto(domain+(''if tag=='.'else tag.strip('/')+'/'),wait_until='load',timeout=9500)
            tab.evaluate('document.fonts.ready.then(()=>true)')
            tab.evaluate("()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done(true))))")
            menu=tab.locator('header #nav.td-nav')
            toggle=tab.locator('header button[aria-controls="nav"]')
            assert menu.count()==1 and toggle.count()==1, 'one primary menu'
            assert tab.locator('h1').count()==1,'heading'
            dims=tab.evaluate("""() => [innerWidth,document.documentElement.scrollWidth,...[document.querySelector('header .brand'), document.querySelector('header a[data-line]'),document.querySelector('header button[aria-controls="nav"]')].map(t=>{if(!t)return [0,0,0];const r=t.getBoundingClientRect();return [Math.round(r.x),Math.round(r.right),Math.round(r.height)]})]""")
            assert dims[1]<=dims[0]+1 and dims[2][1] <=dims[3][0]+1 and dims[3][1]<=dims[0]+1, ('header limits',dims)
            assert menu.locator('a').count()==36, 'links'
            touch=(width<=1020)
            assert toggle.is_visible()==touch,('breakpoint',dims)
            if touch:
                assert dims[3][1]<=dims[4][0]+1 and dims[4][1]<=dims[0]+1,('CTA overlap',dims)
                assert not menu.is_visible(), 'menu closed'
                if width<=760:toggle.tap()
                else:toggle.click()
                assert toggle.get_attribute('aria-expanded')=='true' and menu.is_visible(),'open'
            if more:picture("nav")
            menu.locator(':scope >details >summary').first.click()
            submenu=menu.locator('.join-menu').last
            submenu.locator('summary').click()
            bank=submenu.locator('a[href$="/bank-setup/"]')
            assert bank.is_visible(),'bank visible'
            if more: picture('bank')
            if touch:
                bank.click()
                assert tab.evaluate('window.tap').endswith('/bank-setup/') and not menu.is_visible(),'go to bank and close'
                toggle.click()
            menu.locator(':scope >details >summary').nth(1).click()
            tools=menu.locator('.utility-menu')
            tools.locator('summary').click()
            assert tools.locator('a:visible').count()==3,'three tools'
            tools.locator('a').nth(1).click()
            assert tab.evaluate('window.tap').endswith('/watermark-tool/'),'tool link'
            if touch:
                assert not menu.is_visible(),'tools close'
                toggle.click()
                tab.keyboard.press('Escape')
                assert not menu.is_visible() and toggle.get_attribute('aria-expanded')=='false','escape'
            if more:picture('closed')
            for link in tab.locator('a[href^="https://forms.gle/"]').all():
                if not link.is_visible():continue
                n=tab.evaluate('()=> (window.dataLayer||[]).filter(x=>x.event==="click_google_form").length')
                link.click()
                assert tab.evaluate('()=> (window.dataLayer||[]).filter(x=>x.event==="click_google_form").length')==n+1,'one form event'
            if errs:raise Exception(str(errs[:2]))
        except Exception as e:
            msg=[tag,str(e).split('Call log:')[0][:128],errs[:2]]
            print('FAIL',width,msg,flush=True);bad.append(msg)
    ctx.close()
    print('PASS',width,len(checks)-len(bad),'/',len(checks),flush=True)
    return bad
if __name__=='__main__':
    with sync_playwright()as pw:
        browser=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"),args=['--disable-background-networking','--disable-extensions','--disable-component-update','--disable-sync'])
        failures=[]
        for key in sys.argv[1:]or ['390','1440','320','900','1024','375','430']:
            width=int(key)
            checks=pages if width in (390,1440) and not os.getenv('SHORT') else main
            failures+=review(browser,width,checks,True,output=Path(os.environ['PIC']) if 'PIC' in os.environ else None)
        browser.close()
        sys.exit(bool(failures))
