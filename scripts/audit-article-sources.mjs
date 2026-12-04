// Inventory written Markdown articles; generated pSEO and database blogs are separate.
// --check FILE... checks source structure only. Humans still verify each claim.
import fs from "node:fs";
import path from "node:path";

const heading = /^## (?:Sources(?: and further reading)?|References)\s*$/mi;
function inspect(file) {
  const text = fs.readFileSync(file, "utf8").replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "");
  const match = heading.exec(text);
  const sources = match ? text.slice(match.index).split(/\n## /)[0] : "";
  // A Related list is navigation, not claim-level sourcing.
  const body = match ? text.slice(0, match.index) : text;
  const prose = body.replace(/^## Related\s*\n[\s\S]*?(?=^## |$(?![\s\S]))/gm, "").replace(/```[\s\S]*?```/g, "");
  return {
    file,
    sources: Boolean(match),
    checkedDate: /\bChecked [A-Z][a-z]+ \d{1,2}, \d{4}\./.test(sources),
    sourceLinks: [...sources.matchAll(/\[[^\]]+\]\((?:https?:\/\/|\/)[^)]+\)/g)].length,
    inlineLinks: [...prose.matchAll(/\[[^\]]+\]\((?:https?:\/\/|\/)[^)]+\)/g)].length,
  };
}

if (process.argv[2] === "--check") {
  const files = process.argv.slice(3);
  if (!files.length) throw new Error("Pass the article files to check.");
  let failed = false;
  for (const file of files) {
    const row = inspect(file);
    if (!row.sources || !row.checkedDate || !row.sourceLinks || !row.inlineLinks) {
      console.error(JSON.stringify(row));
      failed = true;
    }
  }
  if (failed) process.exitCode = 1;
  else console.log(`Source sections, check dates and body links present in ${files.length} articles. Claim accuracy still requires editorial review.`);
} else {
  const sections = [];
  for (const entry of fs.readdirSync("src/content", { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const dir = path.join("src/content", entry.name);
    const rows = fs.readdirSync(dir).filter(f => f.endsWith(".md")).map(f => inspect(path.join(dir, f)));
    if (!rows.length) continue;
    sections.push({ section: entry.name, articles: rows.length, withSources: rows.filter(r => r.sources).length, missingSources: rows.filter(r => !r.sources).map(r => r.file) });
  }
  console.log(JSON.stringify({ scope: "Written section Markdown only; heading coverage is not evidence quality", sections }, null, 2));
}
