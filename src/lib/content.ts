import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { generatedEntries } from "@/lib/pseo";

export const SITE_URL = "https://www.usevyra.com";

export type SectionKey =
  | "compare"
  | "alternatives"
  | "for"
  | "formats"
  | "how-to"
  | "prompts"
  | "ideas"
  | "answers"
  | "best"
  | "features"
  | "tutorials"
  | "glossary"
  | "tools"
  | "templates";

export type SectionMeta = {
  key: SectionKey;
  label: string;
  title: string;
  description: string;
  schema: "Article" | "HowTo" | "DefinedTerm" | "WebPage";
  /** Two or three plain sentences shown under the hub title. */
  intro?: string;
  /** Ordered groups for the hub page. Slugs not listed land in "More". */
  groups?: { label: string; slugs: string[] }[];
};

export const SECTIONS: Record<SectionKey, SectionMeta> = {
  compare: {
    key: "compare",
    label: "Compare",
    title: "Vyra vs other video editors",
    description:
      "Vyra next to CapCut, Descript, VEED, Opus Clip, Adobe, DaVinci Resolve and others. Same footage, same brief.",
    schema: "Article",
    intro: "Same footage, same brief, and an honest read on where each editor wins. If you already use one of these, start with its page. If you are choosing from scratch, the AI editors group is the closest to what Vyra does.",
    groups: [
      { label: "Social and creator editors", slugs: ["vyra-vs-capcut", "vyra-vs-veed", "vyra-vs-canva", "vyra-vs-clipchamp", "vyra-vs-inshot", "vyra-vs-filmora", "vyra-vs-captions-app"] },
      { label: "AI and agent editors", slugs: ["vyra-vs-descript", "vyra-vs-opus-clip", "vyra-vs-invideo", "vyra-vs-submagic", "vyra-vs-vizard", "vyra-vs-gling", "vyra-vs-chatcut", "vyra-vs-daydream", "vyra-vs-rendley", "vyra-vs-riverside", "vyra-vs-adobe-firefly", "vyra-vs-runway"] },
      { label: "Professional timelines", slugs: ["vyra-vs-adobe-premiere", "vyra-vs-davinci-resolve", "vyra-vs-final-cut-pro"] },
    ],
  },
  alternatives: {
    key: "alternatives",
    label: "Alternatives",
    title: "Alternatives to popular video editors",
    description:
      "What to use instead of the editor you have now, if you want to describe edits instead of making them.",
    schema: "Article",
    intro: "What people move to when their current editor stops fitting. Each list is ranked by fit for creators who film real footage, and Vyra is not always first.",
    groups: [
      { label: "Leaving a social editor", slugs: ["capcut-alternative", "veed-alternative", "canva-video-alternative", "clipchamp-alternative", "filmora-alternative", "kapwing-alternative"] },
      { label: "Leaving an AI editor", slugs: ["descript-alternative", "opus-clip-alternative", "invideo-alternative", "submagic-alternative", "riverside-alternative", "runway-alternative"] },
      { label: "Leaving a pro timeline", slugs: ["premiere-pro-alternative", "davinci-resolve-alternative"] },
    ],
  },
  best: {
    key: "best",
    label: "Best of",
    title: "Best video editors, ranked by what you actually need",
    description:
      "Ranked lists for one job each, like beat sync, agentic editing, and MCP servers. We make Vyra, and each list says why it ranks where it does.",
    schema: "Article",
    intro: "One job per list. We make Vyra, so every list says why it ranks where it does and when another tool is the better pick. Each one says what we checked and when.",
  },
  ideas: {
    key: "ideas",
    label: "Ideas",
    title: "Video ideas you can film this week, each with an edit prompt",
    description:
      "Lists of video ideas for YouTube, TikTok, Reels, Shorts, vlogs, skits, and more. Every idea links to its format and comes with a prompt that edits it in Vyra.",
    schema: "Article",
    intro: "Ideas for what to film next, grouped by where you post and what you make. Every idea says why it works, links to the format, and has a prompt you can paste into Vyra once you have the footage.",
    groups: [
      { label: "By platform", slugs: ["youtube-video-ideas", "youtube-shorts-ideas", "tiktok-video-ideas", "reel-ideas"] },
      { label: "By format", slugs: ["vlog-ideas", "skit-ideas", "music-video-ideas", "faceless-youtube-channel-ideas", "artist-content-ideas"] },
      { label: "Parts of a video", slugs: ["hook-ideas", "transition-ideas", "b-roll-ideas", "youtube-intro-ideas"] },
    ],
  },
  for: {
    key: "for",
    label: "For",
    title: "Vyra for creators, teams, and workflows",
    description:
      "How different kinds of creators use Vyra, with the prompts they run most.",
    schema: "WebPage",
    intro: "How different people use Vyra, with the prompts they run most and one real week of work on each page.",
    groups: [
      { label: "Creators", slugs: ["youtube-creators", "tiktok-creators", "vloggers", "travel-vloggers", "small-youtube-channels", "ugc-creators", "streamers", "fitness-creators", "artists", "musicians", "photographers"] },
      { label: "Businesses and teams", slugs: ["marketers", "founders", "agencies", "ecommerce-brands", "real-estate-agents", "coaches-and-courses", "educators", "wedding-videographers"] },
      { label: "If you already use an AI assistant", slugs: ["claude-users", "chatgpt-users", "developers"] },
    ],
  },
  features: {
    key: "features",
    label: "Features",
    title: "Vyra features",
    description:
      "What Vyra can do with your footage, one feature per page.",
    schema: "WebPage",
    intro: "What Vyra does with your footage, one feature per page, with the prompts that use it.",
  },
  formats: {
    key: "formats",
    label: "Formats",
    title: "Video formats: how to shoot, edit, and prompt each one",
    description:
      "One page per video format. How to shoot it, how to cut it, and the prompt to make it in Vyra.",
    schema: "HowTo",
    intro: "One page per kind of video. How we shoot it, how we cut it, and the prompt that makes it in Vyra. Grouped by the kind of story you are telling.",
  },
  "how-to": {
    key: "how-to",
    label: "How-to",
    title: "How-to guides for short-form video",
    description:
      "Practical guides to editing on iPhone, plus filming, captions, framing, audio and music.",
    schema: "HowTo",
    intro: "Start with the editing job you want to finish. These guides cover iPhone workflows, filming and short-form editing, with example prompts to try on your footage.",
    groups: [
      { label: "Edit on iPhone", slugs: ["add-transitions-to-videos-on-iphone", "add-captions-to-videos-on-iphone", "match-a-reference-video-on-iphone", "trim-video-on-iphone", "split-video-on-iphone", "combine-videos-on-iphone", "add-music-to-video-on-iphone", "adjust-video-volume-on-iphone", "add-voiceover-to-video-on-iphone", "add-text-to-video-on-iphone", "make-vertical-video-on-iphone", "export-video-to-photos-on-iphone", "record-video-in-vyra-on-iphone", "edit-vlog-on-iphone", "edit-art-process-video-on-iphone", "edit-reels-on-iphone", "make-before-after-video-on-iphone"] },
      { label: "References, captions and precise cuts", slugs: ["keep-captions-clear-of-subject-on-iphone", "shorten-caption-lines-on-iphone", "caption-fast-speech-on-iphone", "correct-spoken-mistake-with-text-on-iphone", "turn-reference-into-editing-brief-on-iphone", "adapt-reference-with-fewer-clips-on-iphone", "keep-original-audio-when-matching-reference-on-iphone", "combine-two-reference-styles-on-iphone", "cut-on-action-video-on-iphone", "make-match-cut-on-iphone", "edit-continuity-errors-on-iphone", "edit-repeated-actions-on-iphone", "add-chapter-cards-to-video-on-iphone", "match-voiceover-length-to-footage-on-iphone", "edit-customer-testimonial-video-on-iphone", "edit-multi-day-video-diary-on-iphone"] },
      { label: "Inspect a project with Claude", slugs: ["mark-video-review-notes-with-claude", "find-a-quote-in-footage-with-claude", "check-video-text-readability-with-claude", "audit-overlapping-audio-with-claude"] },
      { label: "Finish and revise on iPhone", slugs: ["undo-video-edits-on-iphone", "remove-gaps-between-clips-on-iphone", "apply-effect-to-multiple-clips-on-iphone", "correct-caption-names-on-iphone", "style-all-captions-on-iphone", "caption-two-speakers-on-iphone", "caption-video-with-background-music-on-iphone", "prepare-icloud-videos-for-editing-on-iphone", "revise-video-after-export-on-iphone", "replace-clip-in-video-on-iphone", "make-vertical-and-landscape-video-versions-on-iphone", "shorten-video-without-speeding-up-speech-on-iphone", "add-end-credits-to-video-on-iphone", "add-song-lyrics-to-video-on-iphone", "change-music-without-changing-video-cuts-on-iphone", "highlight-detail-with-stickers-on-iphone"] },
      { label: "Plan and review with Claude", slugs: ["review-ai-video-edit-with-claude", "find-b-roll-in-your-footage-with-claude", "make-two-video-openings-with-claude", "make-shot-list-from-footage-with-claude"] },
      { label: "Refine an iPhone edit", slugs: ["remove-pauses-from-video-on-iphone", "choose-best-video-takes-on-iphone", "make-looping-video-on-iphone", "mix-photos-and-videos-on-iphone", "add-step-labels-to-video-on-iphone", "make-video-trailer-on-iphone", "keep-natural-sound-in-video-on-iphone", "edit-voiceover-led-video-on-iphone"] },
      { label: "Make something on iPhone", slugs: ["edit-screen-recording-demo-on-iphone", "make-recipe-video-on-iphone", "edit-two-person-interview-on-iphone", "make-silent-tutorial-on-iphone", "edit-workout-demo-on-iphone", "make-event-highlight-video-on-iphone", "edit-travel-recap-on-iphone", "edit-product-demo-on-iphone", "make-room-tour-video-on-iphone", "make-podcast-teaser-on-iphone", "edit-unboxing-video-on-iphone", "make-portfolio-video-on-iphone"] },
      { label: "Plan", slugs: ["write-a-hook", "structure-a-storytelling-video", "find-your-niche", "build-a-series", "batch-film-a-week"] },
      { label: "Film", slugs: ["frame-yourself", "light-a-talking-head", "record-clean-audio", "shoot-b-roll", "vlog"] },
      { label: "Edit", slugs: ["pace-a-short-form-video", "choose-captions", "cut-a-talking-head", "make-motion-graphics", "choose-music", "edit-for-retention", "repurpose-long-form-to-shorts"] },
      { label: "Grow", slugs: ["grow-on-tiktok", "grow-on-instagram-reels", "grow-on-youtube-shorts", "post-consistently", "read-your-analytics", "cross-post-without-watermark"] },
    ],
  },
  prompts: {
    key: "prompts",
    label: "Prompts",
    title: "Prompt library for AI video editing",
    description:
      "Prompts you can paste into Vyra, from a first rough cut to captions and music.",
    schema: "Article",
    intro: "Prompts you can paste into Vyra as they are. Start with how to prompt if this is your first edit. Every page shows a minimal, a standard, and a full version, and what to say when the result is off.",
    groups: [
      { label: "Start here", slugs: ["how-to-prompt-vyra", "using-claude-or-chatgpt-with-vyra", "troubleshooting"] },
      { label: "Cut and clean up", slugs: ["rough-cut", "talking-head-cleanup", "remove-filler", "highlight-reel", "vlog-rough-cut", "podcast-clip-selection", "talking-head-punch-ins", "day-in-the-life-cut", "faceless-video-assembly", "storytelling-video-structure", "ugc-hook-and-demo-structure", "before-after-reveal", "travel-recap-highlight-reel"] },
      { label: "Captions and text", slugs: ["captions", "podcast-clip-captions", "tutorial-captions-and-callouts"] },
      { label: "Music and pacing", slugs: ["beat-sync", "add-music", "montage-beat-sync", "vlog-music-and-pacing"] },
      { label: "Graphics and b-roll", slugs: ["motion-graphics", "b-roll", "product-demo-b-roll", "explainer-motion-graphics"] },
      { label: "Style", slugs: ["reference-style"] },
      { label: "Reframe and export", slugs: ["reframe-to-vertical", "screen-recording-reframe", "export-for-platform"] },
    ],
  },
  answers: {
    key: "answers",
    label: "Answers",
    title: "Straight answers about AI video editing",
    description:
      "Short answers to the questions people ask about AI editing.",
    schema: "Article",
    intro: "Short answers to the questions people ask about AI video editing. Numbers where we have them, and what we do not know yet.",
    groups: [
      { label: "Troubleshooting", slugs: ["why-is-my-video-upload-stuck", "why-cant-i-export-video-on-iphone", "why-does-my-exported-video-have-no-sound", "why-are-my-captions-out-of-sync", "why-wont-my-reference-video-open", "why-does-my-exported-video-look-blurry"] },
      { label: "Editing on iPhone", slugs: ["can-ai-edit-camera-roll-videos", "can-vyra-edit-in-background-on-iphone", "iphone-video-editor-free-vs-paid", "are-iphone-live-captions-saved-in-my-video"] },
      { label: "Picking an editor", slugs: ["best-ai-video-editor", "best-video-editor-for-beginners", "easiest-video-editor-for-social-media", "can-i-try-an-ai-video-editor-free", "can-i-try-a-video-editor-before-buying", "how-to-switch-video-editors", "video-editor-free-vs-paid", "how-much-does-a-professional-video-editor-cost", "what-ai-tools-do-content-creators-use"] },
      { label: "How AI editing works", slugs: ["can-ai-understand-raw-footage", "how-accurate-is-ai-transcription-for-captions", "what-video-formats-does-ai-editing-support", "can-ai-generate-motion-graphics-from-text", "does-beat-sync-work-for-every-genre", "does-scene-detection-work-in-low-light", "conversational-editing-vs-traditional-editing", "does-an-automated-video-maker-save-time", "automated-video-maker-vs-manual-editing", "can-ai-replace-content-creators"] },
      { label: "Time and workflow", slugs: ["why-does-vlog-editing-take-so-long", "how-long-does-it-take-to-edit-a-video", "how-to-automate-a-tiktok-editing-workflow", "does-vyra-have-a-video-editing-api"] },
      { label: "Editing with AI assistants", slugs: ["can-claude-edit-videos", "can-chatgpt-edit-videos", "what-is-an-agentic-video-editor", "video-editing-mcp", "edit-videos-by-describing"] },
    ],
  },
  tutorials: {
    key: "tutorials",
    label: "Tutorials",
    title: "Vyra tutorials",
    description:
      "Step by step in Vyra, from upload to export.",
    schema: "HowTo",
    intro: "Step by step in Vyra, from upload to export. Each one is a few minutes.",
  },
  tools: {
    key: "tools",
    label: "Tools",
    title: "Video editing tools, one task each",
    description:
      "One job per page. Captions, beat sync, motion graphics, silence removal, reframing, clips.",
    schema: "WebPage",
    intro: "One job per page. Pick the thing you need done, paste the prompt, and Vyra does it on your footage.",
    groups: [
      { label: "Captions and text", slugs: ["add-subtitles-to-video", "auto-caption-generator", "lower-third-generator", "title-card-maker"] },
      { label: "Cut", slugs: ["edit-video-by-typing", "remove-silence-from-video", "video-trimmer", "highlight-reel-maker", "podcast-clip-maker"] },
      { label: "Music", slugs: ["beat-sync-video-editor", "cut-video-to-music", "add-music-to-video"] },
      { label: "Graphics and layout", slugs: ["ai-motion-graphics-generator", "picture-in-picture-video-maker"] },
      { label: "Platforms", slugs: ["youtube-shorts-maker", "tiktok-video-editor", "instagram-reels-editor", "reframe-video-to-vertical"] },
    ],
  },
  templates: {
    key: "templates",
    label: "Templates",
    title: "Vyra templates and styles",
    description:
      "Video templates and written edit plans for your footage, with shot order, timing and prompts to adapt.",
    schema: "WebPage",
    intro: "Use these guides to choose a structure or copy a written edit plan into chat. Add the footage the plan needs, then review the result. Styles set fonts and colors.",
  },
  glossary: {
    key: "glossary",
    label: "Glossary",
    title: "Video editing glossary",
    description:
      "Editing terms in one sentence each, with how they show up in Vyra.",
    schema: "DefinedTerm",
  },
};

export const SECTION_KEYS = Object.keys(SECTIONS) as SectionKey[];

export type Entry = {
  section: SectionKey | "product";
  slug: string;
  url: string;
  title: string;
  description: string;
  updated: string;
  category?: string;
  video?: string;
  example?: string;
  /** Instagram reel ids from src/content/reels.json, shown as embeds. */
  reels: string[];
  /** Newsletter slugs pulled into the page as cards. */
  newsletter: string[];
  facts: string[];
  data: Record<string, unknown>;
  body: string;
  /** Programmatic family that built this page (src/lib/pseo). Unset on hand-written pages. */
  generated?: string;
  /** Breadcrumbs between the section hub and this page, for nested pages. */
  crumbs?: { label: string; href: string }[];
};

const CONTENT_DIR = path.join(process.cwd(), "src/content");

/** Build a lans-style facts list from typed frontmatter when no explicit `facts` is given. */
function deriveFacts(d: Record<string, unknown>): string[] {
  const out: string[] = [];
  const add = (label: string, v: unknown) => {
    if (v === undefined || v === null || v === "") return;
    const s = Array.isArray(v) ? v.map(String).join(", ") : String(v);
    if (/todo/i.test(s)) return;
    out.push(`${label}: ${s}`);
  };
  add("Platforms", d.platforms);
  add("Length", d.typical_length);
  add("Aspect", d.aspect);
  add("Difficulty", d.difficulty);
  add("Gear", d.gear);
  add("Level", d.level);
  if (d.reading_time) add("Read time", `${d.reading_time} min`);
  return out;
}

/** Drafts carry "(TODO confirm)" notes for Sulan. Keep them out of the rendered page:
    strip the notes, drop TODO sentences and placeholder lines, then drop headings left empty. */
function stripTodo(body: string): string {
  return body
    .replace(/[ \t]*\(TODO[^)]*\)/gi, "")
    .replace(/[ \t]*\bTODO\b[,:]?[^.\n]*\.?/g, "")
    .split("\n")
    .filter((line) => !/^\s*(Example creator)?\s*\.?\s*$/.test(line) || line.trim() === "")
    .join("\n")
    .replace(/^(#{2,3} [^\n]+)\n+(?=#{2,3} |$(?![\s\S]))/gm, "")
    .replace(/\n{3,}/g, "\n\n");
}

function readDir(section: SectionKey | "product"): Entry[] {
  const dir = path.join(CONTENT_DIR, section);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map((f) => {
      const slug = f.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(dir, f), "utf8");
      const { data, content } = matter(raw);
      const url = section === "product" ? `/${slug}` : `/${section}/${slug}`;
      const updated = data.updated
        ? new Date(String(data.updated)).toISOString().slice(0, 10)
        : "2026-09-24";
      const video = typeof data.video === "string" && !/todo/i.test(data.video) ? data.video : undefined;
      return {
        section,
        slug,
        url,
        title: String(data.title ?? slug),
        description: String(data.description ?? ""),
        updated,
        category: data.category ? String(data.category) : undefined,
        video,
        example: typeof data.example === "string" ? data.example : undefined,
        reels: Array.isArray(data.reels) ? data.reels.map(String) : [],
        newsletter: Array.isArray(data.newsletter) ? data.newsletter.map(String) : [],
        facts: Array.isArray(data.facts) ? data.facts.map(String).filter((f) => !/todo/i.test(f)) : deriveFacts(data),
        data,
        body: stripTodo(content).trim(),
      } satisfies Entry;
    })
    .sort((a, b) => a.title.localeCompare(b.title));
}

const writtenCache = new Map<string, Entry[]>();
const cache = new Map<string, Entry[]>();

/** Hand-written markdown entries only. The programmatic families read these as their dataset. */
export function getWrittenEntries(section: SectionKey | "product"): Entry[] {
  if (!writtenCache.has(section)) writtenCache.set(section, readDir(section));
  return writtenCache.get(section)!;
}

/** Hand-written entries plus any generated by src/lib/pseo for this section. */
export function getEntries(section: SectionKey | "product"): Entry[] {
  if (!cache.has(section)) {
    const written = getWrittenEntries(section);
    cache.set(section, section === "product" ? written : [...written, ...generatedEntries(section, getWrittenEntries)]);
  }
  return cache.get(section)!;
}

export function getEntry(section: SectionKey | "product", slug: string): Entry | undefined {
  return getEntries(section).find((e) => e.slug === slug);
}

export function getAllEntries(): Entry[] {
  return [...SECTION_KEYS, "product" as const].flatMap((s) => getEntries(s));
}

export type Faq = { q: string; a: string };

/** Pull Q/A pairs out of a "## FAQ" section. Questions are bold lines or ### headings. */
export function extractFaq(body: string): Faq[] {
  const m = body.match(/^## FAQ[^\n]*\n([\s\S]*?)(?=^## |(?![\s\S]))/m);
  if (!m) return [];
  const block = m[1];
  const lines = block.split("\n");
  const faqs: Faq[] = [];
  let q: string | null = null;
  let a: string[] = [];
  const flush = () => {
    if (q && a.join(" ").trim()) faqs.push({ q, a: a.join(" ").replace(/\s+/g, " ").trim() });
    q = null;
    a = [];
  };
  for (const line of lines) {
    const bold = line.match(/^\*\*(.+?)\*\*\s*(.*)$/);
    const h3 = line.match(/^###\s+(.+)$/);
    if (bold) {
      flush();
      q = bold[1].trim();
      if (bold[2]) a.push(bold[2]);
    } else if (h3) {
      flush();
      q = h3[1].trim();
    } else if (line.trim() === "") {
      // paragraph break inside an answer is fine
    } else if (q) {
      a.push(line.trim());
    }
  }
  flush();
  return faqs;
}

/** Bold names from the numbered list under "## The list", for ItemList schema. */
export function extractRanked(body: string): string[] {
  const m = body.match(/^## The list[^\n]*\n([\s\S]*?)(?=^## |(?![\s\S]))/m);
  if (!m) return [];
  const out: string[] = [];
  const re = /^\d+\.\s+\*\*(.+?)\.?\*\*/gm;
  let r: RegExpExecArray | null;
  while ((r = re.exec(m[1]))) out.push(r[1].replace(/\.$/, "").trim());
  return out;
}

/** Idea titles from "### 1. Title" headings, for ItemList schema on /ideas pages. */
export function extractIdeas(body: string): string[] {
  return [...body.matchAll(/^### \d+\.\s+(.+)$/gm)].map((m) => m[1].replace(/\*\*/g, "").trim());
}

/** First ordered list in the body, for HowTo schema steps. */
export function extractSteps(body: string): string[] {
  const lines = body.split("\n");
  const steps: string[] = [];
  let inList = false;
  for (const line of lines) {
    const m = line.match(/^\s*\d+\.\s+(.+)$/);
    if (m) {
      inList = true;
      steps.push(m[1].replace(/\*\*/g, "").trim());
    } else if (inList && line.trim() === "") {
      continue;
    } else if (inList && !line.match(/^\s+/)) {
      break;
    }
  }
  return steps;
}

/** Internal links in the body, deduped, excluding self. */
export function extractRelated(body: string, selfUrl: string): string[] {
  const out = new Set<string>();
  const re = /\]\((\/[a-z0-9\-\/]+)\)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(body))) {
    if (m[1] !== selfUrl) out.add(m[1]);
  }
  // bare paths in "Related" bullet lists, e.g. "- /formats/vlog"
  const bare = /^\s*[-*]\s+(\/[a-z0-9\-\/]+)\s*$/gm;
  while ((m = bare.exec(body))) {
    if (m[1] !== selfUrl) out.add(m[1]);
  }
  return [...out];
}

/** Resolve an internal URL to an entry (or a static page) for link cards. */
export function resolveUrl(url: string): { url: string; title: string; description?: string } | null {
  const parts = url.split("/").filter(Boolean);
  if (parts.length === 1) {
    const p = getEntry("product", parts[0]);
    if (p) return { url: p.url, title: p.title, description: p.description };
    const statics: Record<string, string> = {
      pricing: "Pricing",
      docs: "Docs",
      blog: "Blog",
    };
    if (statics[parts[0]]) return { url, title: statics[parts[0]] };
    if (SECTIONS[parts[0] as SectionKey]) return { url, title: SECTIONS[parts[0] as SectionKey].title };
    return null;
  }
  if (parts.length === 2) {
    const [section, slug] = parts;
    if (section === "docs") return { url, title: `Docs: ${slug.replace(/-/g, " ")}` };
    if (section === "blog") return { url, title: `Blog: ${slug.replace(/-/g, " ")}` };
    const e = SECTIONS[section as SectionKey] ? getEntry(section as SectionKey, slug) : undefined;
    if (e && section === "glossary") return { url: `/glossary#${e.slug}`, title: e.title, description: e.description };
    if (e) return { url: e.url, title: e.title, description: e.description };
  }
  if (parts.length === 3 && SECTIONS[parts[0] as SectionKey]) {
    const e = getEntry(parts[0] as SectionKey, `${parts[1]}/${parts[2]}`);
    if (e) return { url: e.url, title: e.title, description: e.description };
  }
  return null;
}
