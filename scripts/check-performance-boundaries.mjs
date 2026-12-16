import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
const read=path=>readFileSync(path,'utf8');
const initialBytes=html=>[...new Set([...html.matchAll(/<script\b[^>]*src="(\/_next\/[^"?]+)[^"]*"[^>]*>/g)].map(x=>x[1]))]
 .reduce((sum,src)=>sum+gzipSync(readFileSync('.next/'+src.replace('/_next/',''))).length,0);
for(const route of ['how-to/add-captions-to-videos-on-iphone','answers/why-is-my-video-upload-stuck','mcp']){
 const html=read(`.next/server/app/${route}.html`);
 assert.ok(initialBytes(html)<190000,`${route}: directory Markdown parser must stay outside initial client bundle`);
 assert.ok(!/<script\b[^>]*\bsrc="https:\/\/api\.favente\.so/.test(html),'widget must not execute during initial parsing');
}
const faq=read('.next/server/app/how-to/add-captions-to-videos-on-iphone.html');
// Check the whole current caption FAQ, including the five questions added after the original eight.
const faqBody=read('src/content/how-to/add-captions-to-videos-on-iphone.md').split('## FAQ\n')[1].split('\n## ')[0];
const questions=[...faqBody.matchAll(/^\*\*(.+?)\*\*$/gm)].map(m=>m[1]);
assert.ok(questions.length>=13,'keep the expanded iPhone caption questions');
assert.equal([...faq.matchAll(/<details\b/g)].length,questions.length);
const faqSchema=[...faq.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
 .flatMap(m=>JSON.parse(m[1])).find(item=>item['@type']==='FAQPage');
assert.deepEqual(faqSchema.mainEntity.map(item=>item.name),questions,'caption FAQ schema follows the article');
assert.ok(faq.includes('Are Live Captions the same as captions saved in my video?'));
assert.ok(faq.includes('/answers/why-are-my-captions-out-of-sync'));
const home=read('.next/server/app/index.html');
const homeScripts=[...new Set([...home.matchAll(/<script\b[^>]*src="(\/_next\/[^"?]+)[^"]*"[^>]*>/g)].map(x=>x[1]))];
assert.ok(homeScripts.length>0,'homepage scripts are found');
for(const src of homeScripts)assert.ok(!read('.next/'+src.replace('/_next/','')).includes('WebGLRenderer'),'three.js (the 3D hero) stays out of the homepage\'s initial scripts');
assert.ok(initialBytes(home)<230000,'homepage initial scripts stay lean');
assert.ok(home.includes('favente-recruit-loader'),'deferred widget stays configured');
for(const attr of ['data-container-id','data-accent','data-mode'])assert.ok(home.includes(attr),'widget config '+attr);
console.log('Performance boundaries passed: lean directory bundles, intact server FAQ content, deferred widget and a homepage without three.js in its initial scripts.');
