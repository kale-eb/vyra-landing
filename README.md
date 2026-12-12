# Vyra landing page!!!

## Blog posts

Posts on [/blog](https://www.usevyra.com/blog) are written and published in **Admin → Blog** in the Vyra web app (`app.usevyra.com/admin?tab=blog`); see `v2/docs/admin/blog.md` in the app repository. This site reads published posts from Supabase with the publishable key and refreshes `/blog` and each post within a minute, so publishing needs no deploy. The sitemaps and `llms.txt` refresh on the same schedule.

- **Show on the blog** off (`hidden`) takes a published post off /blog and out of "More from the blog". Its URL still works and stays in the sitemap, so search traffic keeps landing.
- The older SEO guide lives in code in `src/app/blog/[slug]/data.ts` and uses the same `hidden` field. The editor refuses its URL.
- To build or run this site against the staging database, set `VYRA_SUPABASE_URL` and `VYRA_SUPABASE_PUBLISHABLE_KEY`.

## MCP tool list

[/docs/mcp/tools](https://www.usevyra.com/docs/mcp/tools) reads `src/content/mcp-tools.json`. After the MCP server's tools change in the app repository, regenerate it from a checkout of that repository's `main` with `node scripts/sync-mcp-tools.mjs <path to the checkout>`; the script's header lists the checkout's setup. It takes each tool's name, title and annotations from the server and keeps the hand-written category and summary, and it fails until a new tool has both.

## Homepage

The homepage (`src/components/home/`) is Sulan's final design from Dec 2026, rebuilt from the design lab (`sulanz/vyra-landing-lab`, `design-experiments/2026-12-finals-live`).

- **Layout:** from 1000 px up it is a 1440 px board, drawn at `--vh-zoom` as if the window were 2016 px wide. The boot script in `src/app/layout.tsx` sets the zoom before first paint. Below 1000 px the phone layout in `home-phone.css` takes over.
- **Media:** everything the page shows lives in the public R2 bucket `demo-assets` under `landing/home-2026-12/`, never in this repository. Components ask for media by key from `src/lib/home-media.ts`. Uploads are additive: a changed file gets a new name or a new prefix, and existing objects are never overwritten. `NEXT_PUBLIC_HOME_MEDIA_BASE` points the page at another copy, and its host must also be listed in `images.remotePatterns` in `next.config.ts`.
- **Picture sizes:** each picture is kept at 1x to 4x of the largest size the page draws it at (`assets/sets/KEY-wWIDTH.webp`, as far as its source goes; widths in `HOME_IMAGES`), each file encoded once from the lab's original. `HomeImg` serves them straight from R2 with `srcset` and `sizes` (no optimizer pass), so a 3x phone or a window zoomed to 200 % gets a file drawn for it and small screens never load 4x. The dithers are the same dots in whole pixels at every density (`image-set()`). The 3D phone's screen loads `hero3d/screen-x3/` on screens above 2.2x, and the connectors chain takes its layers from `apps/candy-x4/` when its still picked the 4x file.
- **Motion:** it runs only when `<html>` has `motion-live`. Reduce Motion, or `#still` in the address, gives `motion-still` and the still design.
  - The first screen animates in CSS.
  - `motion/` holds the scroll choreography and the connectors chain (desktop only).
  - `hero3d/` holds the three.js phone. It loads after `load`, only at 1000 px and up, and in its own chunk.
  - `cards/` holds the live edit and library cards.
- **Shared pill:** the top pill (`NavPill.tsx`) is also the blog's header.
- **Creator count:** the hero's exact count and the rounded "115k"s come from Supabase's `public_user_count()` (every row of public.users, one per account), read on the server at most once a minute (`src/lib/user-count.ts`). The page is rebuilt every minute, and `/api/creator-count` serves the same count to `client/LiveK.tsx`, which asks every 30 s and rolls up the hero's digits when the count rises. A failed read keeps the last count, and the browser never calls Supabase.

## Link previews

Every page shares `/vyra-share-2026-12.jpg` (`og:image` and the X card), set once in `src/lib/share-image.ts`. A blog or newsletter post with a cover shares its cover. A new picture gets a new file name, so apps that cached the old one fetch it afresh; the old files stay in `public/` for caches and outside links.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
