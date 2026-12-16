"""Check the written iPhone examples against a local production build."""
from html.parser import HTMLParser
import json
from pathlib import Path
import re

BASE = Path('.next/server/app')
DOMAIN = 'https://www.usevyra.com'
DAY = Path('content-plan/daily/2026-12-16-pages.json')
pages = json.loads(DAY.read_text())
assert len(pages) == len({r['url'] for r in pages}) == 20


class Text(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []
        self.skip = False

    def handle_starttag(self, tag, attrs):
        if tag in ('script', 'style'):
            self.skip = True

    def handle_endtag(self, tag):
        if tag in ('script', 'style'):
            self.skip = False

    def handle_data(self, data):
        if not self.skip:
            self.parts.append(data)


def visible(s):
    parser = Text()
    parser.feed(s)
    return ' '.join(' '.join(parser.parts).split())


def route(url):
    for suffix in ('.html', '/index.html'):
        p = Path(str(BASE) + url + suffix)
        if p.exists():
            return p.read_text()
    raise AssertionError(url)


def graphs(s):
    for chunk in re.findall(r'<script[^>]*type="application/ld\+json"[^>]*>(.*?)</script>', s, re.S):
        value = json.loads(chunk)
        yield from value if isinstance(value, list) else [value]


def check(url):
    s = route(url)
    assert s.count('<h1') == 1 and 'noindex' not in s, url
    assert f'rel="canonical" href="{DOMAIN}{url}"' in s, url
    data = {node['@type']: node for node in graphs(s)}
    assert data['BreadcrumbList']['itemListElement'][-1]['item'] == DOMAIN + url
    text = visible(s)
    faqs = data['FAQPage']['mainEntity']
    for faq in faqs:
        assert faq['name'] in text, (url, faq['name'])
        answer = visible(faq['acceptedAnswer']['text'])
        assert answer and answer in text, (url, answer)
    return s, data


sitemap = ''.join(p.read_text() for p in (BASE / 'sitemaps').glob('*.xml.body'))
for row in pages:
    url = row['url']
    section = row['kind']
    s, data = check(url)
    assert sitemap.count('<loc>' + DOMAIN + url + '</loc>') == 1, url
    assert [faq['name'] for faq in data['FAQPage']['mainEntity']] == row['faq']
    assert s.count('<details>') == len(row['faq']) == 2, url
    assert 'data-cta="app-store"' in s and 'id6808889012' in s, url
    assert '720p' in s and 'watermark' in s and '100 free credits' in s, url
    assert s.count('<pre') == 1 and row['example'] in visible(s), url
    assert 'Sources' in visible(s), url
    for incoming in ('/' + section, row['parent']):
        assert f'href="{url}"' in route(incoming), (incoming, url)
    md = Path(row['file']).read_text()
    for target, anchor in re.findall(r'\]\((/[^)#]+)(?:#([^)]+))?\)', md):
        content = route(target)
        if anchor:
            assert f'id="{anchor}"' in content, (url, target, anchor)
    for related in (row['parent'], row['related'], '/ai-video-editor-app'):
        assert f'href="{related}"' in s, (url, related)
    if section == 'ideas':
        ideas = re.findall(r'^### \d+\. (.+)$', md, re.M)
        assert len(ideas) == 3 and ideas == [item['name'] for item in data['ItemList']['itemListElement']]
    elif section == 'how-to':
        steps = data['HowTo']['step']
        assert len(steps) == 5
        assert all(visible(item['text']) in visible(s) for item in steps), url
    elif section == 'templates':
        end = 0
        for a, b in re.findall(r'^\| (\d+)–(\d+)s \|', md, re.M):
            assert int(a) == end < int(b), url
            end = int(b)
        assert end and f'Example length: {end} seconds' in md
    else:
        raise AssertionError(section)

for url in sorted({p['parent'] for p in pages} | {'/claude', '/chatgpt',
        '/answers/can-claude-edit-videos', '/answers/can-chatgpt-edit-videos'}):
    check(url)
print('Checked 20 examples, 40 FAQ pairs, 6 shot plans, 8 idea lists, 6 how-tos and their parent pages.')
