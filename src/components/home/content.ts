// The words of Sulan's final (lab c7398ed3, finalAc.html), line by line as the board sets them. Copy is the final's own:
// don't change it here without Caleb and Sulan. Line breaks are the board's; the phone layout lets each block wrap.

export const TALK = [
  { charm: "bulb", ask: "any ideas for my next art video?", reply: "Here’s 5 ideas I found for your art videos!", size: [38, 64] },
  { charm: "scissors", ask: "can you edit all my clips from last night?", reply: "Finished editing your 52-second art montage!", size: [48, 62] },
  { charm: "plane", ask: "love it, post it!", reply: "Posted! It’s live on your Instagram", size: [59, 50] },
  { charm: "heart", ask: "how’s my founder story doing?", reply: "57,744 views and 338 saves so far", size: [49, 48] },
] as const;

export const JOBS = [
  {
    id: "idea",
    charm: "bulb",
    charmSize: [57, 96],
    heading: ["It watches", "what’s working"],
    sentence: ["We index over 100k reels a", "month to show you what’s", "doing well for creators like you"],
    card: "card-r4-light-dither-idea",
    cardAlt: "Vyra’s chat suggesting four trending art videos to make",
    live: false,
  },
  {
    id: "edit",
    charm: "scissors",
    charmSize: [75, 96],
    heading: ["It edits the", "whole video"],
    sentence: ["Send all your clips and get", "back a finished video, cut to the", "beat, with captions and music"],
    card: "card-r4-light-dither-edit",
    cardAlt: "Vyra turning 37 clips into a finished reel on the timeline",
    live: true,
  },
  {
    id: "post",
    charm: "plane",
    charmSize: [96, 81],
    heading: ["It posts when", "you say so"],
    sentence: ["Say “post it” and it’s live on Instagram", "or YouTube, caption and all"],
    card: "card-r4-light-dither-post",
    cardAlt: "Vyra posting a finished reel to Instagram from the chat",
    live: false,
  },
  {
    id: "worked",
    charm: "heart",
    charmSize: [96, 93],
    heading: ["It manages", "your socials"],
    sentence: ["It tracks every post,", "replies to comments and", "DMs when you ask, and", "tells you what to make next"],
    card: "card-r4-light-dither-worked",
    cardAlt: "Vyra reporting how a posted reel is doing",
    live: false,
  },
] as const;

export const LIBRARY = {
  heading: "It learns your style",
  sentence: ["It remembers your titles, your", "pacing and the creators you love,", "so every edit needs fewer notes"],
};

export const APPS = {
  heading: ["Connect your socials, your tools,", "your whole stack"],
  sentence: ["Vyra pulls footage from your Drive or Dropbox and posts to", "Instagram and YouTube when you say so, all from one chat"],
  live: "Instagram, YouTube, Google Drive, Dropbox and Notion",
  soon: "TikTok, Facebook, Gmail and Shopify",
  phone: "your photo library",
};

export type Plan = {
  name: string;
  forWhom: [string, string];
  price: string;
  credits: string;
  storage: string;
  export: string;
  /** the credits meter: filled cells (each 12 px with a 2 px gap; Pro's 16 fill it) */
  cells: number;
  colors: { base: string; top: string; meter: string; cell: string };
  plate: "pl-get-starter-yellow-w231" | "pl-get-pro-purple-w231" | "pl-get-mcp-starter-sky-w231" | "pl-get-mcp-pro-green-w231";
  tone: "yellow" | "purple" | "sky" | "green";
  check: "ck-yellow" | "ck-purple" | "ck-blue" | "ck-green";
  button: string;
};

export const PRICING = {
  heading: "Pricing",
  sentence: ["Everything in one app, or plug Vyra into", "the AI you already pay for"],
  groups: [
    { name: "Vyra AI", note: "everything in one app" },
    { name: "Your own AI", note: null },
  ],
  plans: [
    {
      name: "Vyra AI Starter", forWhom: ["Everything", "in one app"], price: "$54", credits: "6,000", storage: "100 GB storage", export: "1440p export",
      cells: 6, colors: { base: "#EEC659", top: "#3F3F3C", meter: "#9C8445", cell: "#EEC659" },
      plate: "pl-get-starter-yellow-w231", tone: "yellow", check: "ck-yellow", button: "Get Starter",
    },
    {
      name: "Vyra AI Pro", forWhom: ["For the creator", "posting every day"], price: "$129", credits: "15,800", storage: "500 GB storage", export: "4K export",
      cells: 16, colors: { base: "#B39BF2", top: "#3C3D45", meter: "#786BA1", cell: "#B39BF2" },
      plate: "pl-get-pro-purple-w231", tone: "purple", check: "ck-purple", button: "Get Pro",
    },
    {
      name: "MCP Starter", forWhom: ["For Claude,", "ChatGPT or Cursor"], price: "$24", credits: "1,850", storage: "100 GB storage", export: "1440p export",
      cells: 2, colors: { base: "#8FAEF5", top: "#3A3D45", meter: "#6376A3", cell: "#8FAEF5" },
      plate: "pl-get-mcp-starter-sky-w231", tone: "sky", check: "ck-blue", button: "Get MCP Starter",
    },
    {
      name: "MCP Pro", forWhom: ["Your AI, more", "room to work"], price: "$65", credits: "7,300", storage: "500 GB storage", export: "4K export",
      cells: 8, colors: { base: "#86D29D", top: "#3A3F41", meter: "#5D8C6E", cell: "#86D29D" },
      plate: "pl-get-mcp-pro-green-w231", tone: "green", check: "ck-green", button: "Get MCP Pro",
    },
  ] satisfies Plan[],
  trial: ["Every plan starts with a ", "3-day free trial", " on the web"],
};

export type Platform = "tiktok" | "instagram" | "linkedin" | "buffer";
export type Tint = "blue" | "purple" | "pink" | "green" | "yellow" | "orange";

export type Review = {
  name: string;
  handle: string;
  avatar: "av-joshua" | "av-mel" | "av-claire" | "av-lauren" | "av-tamilore" | "av-joshua-zloof" | "av-aly" | "av-lea" | "av-punchpass";
  /** the accounts the card links to; a card with one links its whole top row there */
  links: { href: string; platform: Platform; label?: string }[];
  quote: string[];
  /** the quote's box on the board (the cards in a column line up by it) */
  quoteHeight: number;
  role: string;
  followers: string;
  tint: Tint;
};

// Round 11: three columns, listed column by column.
export const REVIEW_COLUMNS: Review[][] = [
  [
    {
      name: "Joshua", handle: "@jooqi", avatar: "av-joshua", links: [{ href: "https://www.tiktok.com/@jooqi", platform: "tiktok" }],
      quote: ["I’ve never seen something", "work so well. This is mad", "revolutionary… I love this", "product so much"], quoteHeight: 136,
      role: "UGC creator", followers: "259.6K followers", tint: "blue",
    },
    {
      name: "Mel", handle: "@localstory.co", avatar: "av-mel", links: [{ href: "https://www.tiktok.com/@localstory.co", platform: "tiktok" }],
      quote: ["I was so excited when Vyra", "came about. I was like, this", "is amazing. It connects to", "my Claude"], quoteHeight: 136,
      role: "Runs a video studio", followers: "1.9K followers", tint: "purple",
    },
    {
      name: "Claire", handle: "@sigmagirlgrind", avatar: "av-claire", links: [{ href: "https://www.instagram.com/sigmagirlgrind/", platform: "instagram" }],
      quote: ["i’ve been posting content", "on instagram & tiktok for", "the last 5 years, and vyra", "is a game changer!! no", "more manually fixing the", "caption, putting title,", "cutting blank spaces"], quoteHeight: 238,
      role: "Founder, Lans", followers: "2K followers", tint: "blue",
    },
  ],
  [
    {
      name: "Lauren", handle: "@efronnails", avatar: "av-lauren", links: [{ href: "https://www.instagram.com/efronnails/", platform: "instagram" }],
      quote: ["This may have edited my", "video better than I do 😂 And", "it took no time or effort"], quoteHeight: 102,
      role: "Celebrity nail tech", followers: "21K followers", tint: "pink",
    },
    {
      name: "Tamilore Oladipo", handle: "buffer.com", avatar: "av-tamilore", links: [{ href: "https://buffer.com/resources/ai-video-tools/", platform: "buffer" }],
      quote: ["Unlike many other AI", "video editors, Vyra wasn't", "retro-fitted with AI", "features. It was built that", "way: the editor is", "effectively a chat window,", "rather than a toolbar of", "different AI features"], quoteHeight: 272,
      role: "Sr. Content Creator, Buffer", followers: "26K followers on LinkedIn", tint: "green",
    },
    {
      name: "Joshua Zloof", handle: "@joshuazloof", avatar: "av-joshua-zloof", links: [{ href: "https://www.instagram.com/joshuazloof/", platform: "instagram" }],
      quote: ["It’s amazing!!!!! Like literally", "life changing. Great job I’ve", "already called 10 friends to", "tell them about it 😂"], quoteHeight: 136,
      role: "Co-founded Sudden Coffee", followers: "918 followers", tint: "yellow",
    },
  ],
  [
    {
      name: "Aly", handle: "@alyveeza.ai", avatar: "av-aly",
      links: [
        { href: "https://www.instagram.com/alyveeza.ai/", platform: "instagram", label: "Aly on Instagram" },
        { href: "https://www.linkedin.com/in/alymoursy/", platform: "linkedin", label: "Aly on LinkedIn" },
      ],
      quote: ["No joke. Every video I edited", "with Vyra has gotten me", "over 10,000 views… It's the", "best editor i’ve ever used"], quoteHeight: 136,
      role: "Founder, Veeza AI (YC F26)", followers: "15K followers", tint: "yellow",
    },
    {
      name: "Lea", handle: "@theluckywonder", avatar: "av-lea", links: [{ href: "https://www.instagram.com/theluckywonder/", platform: "instagram" }],
      quote: ["The app is great! I can’t wait", "for it to fully take off! It is", "such a much deserve app! ✨", "… I use it all the time it has", "been a big help!"], quoteHeight: 170,
      role: "Fountain pens, journaling", followers: "2.1K followers", tint: "orange",
    },
    {
      name: "Lachlan", handle: "@punchpass.app", avatar: "av-punchpass", links: [{ href: "https://www.instagram.com/punchpass.app/", platform: "instagram" }],
      quote: ["Honestly, it’s really good.", "I’ve been loving the tool. I", "use it all the time… When I", "want a certain clip, it", "usually pulls the right clip", "that I need"], quoteHeight: 204,
      role: "Founder, PunchPass", followers: "10K followers", tint: "pink",
    },
  ],
];

/** The card colours (final.py): the plate under the card, the face's gradient, its hairline, the follow button's edge. */
export const TINTS: Record<Tint, { base: string; top: string; line: string; follow: string }> = {
  blue: { base: "#8FAEF5", top: "#ECF1FF", line: "#C1D2FA", follow: "#BCCEF9" },
  purple: { base: "#B39BF2", top: "#F4EFFF", line: "#D5C8F8", follow: "#D1C3F7" },
  pink: { base: "#F29BBE", top: "#FFECF3", line: "#F8C8DB", follow: "#F7C3D8" },
  green: { base: "#86D29D", top: "#EAF9EE", line: "#BCE6C9", follow: "#B6E4C4" },
  yellow: { base: "#EEC659", top: "#FFF7DC", line: "#F6E0A4", follow: "#F5DD9B" },
  orange: { base: "#F3A57C", top: "#FFF0E7", line: "#F8CEB7", follow: "#F8C9B0" },
};

/**
 * The phone's reviews, in order: the best five, stacked (Sulan, 2026-12-12: "can we just feature the top / best four to five
 * reviews? having a side scroll feels a bit unintuitive on mobile"). The biggest audience, the clearest result, the funniest
 * line, the press, the five-years poster. The board keeps all nine.
 */
export const PHONE_REVIEWS = ["Joshua", "Aly", "Lauren", "Tamilore Oladipo", "Claire"] as const;

export const REVIEW_FACES = ["av-joshua", "av-lauren", "av-aly", "av-mel", "av-claire"] as const;
export const HERO_FACES = ["av-joshua", "av-lauren", "av-aly", "av-claire", "av-tamilore"] as const;

/**
 * The questions and Vyra's answers. The chat window shows one at a time; each question is also a native disclosure with
 * its whole answer, and the FAQPage schema is built from this list, so the page and the schema always say the same thing.
 * lines: the answer as the chat window sets it (440 px wide).
 */
export const QUESTIONS = [
  { q: "What is Vyra?", lines: ["I’m your personal content agent! Text", "me or send a voice note. I find what’s", "working in your niche, edit your clips,", "post when you say so and keep an eye", "on your socials"] },
  { q: "Do you make the video for me?", lines: ["I edit the footage you film. I can add", "music, captions, voiceover and sound", "effects, but the video is always yours"] },
  { q: "Where can you post?", lines: ["Instagram Reels and YouTube. Just say", "“post it” or tap Post. Instagram needs a", "Creator or Business account, which is", "free to switch to"] },
  { q: "How do you know what worked?", lines: ["Link your Instagram or YouTube and I", "read your views, watch time and", "comments, then tell you what’s landing"] },
  { q: "Do I need to know how to edit?", lines: ["Nope! Tell me what you want in your", "own words. The full timeline editor is", "there whenever you want to jump in"] },
  { q: "Can I try it first?", lines: ["Yes! The web app comes with a 3-day", "free trial"] },
  { q: "Can I use you from Claude or ChatGPT?", lines: ["Yes! With an MCP plan, Claude,", "ChatGPT or Cursor can run my editor.", "Ideas and posting work there too, just", "like in the app and on the web"] },
] as const;

/** The design opens on question 2 answered, under question 1. */
export const QUESTION_OPEN = 1;

export const answerText = (lines: readonly string[]) => lines.join(" ");

export const DOCK = [
  { charm: "bubble", label: "Talk", size: [118, 112] },
  { charm: "bulb", label: "Ideas", size: [67, 112] },
  { charm: "scissors", label: "Edit", size: [87, 112] },
  { charm: "plane", label: "Post", size: [133, 112] },
  { charm: "heart", label: "Socials", size: [115, 112] },
] as const;
