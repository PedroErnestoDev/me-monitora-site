"""Execute python3 _checks/site.py na raiz. Não requer dependências."""
from pathlib import Path
from html.parser import HTMLParser
from xml.etree import ElementTree
from urllib.parse import urljoin, urlsplit
from json import loads
import re

base = 'https://' + Path('CNAME').read_text().strip() + '/'


class Document(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.elements = []
        self.text = path.read_text(encoding='utf8')
        self.feed(self.text)

    def handle_starttag(self, tag, attrs):
        self.elements.append((tag, dict(attrs)))

    def find(self, tag, **attrs):
        return [a for t, a in self.elements if t == tag and
                all(a.get(k) == v for k, v in attrs.items())]

    def one(self, tag, **attrs):
        matches = self.find(tag, **attrs)
        assert len(matches) == 1, (tag, attrs, matches)
        return matches[0]


pages = {urljoin(base, str(p.parent) + '/'): Document(p)
         for p in Path('.').rglob('index.html')
         if not any(d.startswith(('_', '.')) or d == 'node_modules' for d in p.parts)}
sitemap = ElementTree.parse('sitemap.xml')
locations = [n.text for n in sitemap.findall('.//{http://www.sitemaps.org/schemas/sitemap/0.9}loc')]
assert sorted(locations) == sorted(pages)
assert 'Sitemap: ' + base + 'sitemap.xml' in Path('robots.txt').read_text()
error = Document(Path('404.html'))
assert error.one('meta', name='robots')['content'] == 'noindex'
titles, descriptions, targets = set(), set(), set()
graph = {}
for url, doc in {**pages, base + '404.html': error}.items():
    graph[url] = set()
    doc.one('h1')
    ids = [a['id'] for _, a in doc.elements if 'id' in a]
    assert len(ids) == len(set(ids)), url
    for a in doc.find('a'):
        link = urljoin(url, a['href'])
        if not link.startswith(base):
            continue
        targets.add(link)
        target, _, fragment = link.partition('#')
        asset = Path(urlsplit(target).path.lstrip("/"))
        if asset.suffix in {".png", ".webp"}:
            assert asset.is_file(), link
            continue
        assert target in pages, link
        graph[url].add(target)
        if fragment:
            assert any(attrs.get('id') == fragment for _, attrs in pages[target].elements), link
    for a in doc.find('link', rel='stylesheet') + doc.find('script'):
        src = a.get('href') or a.get('src')
        if src:
            assert Path(urlsplit(urljoin(url, src)).path.lstrip('/')).is_file(), src
    if doc is error:
        continue
    assert doc.one('link', rel='canonical')['href'] == url
    assert 'noindex' not in doc.one('meta', name='robots')['content']
    doc.one('title')
    title = ' '.join(re.search(r'<title>(.*?)</title>', doc.text, re.S)[1].split())
    desc = doc.one('meta', name='description')['content']
    assert title and title not in titles and desc and desc not in descriptions
    titles.add(title)
    descriptions.add(desc)
    for key, value in [('url', url), ('title', title), ('description', desc)]:
        assert doc.one('meta', property='og:' + key)['content'] == value, url
    image = doc.one('meta', property='og:image')['content']
    assert image.startswith(base) and Path(image[len(base):]).is_file()
    doc.one('script', type='application/ld+json')
    data = loads(re.search(r'<script type="application/ld\+json">(.*?)</script>', doc.text, re.S)[1])
    assert data['url'] == url and data['@context'] == 'https://schema.org'
    assert data['@type'] == ('WebSite' if url == base else 'WebPage')
    if url != base:
        crumb = data['breadcrumb']
        assert crumb['@type'] == 'BreadcrumbList'
        assert [(i['position'], i['item']) for i in crumb['itemListElement']] == [(1, base), (2, url)]

seen = {base}
while True:
    found = seen.union(*(graph[u] for u in seen))
    if found == seen:
        break
    seen = found
assert seen == set(pages), set(pages) - seen
print(len(pages), 'páginas e', len(targets), 'destinos internos verificados.')
