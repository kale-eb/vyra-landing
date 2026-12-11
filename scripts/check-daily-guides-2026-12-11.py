from pathlib import Path
import json,re,html
m=json.loads(Path('content-plan/daily/2026-12-11-pages.json').read_text())
def walk(x):
 if isinstance(x,dict):
  yield x
  for v in x.values():yield from walk(v)
 elif isinstance(x,list):
  for v in x:yield from walk(v)
for r in m:
 p=Path('.next/server/app'+r['url']+'.html');assert p.exists(),p
 s=p.read_text();assert s.count('<h1')==1,p
 assert f'href="https://www.usevyra.com{r["url"]}"' in s,p
 assert 'noindex' not in s,p
 assert 'data-cta="app-store"' in s,p
 assert '720p' in s and 'watermark' in s,p
 objs=[]
 for x in re.findall(r'<script[^>]+type="application/ld\+json"[^>]*>(.*?)</script>',s):objs+=list(walk(json.loads(x)))
 faqs=[x for x in objs if x.get('@type')=='Question']
 for q in r['faqQuestions']:
  assert any(x.get('name')==q for x in faqs),(p,q)
  assert html.escape(q,quote=False) in s or q in s,(p,q)
 assert any(x.get('@type')=='ItemList' for x in objs),p
 for target in re.findall(r'\]\((/[^)#]+)(?:#[^)]*)?\)',Path(r['file']).read_text()):
  assert Path('.next/server/app'+target+'.html').exists() or Path('.next/server/app'+target+'/index.html').exists(),(p,target)
 parent=Path('.next/server/app'+r['existingParent']+'.html').read_text()
 assert f'href="{r["url"]}"' in parent,(p,'parent')
 assert f'href="{r["url"]}"' in Path('.next/server/app/ideas.html').read_text(),(p,'hub')
print(f'All {len(m)} routes passed canonical, native CTA, visible FAQ/schema, original ItemList and parent/hub discovery checks.')
