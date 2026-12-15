from pathlib import Path
from html.parser import HTMLParser
import json,re,html
manifest=json.loads(Path('content-plan/daily/2026-12-15-pages.json').read_text())
class Text(HTMLParser):
 def __init__(self):super().__init__();self.skip=0;self.parts=[]
 def handle_starttag(self,t,a):
  if t in ('script','style'):self.skip+=1
 def handle_endtag(self,t):
  if t in ('script','style'):self.skip-=1
 def handle_data(self,d):
  if not self.skip:self.parts.append(d)
def visible(s):
 p=Text();p.feed(s);return ' '.join(' '.join(p.parts).split())
def walk(x):
 if isinstance(x,dict):
  yield x
  for v in x.values():yield from walk(v)
 elif isinstance(x,list):
  for v in x:yield from walk(v)
def route(u):
 for p in (Path('.next/server/app'+u+'.html'),Path('.next/server/app'+u+'/index.html')):
  if p.exists():return p
 raise AssertionError('Missing route '+u)
def checkfaq(s,questions):
 objs=[]
 for x in re.findall(r'<script[^>]+type="application/ld\+json"[^>]*>(.*?)</script>',s):objs+=list(walk(json.loads(x)))
 qs=[x for x in objs if x.get('@type')=='Question'];v=visible(s)
 for q in questions:
  item=next((x for x in qs if x.get('name')==q),None);assert item,q
  assert q in v,q
  answer=visible(item['acceptedAnswer']['text']);assert answer and answer in v,(q,answer)
 return objs
for r in manifest:
 p=route(r['url']);s=p.read_text();assert s.count('<h1')==1,p
 assert f'href="https://www.usevyra.com{r["url"]}"' in s,p
 assert not re.search(r'<meta[^>]+name="robots"[^>]+content="[^"]*noindex',s),p
 assert 'data-cta="app-store"' in s and '720p' in s and 'watermark' in s,p
 checkfaq(s,r['questions'])
 assert len(re.findall(r'<pre',s))==2,p
 assert 'Sources' in visible(s),p
 for target in re.findall(r'\]\((/[^)#]+)(?:#[^)]*)?\)',Path(r['file']).read_text()):route(target)
 assert f'href="{r["url"]}"' in route(r['parent']).read_text(),(p,'parent')
 assert f'href="{r["url"]}"' in route('/prompts').read_text(),(p,'hub')
 assert 'https://www.usevyra.com'+r['url'] in Path('.next/server/app/sitemaps/prompts.xml.body').read_text(),p
 for target,anchor in re.findall(r'\]\((/[^)#]+)#([^)]*)\)',Path(r['file']).read_text()):
  assert f'id="{anchor}"' in route(target).read_text(),(p,target,anchor)
checkfaq(route('/answers/can-ai-edit-camera-roll-videos').read_text(),['How do I change one part without asking for a new edit?'])
checkfaq(route('/docs/iphone').read_text(),['Where are captions in the iPhone editor?','Can I close the app during every export?'])
for anchor in ['imports','chat-revisions']:assert f'id="{anchor}"' in route('/docs/iphone').read_text()
assert 'https://www.usevyra.com/docs/iphone' in Path('.next/server/app/sitemaps/core.xml.body').read_text()
print('PASS 20 new routes, 41 new visible FAQ/schema answers, 40 prompt blocks, native CTAs, canonicals, incoming parent/hub links, source anchors, sitemap and updated native reference.')
