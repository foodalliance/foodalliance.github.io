"""Check existing HTML as served, without rebuilding individual articles."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree as ET
import hashlib, json, re

ROOT = Path(__file__).resolve().parent
cfg = json.loads((ROOT / 'src/settings.json').read_text(encoding='utf8'))
base, origin = cfg['base'], cfg['origin']
application = 'https://forms.gle/Rm3iXWisgww64oft7'

class Inventory(HTMLParser):
    def __init__(self, s):
        super().__init__()
        self.ids, self.menu, self.forms, self.files = [], [], [], []
        self.nav = self.noindex = False
        self.menus = 0
        self.feed(s)

    def handle_starttag(self, tag, args):
        a = dict(args)
        if 'id' in a:
            self.ids.append(a['id'])
        if tag == 'nav' and a.get('id') == 'nav':
            assert 'td-nav' in a.get('class','').split()
            self.menus += 1
            self.nav = True
        if tag == 'meta' and a.get('name') == 'robots':
            self.noindex = 'noindex' in a['content']
        if tag in ('link', 'script'):
            url = a.get('href') or a.get('src') or ''
            if '/shared-nav.' in url or '/assets/js/site.js?' in url:
                self.files.append(url)
        if tag != 'a':
            return
        href = a.get('href','')
        if self.nav:
            self.menu.append(href)
        if 'forms.gle/' in href or 'docs.google.com/forms/' in href:
            assert href == application and a.get('target') == '_blank', href
            self.forms.append(href)

    def handle_endtag(self, tag):
        if tag == 'nav':
            self.nav = False

pages = {}
for f in ROOT.rglob('index.html'):
    if 'node_modules' in f.parts or f.parent.name == 'watermark':
        continue
    key = base + f.relative_to(ROOT).as_posix()[:-len('index.html')]
    data = f.read_text(encoding='utf8')
    assert not re.search('googletagmanager[.]com/(?:gtm|gtag)|xYbE3sHyHGh6vvdy9', data), key
    page = pages[key] = Inventory(data)
    assert page.menus == 1 and len(page.menu) == len(set(page.menu)) == 36, key
    assert sum('/shared-nav.' in s for s in page.files) == 2, key
    for url in page.files:
        rel = urlsplit(url).path.removeprefix(base)
        stamp = hashlib.sha256((ROOT / rel).read_bytes()).hexdigest()[:10]
        assert url == base + rel + '?v=' + stamp, (key,url)
for key, page in pages.items():
    assert page.menu == pages[base].menu, key
for href in pages[base].menu:
    target, _, fragment = href.partition('#')
    assert target in pages and (not fragment or pages[target].ids.count(fragment) == 1), href
for rel in ['', 'getting-started/', 'blog/new-branch/']:
    assert pages[base + rel].forms, rel
sitemap = [x.text for x in ET.parse(ROOT / 'sitemap.xml').findall('.//{*}loc')]
assert sorted(sitemap) == sorted(origin + k for k,v in pages.items() if not v.noindex)
print(f'{len(pages)} menus, 36 destinations, {len(sitemap)} sitemap URLs, {sum(len(p.forms) for p in pages.values())} direct application links verified.')
