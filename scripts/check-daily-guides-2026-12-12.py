from pathlib import Path
from html.parser import HTMLParser
import json,re,html
manifest=json.loads(Path('content-plan/daily/2026-12-12-pages.json').read_text())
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
 if r['support']:
  assert 'Get help with this problem' in s,p
 else:assert 'data-cta="'+('app-store' if r['platform']=='iphone' else 'web-signup')+'"' in s,p
 if r['platform']=='iphone':assert '720p' in s and 'watermark' in s,p
 objs=checkfaq(s,r['questions'])
 if r['url'].startswith('/how-to/'):
  h=next(x for x in objs if x.get('@type')=='HowTo');assert len(h['step'])==5,p
  v=visible(s)
  for step in h['step']:assert visible(step['text']) in v,p
 for target in re.findall(r'\]\((/[^)#]+)(?:#[^)]*)?\)',Path(r['file']).read_text()):route(target)
 parent=route(r['parent']).read_text();assert f'href="{r["url"]}"' in parent,(p,'incoming parent')
 hub=route('/'+r['url'].split('/')[1]).read_text();assert f'href="{r["url"]}"' in hub,(p,'hub')
 sitemap=Path('.next/server/app/sitemaps/'+r['url'].split('/')[1]+'.xml.body').read_text();assert 'https://www.usevyra.com'+r['url'] in sitemap,p
for u,questions in [('/features/ai-captions',['How can I add captions to my videos on iPhone?','How do I caption my narration without the music lyrics?']),('/answers/why-cant-i-export-video-on-iphone',['What if export reports too many motion graphics?'])]:checkfaq(route(u).read_text(),questions)
print('PASS 20 new routes, 43 new visible FAQ/schema answers, 14 HowTo sequences, canonical/indexability, appropriate CTAs, parent/hub discovery, internal links and sitemaps.')
