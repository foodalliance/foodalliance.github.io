"""Offline regression for the two-step guide. No live account or network access."""
from check_home_mobile import HOST, PREFIX, SIZES, local_only, os, sync_playwright, Path

BASE = 'https://' + HOST + PREFIX
PATH = 'two-step-verification/'
SAMPLES = {320, 390, 768, 1366}


def test_guide(browser, width, height):
    context = browser.new_context(viewport=dict(width=width, height=height),
        is_mobile=width <= 760, has_touch=width <= 760, service_workers='block')
    context.route('**/*', local_only)
    page = context.new_page()
    page.set_default_timeout(5500)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.goto(BASE + PATH)
    page.evaluate('document.fonts.ready.then(() => true)')
    page.add_style_tag(content='html{scroll-behavior:auto!important}')
    assert page.locator('.ts img').count() == 15
    page.evaluate("document.querySelectorAll('.ts img').forEach(i=>i.loading='eager')")
    page.wait_for_function("()=>[...document.querySelectorAll('.ts img')].every(i=>i.naturalWidth>=651&&i.src.endsWith('-screen.webp')&&i.naturalHeight===Number(i.getAttribute('height')))")
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), width
    assert page.locator('.ts-routes a').count() == 4
    for link in page.locator('.ts-routes a').all():
        assert link.bounding_box()['height'] >= 44
    if width in SAMPLES:
        if os.getenv('QA_OUT'):
            page.screenshot(path=str(Path(os.environ['QA_OUT']) / f'guide-{width}.png'),full_page=True)
        for target in ('manager','passkey','verification','help'):
            page.locator(f'.ts-routes a[href="#{target}"]').click()
            page.wait_for_function("""s=>{const y=document.getElementById(s).getBoundingClientRect().top;
              const h=document.querySelector('.site-header').getBoundingClientRect().bottom;
              return y>=h-1 && y<h+50}""",arg=target)
        for button in page.locator('.ts .tutorial-image').all():
            button.click()
            page.locator('dialog[open] img').first.wait_for()
            tabs = page.locator('dialog[open] .image-picks button')
            assert tabs.all_text_contents()==['完整畫面','局部圖解','局部截圖']
            page.wait_for_function('()=>document.querySelector("dialog[open] img").naturalWidth>=651')
            assert page.locator('dialog[open] img').evaluate('(i)=>i.height<=i.closest(".image-viewport").clientHeight+2'),(width,button.get_attribute('aria-label'))
            page.locator("dialog[open] .image-enlarge").click()
            if '右下角的帳戶圖示' in button.get_attribute('aria-label'):
                page.wait_for_function('()=>{const v=document.querySelector("dialog[open] .image-viewport");return v.scrollLeft>0 && v.scrollTop>0}')
            page.locator("dialog[open] .image-enlarge").click()
            tabs.last.click()
            page.wait_for_function("""()=>{const i=document.querySelector("dialog[open] img");return i.src.endsWith(".webp")&&i.complete&&i.naturalWidth>=320}""")
            page.locator("dialog[open] .image-enlarge").click()
            assert page.locator("dialog[open] .zoomed").count()==1
            if '管理 Uber 帳戶' in button.get_attribute('aria-label'):
                assert page.locator('dialog[open] .image-viewport').evaluate('(v)=>v.scrollLeft < 4')
            tabs.nth(1).click()
            page.wait_for_function("""()=>document.querySelector("dialog[open] img").naturalWidth>=1280""")
            page.locator('dialog[open] [aria-label="關閉圖片"]').click()
            assert not page.locator('dialog[open]').count()
        for summary in page.locator('.ts summary').all():
            summary.click()
        assert page.locator('.ts details[open]').count() == 6
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.goto(BASE + 'backend/#help')
        page.locator('#help a[href$="/'+PATH+'"]').click()
        page.wait_for_url(BASE + PATH)
        page.goto(BASE+'guides/')
        for term in ['2FA','換手機','通行金鑰','收不到驗證碼']:
            page.locator('[aria-label="搜尋操作教學"]').fill(term)
            page.locator('.directory a[href$="/'+PATH+'"]').first.wait_for()
        page.goto(BASE)
        if page.locator('.nav-toggle').is_visible():
            page.locator('.nav-toggle').click()
        page.locator('#nav summary',has_text='操作教學').first.click()
        page.locator('#nav a[href$="/'+PATH+'"]').click()
        page.wait_for_url(BASE + PATH)
        page.locator('.ts h1').wait_for()
    assert not errors, errors
    context.close()
    print(width, 'passed', flush=True)


if __name__ == '__main__':
    with sync_playwright() as engine:
        browser = engine.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
        for size in SIZES + [(570,840),(620,875),(768,1024),(820,920),(1024,768),(1366,880),(1536,960)]:
            test_guide(browser, *size)
        browser.close()
