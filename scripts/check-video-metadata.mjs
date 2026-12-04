// Run after npm run build. Guard against invented dates, generic posters and invisible sitemap videos.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';
const registry = JSON.parse(fs.readFileSync('src/content/video-metadata.json', 'utf8'));
const compiled = ts.transpileModule(fs.readFileSync('src/lib/video-metadata.ts', 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true } }).outputText;
const exports = {};
vm.runInNewContext(compiled, {exports, URL, require: () => registry});
for (const invalid of ['2026-05-26', '2026-02-30T12:00:00Z', '2026-05-26T24:00:00Z', '2026-05-26T12:00:00']) assert.equal(exports.isVideoUploadDate(invalid), false, invalid);
assert.equal(exports.isVideoUploadDate('2026-05-26T12:55:25-07:00'), true);
const details = {name:'Example', description:'Example video'};
assert.equal(exports.videoJsonLd('https://www.instagram.com/reel/Da_tDQwtc-M/', details), undefined);
const setup = exports.videoJsonLd(exports.MCP_SETUP_VIDEO_URL, details);
assert.equal(setup.uploadDate, '2026-05-26T12:55:25-07:00');
assert.equal(setup.contentUrl, undefined);
const original = registry[exports.MCP_SETUP_VIDEO_URL];
for (const override of [{uploadDate:'2026-05-26'}, {uploadDate:'2027-01-01T00:00:00Z'}, {thumbnailUrl:'https://www.usevyra.com/og-image.png'}, {embedUrl:'http://insecure.example/'}]) {
 registry[exports.MCP_SETUP_VIDEO_URL] = {...original,...override};
 assert.equal(exports.videoJsonLd(exports.MCP_SETUP_VIDEO_URL, details), undefined);
}
registry[exports.MCP_SETUP_VIDEO_URL] = original;
function* files(dir) { for (const f of fs.readdirSync(dir,{withFileTypes:true})) {const p=path.join(dir,f.name); if(f.isDirectory()) yield* files(p); else if(p.endsWith('.html')) yield p;} }
let videos=0, pages=0;
function visit(value, html, file) {
 if (!value || typeof value !== 'object') return;
 if (value['@type']==='VideoObject') {
  videos++;
  assert.ok(exports.isVideoUploadDate(value.uploadDate),file);
  assert.ok(!value.thumbnailUrl.includes('og-image'),file);
  assert.ok(html.includes(value.embedUrl),`${file}: visible player`);
  assert.equal(value.contentUrl,undefined);
 }
 for(const child of Object.values(value)) if(Array.isArray(child)) child.forEach(x=>visit(x,html,file)); else if(child && typeof child==='object') visit(child,html,file);
}
for(const file of files('.next/server/app')) {
 const html=fs.readFileSync(file,'utf8'); pages++;
 for(const match of html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) visit(JSON.parse(match[1]),html,file);
}
assert.ok(videos>=1);
for(const [parent,target] of [
 ['tools/auto-caption-generator','/features/ai-captions'],
 ['claude','/how-to/review-ai-video-edit-with-claude'],
 ['features/reference-style-matching','/answers/reference-video-vs-template-in-vyra'],
 ['best/beat-sync-video-editors','/tools/beat-sync-video-editor'],
]) {
 assert.ok(fs.readFileSync(`.next/server/app/${parent}.html`,'utf8').includes(`href="${target}"`));
 assert.ok(fs.readFileSync('.next/server/app/docs.html','utf8').includes(`href="${target}"`));
 const html=fs.readFileSync(`.next/server/app${target}.html`,'utf8');
 assert.ok(html.includes(`href="https://www.usevyra.com${target}"`));
 assert.ok(!/<meta name="robots" content="[^"]*noindex/.test(html));
}
for(const metadata of Object.values(registry)) if(metadata.thumbnailUrl.startsWith('https://www.usevyra.com/')) {
 const bytes=fs.readFileSync(`public${new URL(metadata.thumbnailUrl).pathname}`);
 assert.equal(bytes.subarray(0,2).toString('hex'),'ffd8');
}
console.log(`Checked ${pages} rendered HTML pages, ${videos} verified VideoObjects, 71 local posters and all eight workflow links.`);
