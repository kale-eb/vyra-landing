#!/usr/bin/env node
// Regenerates src/content/mcp-tools.json, the list behind /docs/mcp/tools, from the
// MCP server's own tool registry in the velocity repository (vyra-mcp's tools/list).
//
//   node scripts/sync-mcp-tools.mjs <path to a velocity checkout>
//
// The velocity checkout needs `npm ci` in v2/ and v2/backend/ and
// `npm run build:headless-agent-tools` in v2/. The registry is loaded with
// placeholder service settings and makes no network calls.
//
// Names, titles and annotations come from the registry. The public category and
// summary of each tool are written here by hand and kept by name; the script
// fails when a tool has none, or when a summary names a tool the server dropped.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const velocity = process.argv[2];
if (!velocity) {
  console.error("usage: node scripts/sync-mcp-tools.mjs <velocity checkout>");
  process.exit(2);
}
const backend = path.resolve(velocity, "v2/backend");
const out = path.resolve("src/content/mcp-tools.json");

const probe = `
const { toolsList } = require(${JSON.stringify(path.join(backend, "services/mcpHeadless/contract.js"))});
const full = toolsList({ unifiedSearch: true, tiktok: true, instagram: true });
const base = new Set(toolsList({ instagram: false }).map(t => t.name));
require("fs").writeSync(3, JSON.stringify(full.map(t => ({ name: t.name, title: t.annotations?.title || t.name,
  readOnly: Boolean(t.annotations?.readOnlyHint), destructive: Boolean(t.annotations?.destructiveHint),
  openWorld: Boolean(t.annotations?.openWorldHint), everyAccount: base.has(t.name) }))));
`;
const placeholders = ["SUPABASE_URL=http://127.0.0.1:9", "SUPABASE_SECRET_KEY=x", "SUPABASE_PUBLISHABLE_KEY=x",
  "SUPABASE_ANON_KEY=x", "OPENAI_API_KEY=x", "ANTHROPIC_API_KEY=x", "GOOGLE_API_KEY=x", "ELEVENLABS_API_KEY=x"];
const env = { HOME: process.env.HOME, PATH: process.env.PATH, APP_ENV: "test",
  ...Object.fromEntries(placeholders.map((pair) => pair.split("="))) };
const tmp = path.join(fs.mkdtempSync(path.join(process.env.TMPDIR || "/tmp", "mcp-tools-")), "tools.json");
const fd = fs.openSync(tmp, "w");
execFileSync(process.execPath, ["-e", probe], { cwd: backend, env, stdio: ["ignore", "ignore", "inherit", fd] });
fs.closeSync(fd);
const registry = JSON.parse(fs.readFileSync(tmp, "utf8"));
fs.rmSync(path.dirname(tmp), { recursive: true });

const previous = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, "utf8")) : { tools: [] };
const written = new Map(previous.tools.map((tool) => [tool.name, tool]));
const missing = registry.filter((tool) => !written.get(tool.name)?.summary || !written.get(tool.name)?.category);
const dropped = [...written.keys()].filter((name) => !registry.some((tool) => tool.name === name));
if (missing.length || dropped.length) {
  if (missing.length) console.error("Write a category and summary for:", missing.map((tool) => tool.name).join(", "));
  if (dropped.length) console.error("No longer on the server (remove them):", dropped.join(", "));
  process.exit(1);
}
const commit = execFileSync("git", ["-C", velocity, "rev-parse", "--short=9", "HEAD"], { encoding: "utf8" }).trim();
const tools = registry.map((tool) => ({ ...tool, category: written.get(tool.name).category, summary: written.get(tool.name).summary }));
fs.writeFileSync(out, JSON.stringify({ source: `kale-eb/velocity@${commit}`, tools }, null, 2) + "\n");
console.log(`${tools.length} tools from kale-eb/velocity@${commit} -> ${path.relative(process.cwd(), out)}`);
