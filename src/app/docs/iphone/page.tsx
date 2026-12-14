import type { Metadata } from "next";
import Link from "next/link";
import SitePage, { Breadcrumbs } from "@/components/SitePage";
import IosAppButton from "@/components/IosAppButton";
import { SITE_URL } from "@/lib/content";

const url = `${SITE_URL}/docs/iphone`;
export const metadata: Metadata = {
  title: "iPhone editing reference - Vyra Docs",
  description: "Where to find native editing tools, caption sources, audio controls and export actions in Vyra on iPhone.",
  alternates: { canonical: url },
};
const faqs = [
  { question: "Where are captions in the iPhone editor?", answer: "Tap Captions in the editor tool row. Choose the audio source under Generate from, then the spoken language, style and words per caption. Generate and review the text before exporting." },
  { question: "Can I close the app during every export?", answer: "Follow the message for the current export. A local iPhone export can ask you to keep Vyra open. A server export uses a different route. Background AI editing does not mean every local export runs in the background." },
];
const graph = [
  { "@context": "https://schema.org", "@type": "TechArticle", headline: "iPhone editing reference", url, datePublished: "2026-12-14", dateModified: "2026-12-14", author: { "@type": "Organization", name: "Vyra" }, mainEntityOfPage: url },
  { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Vyra", item: SITE_URL }, { "@type": "ListItem", position: 2, name: "Docs", item: `${SITE_URL}/docs` }, { "@type": "ListItem", position: 3, name: "iPhone editing reference", item: url }] },
  { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
];

export default function IphoneDocsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <SitePage sourcePage="/docs/iphone" className="docs" trail={<Breadcrumbs items={[{ href: "/docs", label: "Docs" }]} />}>
        <h1>iPhone editing reference</h1>
        <p className="lead">Add the clips you filmed, describe the edit in chat and review the draft on the timeline. This reference lists the native tools and the caption, audio and export actions documented in Vyra’s current iPhone help.</p>
        <p>Checked December 14, 2026. Tool choices depend on the selected item and installed app. These instructions describe the iPhone interface; they do not imply matching Android or web controls.</p>
        <IosAppButton sourcePage="/docs/iphone" placement="header" />
        <p>New iPhone accounts receive 100 free credits. Free iPhone exports are 720p with a watermark. App Store Plus and Pro limits are separate from the web three-day trial.</p>
        <nav aria-label="Reference sections"><ul><li><a href="#editing-tools">Editing tools</a></li><li><a href="#captions">Captions</a></li><li><a href="#audio">Audio</a></li><li><a href="#export">Export and save</a></li></ul></nav>
        <section id="editing-tools">
          <h2>Editing tools</h2>
          <p>The editor’s bottom tool row includes Add, Text, Adjustment, Captions, Voiceover, Sounds, Elements, Image, Layout and Layers. Tap a timeline item for the tools that apply to that item.</p>
          <p>Depending on the item, clip tools include Transform, Crop, Split, Duplicate, Slip, Volume, Mute, Opacity, Filters, Adjust, Effects, Smart mask, Extract audio, Clean audio and Delete.</p>
          <p>Crop adds a rectangle mask. For a subject outline, Smart mask opens Cutout with Remove Background and Track object. A crop, an object selection and a canvas resize solve different problems. Review the moving result before keeping a mask.</p>
          <p>For a ready sequence, browse the <Link href="/templates">written edit plans</Link>. They provide footage checklists, suggested timing and briefs to copy into chat.</p>
        </section>
        <section id="captions">
          <h2>Choose and review captions</h2>
          <ol><li>Tap Captions in the tool row.</li><li>Choose Generate from. The sources are All audio, Video only, Voiceover and Music lyrics.</li><li>Choose Spoken language, a style under Styles and Words per caption.</li><li>Tap Generate captions or Replace captions as offered.</li><li>Tap a caption for Edit, Split, Delete, Style or Move, then check the words and placement.</li></ol>
          <p>Source selection decides which audio should be captioned. A spoken-language choice does not by itself promise a translated track. For a full walkthrough, use <Link href="/how-to/add-captions-to-videos-on-iphone">adding captions on iPhone</Link>.</p>
        </section>
        <section id="audio">
          <h2>Choose the intended audio</h2>
          <p>Voiceover in the tool row offers Record and Generate. Sounds includes Sounds and Music. Creating generated media uses credits; check the offered action and plan before proceeding.</p>
          <p>Tap a clip for Volume, Mute, Extract audio and Clean audio. Listen to the combined mix before muting a recording that may contain a sound you want to keep.</p>
          <p>Audio effects are in the Audio tab of Add effect. The documented effects include Filter with low and high cut, EQ, Compressor, Reverb and Echo. Treat a particular recording and compare it with the original rather than assuming an effect repairs every source problem.</p>
        </section>
        <section id="export">
          <h2>Export, then save or share</h2>
          <ol><li>Tap Export and review the quality offered for the current canvas and plan.</li><li>Read the status. Keep Vyra open identifies a local iPhone export; Exporting on the server identifies a server export.</li><li>If a phone export fails, Export on our servers or Try iPhone again can be offered. Use the action shown for the project.</li><li>When Your video is ready appears, use Save to Gallery or Share video. Review the completed file.</li><li>Find earlier finished exports under Library, then Exports. Press and hold an export for the actions available for it.</li></ol>
          <p>A phone export can prepare up to 32 motion graphics. Lower resolution does not change that count. For more graphics, or a motion-graphic video longer than three hours, use the documented server route. See <Link href="/answers/iphone-export-too-many-motion-graphics">the motion-graphic export limit</Link> and <Link href="/answers/why-cant-i-export-video-on-iphone">export troubleshooting</Link>.</p>
        </section>
        <section><h2>FAQ</h2>{faqs.map(({ question, answer }) => <div key={question}><h3>{question}</h3><p>{answer}</p></div>)}</section>
        <section><h2>Sources and maintenance</h2><p>This first-party reference was checked against Vyra’s current in-app help sections Editing tools on iPhone, Captions, Audio features and Exporting on iPhone on December 14, 2026. It publishes those user-facing controls in a linkable reference; it is not a product benchmark.</p><p>The <a href="https://apps.apple.com/us/app/vyra-ai-video-editor/id6808889012">official App Store listing</a> identifies the native app and its subscription options. <Link href="/blog/vyra-mobile">Caleb’s mobile release post</Link> explains background AI editing. Check the current export message for the separate local-versus-server export route.</p></section>
      </SitePage>
    </>
  );
}
