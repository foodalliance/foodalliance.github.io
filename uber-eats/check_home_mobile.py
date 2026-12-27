"""Offline browser check for mobile homepage actions and application guide entry points after npm run check."""
import json
import os
import re
from pathlib import Path
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent
CONFIG = json.loads((ROOT / 'src/settings.json').read_text(encoding='utf-8'))
SIGNUP = CONFIG['signup']
PREFIX = CONFIG['base']
HOST = 'preview.invalid'
SIZES = [(320, 568), (360, 640), (375, 667), (390, 844), (412, 915),
         (430, 932), (600, 800), (760, 1024)]


def local_only(route):
    url = urlsplit(route.request.url)
    if url.hostname != HOST or not url.path.startswith(PREFIX):
        return route.abort()
    path = ROOT / url.path[len(PREFIX):]
    path = (path / 'index.html' if path.is_dir() else path).resolve()
    if ROOT not in path.parents or not path.is_file():
        return route.abort()
    return route.fulfill(path=str(path))


def check_guide(page, width, height, phone, form):
    guide = 'https://' + HOST + PREFIX + 'getting-started/'
    # Both the header and the menu can bypass the introduction.
    for fragment, section in [('', '.page-intro'), ('#process', '#consult'),
                              ('#application', '#application')]:
        page.goto(guide + fragment)
        page.evaluate('document.fonts.ready.then(() => true)')
        if fragment:
            page.wait_for_function("""id => {
                const y = document.querySelector(id).getBoundingClientRect().top;
                const top = document.querySelector('.site-header').getBoundingClientRect().bottom;
                return top - 1 <= y && y < top + 70;
            }""", arg=fragment)
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), width
        link = page.locator(section + ' a[data-line]:visible')
        assert link.count() == 1, (width, section)
        assert link.evaluate("a => getComputedStyle(a).backgroundColor !== 'rgba(0, 0, 0, 0)'")
        # Wait for in-page smooth scrolling to settle before sampling coordinates.
        if fragment:
            page.wait_for_function("""() => {
                window.stableFrames = window.lastY === scrollY ? window.stableFrames + 1 : 0;
                window.lastY = scrollY;
                return window.stableFrames >= 4;
            }""")
        box = link.bounding_box()
        x, y, w, h = (box[k] for k in ('x', 'y', 'width', 'height'))
        assert h >= 48 and w >= 88 and y >= 0 and y+h <= height, (width, section, box)
        for pos in (.15, .5, .85):
            page.touchscreen.tap(x + w*pos, y + h/2)
            assert page.evaluate('window.taps.pop()') == SIGNUP['line'], (width, section)
    for scope, dest in [('#consult', phone), ('#application', form),
                        ('.page-intro', '#application'), ('.page-intro', '#fees')]:
        assert page.locator(f'{scope} a[href="{dest}"]').is_visible(), (width, dest)
    assert page.locator('.page-intro a[href*="application-time"]').is_visible()
    assert page.locator('.join-step').count() == 8
    assert page.locator('.stage-name svg:visible').count() == 4
    assert not page.locator('#prepare a').count() and '價目表' in page.locator('#prepare').inner_text()
    for section, href in [('.page-intro', '#application'), ('#consult', phone)]:
        first = page.locator(section + ' a[data-line]').bounding_box()
        second = page.locator(f'{section} a[href="{href}"]').bounding_box()
        assert abs(first['y'] - second['y']) < 1 and first['x'] + first['width'] < second['x']
        assert 88 <= second['width'] <= 200 and second['height'] >= 48, (width, section, second)


def check(browser, width, height):
    context = browser.new_context(viewport=dict(width=width, height=height),
                                  has_touch=True, is_mobile=True, service_workers='block')
    context.route('**/*', local_only)
    page = context.new_page()
    page.set_default_timeout(4000)
    # Preserve the page's own click handlers, suppress navigation, calls and popups.
    page.add_init_script("""window.taps = [];
        document.addEventListener('click', e => {
            const a = e.target.closest('a');
            if (a) { e.preventDefault(); window.taps.push(a.getAttribute('href')); }
        }, true);""")
    page.goto('https://' + HOST + PREFIX)
    page.evaluate('document.fonts.ready.then(() => true)')
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), width
    nav = page.locator('.hero-paths')
    assert nav.locator('a:visible').count() == 4 and page.locator('.trust').is_visible()
    limit = min(height, nav.bounding_box()['y'])
    phone = 'tel:' + re.sub(r'[^0-9+]', '', SIGNUP['phone'])
    actions = [
        ('a[data-line="signup"]', SIGNUP['line']),
        ('a[href^="tel:"]', phone),
        ('a[href*="forms.gle/"]', 'https://forms.gle/Rm3iXWisgww64oft7'),
    ]
    for selector, expected in actions:
        link = page.locator(f':is(.hero-actions,.application-entry) {selector}:visible')
        assert link.count() == 1, (width, selector)
        box = link.bounding_box()
        x, y, w, h = (box[k] for k in ('x', 'y', 'width', 'height'))
        assert 0 <= x and x+w <= width and y >= 0 and y+h <= limit, (width, selector, box)
        assert w >= 88 and h >= 48, (width, selector, box)
        if expected == actions[-1][1]:
            assert 120 <= w <= min(200, width * .55), (width, box)
            assert link.inner_text().strip() == '填寫申請表單'
        for pos in (.15, .5, .85):
            page.touchscreen.tap(x + w*pos, y + h/2)
            assert page.evaluate('window.taps.pop()') == expected, (width, selector, pos)
    prompt = page.locator('#application-title').bounding_box()
    if prompt and prompt['width'] > 10:
        page.touchscreen.tap(prompt['x']+prompt['width']/2, prompt['y']+prompt['height']/2)
        assert page.evaluate('window.taps.pop()') == actions[-1][1], width
    assert len(context.pages) == 1 and page.evaluate('scrollY') == 0
    check_guide(page, width, height, phone, actions[-1][1])
    assert len(context.pages) == 1
    context.close()
    print(f'{width}x{height} homepage and guide actions passed')


if __name__ == '__main__':
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
        for size in SIZES:
            check(browser, *size)
        browser.close()
