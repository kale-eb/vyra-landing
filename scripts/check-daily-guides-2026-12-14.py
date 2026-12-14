from pathlib import Path
from html.parser import HTMLParser
import json,re,html
manifest=json.loads(Path('content-plan/daily/2026-12-14-pages.json').read_text())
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
 if r.get('support'):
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
 sitemap=Path('.next/server/app/sitemaps/'+'core'+'.xml.body').read_text();assert 'https://www.usevyra.com'+r['url'] in sitemap,p
for u,questions in [('/formats/process-video',['Can I use a timed written plan with my iPhone clips?']),('/ideas/answer-audience-question-video-ideas',['Does a demonstration prove every part of my answer?'])]:checkfaq(route(u).read_text(),questions)
for r in manifest:
 if r['kind']!='written-plan':continue
 text=Path(r['file']).read_text()
 spans=re.findall(r'^\| (\d+)-(\d+)s \|',text,re.M)
 assert len(spans)==6,r['url']
 end=0
 for a,b in spans:
  assert int(a)==end and int(b)>int(a),r['url']
  end=int(b)
 assert end==r['length'],r['url']
 assert 'Type: Written edit plan' in text,r['url']
assert 'copy a written edit plan into chat' in visible(route('/templates').read_text())
print('PASS 21 new routes, 44 new visible FAQ/schema answers, six contiguous timed shots per plan, native CTAs, canonicals, parent/hub links and sitemap.')
