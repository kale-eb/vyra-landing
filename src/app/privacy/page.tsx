import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy - Vyra",
  description:
    "Learn how Vyra collects, uses, and protects your information when you use our video editing platform.",
  alternates: { canonical: `${SITE_URL}/privacy` },
};

export default function PrivacyPage() {
  return (
    <>
      {/* Minimal nav - just the logo */}
      <nav className="fixed top-0 right-0 left-0 z-50 border-b border-[var(--surface-border)] bg-white/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)] backdrop-blur-2xl backdrop-saturate-150">
        <div className="mx-auto flex h-[72px] max-w-6xl items-center px-6">
          <Link
            href="/"
            className="text-[22px] font-extrabold tracking-tight text-[var(--foreground)]"
            style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}
          >
            Vyra
          </Link>
        </div>
      </nav>

      <main className="mx-auto max-w-3xl px-6 pt-32 pb-24">
        <h1
          className="mb-2 text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl"
          style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}
        >
          Privacy Policy
        </h1>
        <p className="mb-12 text-[15px] text-[var(--foreground-subtle)]">
          Effective Date: December 12, 2026
        </p>

        <div className="space-y-10 text-[15px] leading-[1.8] text-[var(--foreground-muted)]">
          {/* 1 */}
          <section>
            <h2 className="mb-3 text-lg font-semibold text-[var(--foreground)]">
              1. Introduction
            </h2>
            <p>
              This Privacy Policy explains how Vyra Inc. (&quot;Vyra,&quot; &quot;we,&quot;
              &quot;us,&quot; or &quot;our&quot;) collects, uses, and protects
              your information when you use our video editing platform. We built
              Vyra to be a place you can trust with your work - this policy spells
              out exactly what we do, and just as importantly, what we never do,
              with your data.
            </p>
          </section>

          {/* 2 - the trust section, up front on purpose */}
          <section>
            <h2 className="mb-3 text-lg font-semibold text-[var(--foreground)]">
              2. Your Videos &amp; Content - Our Core Commitment
            </h2>
            <p className="mb-3">
              Your projects, uploads, and exports are yours. This is the part of
              the policy that matters most, so we&apos;ll be direct:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <span className="font-medium text-[var(--foreground)]">
                  You own your content.
                </span>{" "}
                We claim no ownership of the videos, images, audio, or projects
                you upload or create.
              </li>
              <li>
                <span className="font-medium text-[var(--foreground)]">
                  We use it only to run and improve Vyra.
                </span>{" "}
                Your content is used to provide the editing, analysis, and
                rendering features you ask for, and to improve our service
                internally. That&apos;s it.
              </li>
              <li>
                <span className="font-medium text-[var(--foreground)]">
                  We never sell it. We never use it for advertising.
                </span>{" "}
                We do not sell, rent, or trade your content, and we do not sell your
                personal data for money. We never use your content to serve you
                ads, and your videos, images, audio, and projects never go to our
                advertising partners. Section 10 explains the limited app data they
                do receive.
              </li>
              <li>
                <span className="font-medium text-[var(--foreground)]">
                  It is never shared outside Vyra
                </span>{" "}
                except with the specific service providers we rely on to actually
                deliver the product - for example, the AI services that understand
                your video, transcribe your audio, and render your exports. Those
                providers act only on our behalf, only to deliver those features.
              </li>
              <li>
                <span className="font-medium text-[var(--foreground)]">
                  Our providers do not train on your content.
                </span>{" "}
                Under the commercial terms of the plans we use, the third-party AI
                and infrastructure providers that process your content are not
                permitted to use it to train their own models or for any purpose
                other than providing services to Vyra.
              </li>
              <li>
                <span className="font-medium text-[var(--foreground)]">
                  It&apos;s encrypted and access-controlled.
                </span>{" "}
                Your content is encrypted in transit and at rest, isolated per
                account, and protected by access controls.
              </li>
              <li>
                <span className="font-medium text-[var(--foreground)]">
                  You can delete it.
                </span>{" "}
                Delete a file, a project, or your whole account, and the
                underlying data is removed (see Data Retention below).
              </li>
            </ul>
          </section>

          {/* 3 */}
          <section>
            <h2 className="mb-3 text-lg font-semibold text-[var(--foreground)]">
              3. Information We Collect
            </h2>

            <h3 className="mt-4 mb-2 text-[15px] font-semibold text-[var(--foreground)]">
              Account Information
            </h3>
            <ul className="list-disc space-y-1 pl-6">
              <li>Email address</li>
              <li>Name</li>
              <li>
                Authentication credentials (we store a securely hashed password -
                never your password in plain text - or rely on your Google
                Sign-In)
              </li>
            </ul>

            <h3 className="mt-4 mb-2 text-[15px] font-semibold text-[var(--foreground)]">
              Content You Create
            </h3>
            <ul className="list-disc space-y-1 pl-6">
              <li>Projects and all project data</li>
              <li>Uploaded files (videos, images, audio, documents)</li>
              <li>Video editor compositions and exports</li>
            </ul>

            <h3 className="mt-4 mb-2 text-[15px] font-semibold text-[var(--foreground)]">
              Usage Data
            </h3>
            <ul className="list-disc space-y-1 pl-6">
              <li>Feature usage and API requests</li>
              <li>Performance and reliability metrics</li>
            </ul>

            <h3 className="mt-4 mb-2 text-[15px] font-semibold text-[var(--foreground)]">
              Device &amp; Advertising Data (iPhone app)
            </h3>
            <ul className="list-disc space-y-1 pl-6">
              <li>Device and app details, such as device model, operating system, app version, and IP address</li>
              <li>
                Device identifiers: Apple&apos;s identifier for vendors (IDFV) and, only if you allow tracking, the advertising identifier (IDFA)
              </li>
              <li>Whether you installed and opened the app after seeing an ad, signed up, finished your first export, or purchased a subscription</li>
            </ul>

            <h3 className="mt-4 mb-2 text-[15px] font-semibold text-[var(--foreground)]">
              Payment Information
            </h3>
            <ul className="list-disc space-y-1 pl-6">
              <li>
                Subscription and billing data is processed by Stripe on the web, by
                Apple on iPhone, and by Google Play on Android. RevenueCat manages
                subscription status in the iPhone and Android apps. We do not store
                your payment card details.
              </li>
            </ul>
          </section>

          {/* 4 */}
          <section>
            <h2 className="mb-3 text-lg font-semibold text-[var(--foreground)]">
              4. How We Use Your Information
            </h2>
            <ul className="list-disc space-y-1 pl-6">
              <li>Provide and operate our service</li>
              <li>Authenticate your account</li>
              <li>Generate AI-powered scripts and analyze your videos</li>
              <li>Process and render video exports</li>
              <li>Track usage for billing</li>
              <li>
                Improve our service internally (for example, diagnosing issues
                and making our features work better)
              </li>
              <li>Send important service updates</li>
              <li>
                Measure whether our ads work and reach more people who may want
                Vyra (see section 10)
              </li>
            </ul>
          </section>

          {/* 5 */}
          <section>
            <h2 className="mb-3 text-lg font-semibold text-[var(--foreground)]">
              5. Service Providers (Sub-Processors)
            </h2>
            <p className="mb-3">
              We use a small set of trusted providers to operate Vyra. They
              process your data only on our behalf and only to deliver the
              features below. Under the plans we use, they do not use your content
              to train their own models or for any unrelated purpose.
            </p>
            <ul className="list-disc space-y-1 pl-6">
              <li>
                <span className="font-medium text-[var(--foreground)]">
                  AI assistant:
                </span>{" "}
                OpenAI
              </li>
              <li>
                <span className="font-medium text-[var(--foreground)]">
                  AI video understanding &amp; scripting:
                </span>{" "}
                Google (Gemini)
              </li>
              <li>
                <span className="font-medium text-[var(--foreground)]">
                  Audio transcription:
                </span>{" "}
                ElevenLabs
              </li>
              <li>
                <span className="font-medium text-[var(--foreground)]">
                  Generated images, voiceovers, sound effects and music:
                </span>{" "}
                OpenAI, ElevenLabs and Google
              </li>
              <li>
                <span className="font-medium text-[var(--foreground)]">
                  Embeddings (semantic search):
                </span>{" "}
                OpenAI
              </li>
              <li>
                <span className="font-medium text-[var(--foreground)]">
                  Authentication &amp; database:
                </span>{" "}
                Supabase, and Google for Google Sign-In
              </li>
              <li>
                <span className="font-medium text-[var(--foreground)]">
                  Storage &amp; video processing:
                </span>{" "}
                Cloudflare R2, Google Cloud, and Amazon Web Services
              </li>
              <li>
                <span className="font-medium text-[var(--foreground)]">
                  Hosting:
                </span>{" "}
                Vercel and Railway
              </li>
              <li>
                <span className="font-medium text-[var(--foreground)]">
                  Connecting accounts you link (YouTube, Google Drive and others):
                </span>{" "}
                Composio
              </li>
              <li>
                <span className="font-medium text-[var(--foreground)]">
                  Payments:
                </span>{" "}
                Stripe for subscription billing on the web; Apple and RevenueCat
                for subscriptions on iPhone; Google Play and RevenueCat for
                subscriptions on Android
              </li>
              <li>
                <span className="font-medium text-[var(--foreground)]">
                  Product analytics:
                </span>{" "}
                Privacy-respecting analytics to understand feature usage and
                performance
              </li>
            </ul>
            <p className="mt-3">
              We keep this list current. Each provider operates under its own
              privacy policy and contractual data-protection terms with Vyra.
            </p>
          </section>

          {/* 6 */}
          <section>
            <h2 className="mb-3 text-lg font-semibold text-[var(--foreground)]">
              6. Third-Party Agent Access (MCP)
            </h2>
            <p className="mb-3">
              Vyra supports the Model Context Protocol (MCP), which lets AI
              agents you choose (such as Claude, ChatGPT, Codex, Cursor, or other
              MCP-compatible clients) work in your Vyra account on your behalf.
              The MCP server is headless: the agent&apos;s actions run on
              Vyra&apos;s servers, not in your browser, and nothing needs to be
              open on your device. The tools it can use are listed at{" "}
              <a href="https://www.usevyra.com/docs/mcp/tools" className="underline">
                usevyra.com/docs/mcp/tools
              </a>
              .
            </p>
            <p className="mb-3">When you authorize a third-party agent:</p>
            <ul className="list-disc space-y-1 pl-6">
              <li>You sign in to Vyra and approve the agent through OAuth before it gets any access</li>
              <li>The agent acts as you across your Vyra account: it can list, create, and edit your projects, read your library, media, transcripts, analyses and the notes Vyra keeps for you, generate media charged to your credits, and export videos</li>
              <li>If you connected Instagram, TikTok, YouTube, Google Drive, Dropbox, Facebook or Notion, the agent can read from and act on those accounts the same way Vyra&apos;s own assistant can, such as posting a finished video. An action you set to require approval waits until the agent submits your approval of its preview</li>
              <li>You can sign out every agent at any time in Settings &rarr; External Agent in the Vyra web app, or remove Vyra from your AI client</li>
            </ul>
            <p className="mt-3">
              The external agent is the AI you bring. Vyra receives the tool
              calls the agent makes and their inputs, not your conversation with
              it. We keep a record of each call (the tool, the project, whether it
              succeeded and how long it took) to run, secure and improve the
              service. When a tool analyzes, transcribes or generates media, Vyra
              sends what that tool needs to the providers in section 5, as it does
              in the Vyra app. The agent processes the data it receives under its
              own provider&apos;s policy, which we do not control. Please review
              the privacy policy of any agent you authorize.
            </p>
          </section>

          {/* 7 */}
          <section>
            <h2 className="mb-3 text-lg font-semibold text-[var(--foreground)]">
              7. Connected Instagram Accounts
            </h2>
            <p className="mb-3">
              You can connect an Instagram professional account (Creator or
              Business) in Account &rarr; Instagram. Vyra only reads and acts on
              the account you connect, and only for you.
            </p>
            <h3 className="mt-4 mb-2 text-[15px] font-semibold text-[var(--foreground)]">
              What we access
            </h3>
            <ul className="list-disc space-y-1 pl-6">
              <li>Your profile: Instagram user ID, username, account type, profile picture, follower and post counts. Your access token is stored encrypted.</li>
              <li>Your posts: captions, type, date, link, cover image, likes and comment counts.</li>
              <li>Your insights: for your posts, views, reach, saves, shares, average watch time and skip rate. For your account, daily views, reach, accounts engaged, interactions, follows and unfollows and link taps, and the age, gender, country and city breakdown of your followers. Instagram gives these as totals; we don&apos;t receive who viewed or followed you.</li>
              <li>Comments on your posts: their text, the commenter&apos;s username and Instagram ID, time, likes and whether they&apos;re hidden.</li>
              <li>Your direct messages: who each conversation is with (their username and, when Instagram gives it, follower count), and the messages&apos; text, sender and time.</li>
              <li>For automations: whether a message Vyra sent was seen, reactions to messages, buttons or quick replies people tap, and the link or ad that opened a conversation. When an automation is limited to followers, Vyra checks through Instagram whether the person who messaged you follows you.</li>
            </ul>
            <h3 className="mt-4 mb-2 text-[15px] font-semibold text-[var(--foreground)]">
              How we get it
            </h3>
            <ul className="list-disc space-y-1 pl-6">
              <li>When you connect, we read your newest 100 posts with their numbers, the comments on your posts from the last 30 days, and your account&apos;s numbers for the last 90 days. We don&apos;t read your past direct messages.</li>
              <li>After that, Instagram sends Vyra new comments and direct messages as they arrive, and we read more when you or the assistant ask for it.</li>
            </ul>
            <h3 className="mt-4 mb-2 text-[15px] font-semibold text-[var(--foreground)]">
              How we use it
            </h3>
            <ul className="list-disc space-y-1 pl-6">
              <li>To publish a finished video as a Reel, only when you tap Post or ask the assistant to post it.</li>
              <li>So the assistant can tell you how your posts and account are doing, answer questions about your comments and messages, and learn your style. To do that it reads your recent Reels: it downloads them, transcribes what is said and looks at frames. It writes a short profile of your content to your Vyra memory.</li>
              <li>To reply to, post, hide or delete comments, turn comments off on a post, or send a direct message from your account, only when you ask the assistant to. In Account &rarr; Instagram you choose what the assistant may do; by default it shows you each reply or message and sends it only when you approve.</li>
              <li>To run automations you set up with the assistant (for example, a private reply to people who comment a word, or a ping when someone asks about prices). Once you approve an automation, Vyra sends its replies and messages from your account each time it applies, only as the approved automation describes. If its messages or actions change, it waits for your approval again.</li>
              <li>To make an editing template from your newest Reels, when you choose &quot;Create a template from your Instagram&quot;.</li>
            </ul>
            <p className="mt-3">
              <span className="font-medium text-[var(--foreground)]">
                Instagram data is never used for advertising, never sold, and never
                used to train AI models.
              </span>
            </p>
            <h3 className="mt-4 mb-2 text-[15px] font-semibold text-[var(--foreground)]">
              How long we keep it
            </h3>
            <ul className="list-disc space-y-1 pl-6">
              <li>Your post list and its numbers, your account&apos;s numbers, comments and direct messages are kept while you&apos;re connected, and updated as Instagram sends changes.</li>
              <li>Downloaded copies of your Reels are deleted after 30 days. Their transcripts are kept until you disconnect.</li>
              <li>Lists the assistant saves while working (for example, comments it picked out) are deleted after 7 days.</li>
              <li>A record of each automated action (who it went to, the message, and how they responded) is kept while you&apos;re connected, so you and the assistant can see how automations do.</li>
            </ul>
            <h3 className="mt-4 mb-2 text-[15px] font-semibold text-[var(--foreground)]">
              Deleting it
            </h3>
            <p>
              Disconnect in Account &rarr; Instagram, or remove Vyra in
              Instagram&apos;s Settings &rarr; Apps and websites. Either way we
              delete your token, your post list and numbers, the comments and
              direct messages we kept, the downloaded Reels and their transcripts,
              the lists the assistant saved, and your automations and their
              records. What you and the assistant said in
              chat stays in your chat history like any other message, until you
              delete it or your account. For anything else, email{" "}
              <a href="mailto:support@usevyra.com" className="underline">
                support@usevyra.com
              </a>
              .
            </p>
          </section>

          {/* 8 */}
          <section>
            <h2 className="mb-3 text-lg font-semibold text-[var(--foreground)]">
              8. Connected TikTok Accounts
            </h2>
            <p className="mb-3">
              You can connect a TikTok account in Account &rarr; Add social media
              account, or from the card the assistant shows when you ask it to
              post to TikTok. You can connect more than one. Vyra only reads and
              acts on the accounts you connect, and only for you.
            </p>
            <h3 className="mt-4 mb-2 text-[15px] font-semibold text-[var(--foreground)]">
              What we access
            </h3>
            <ul className="list-disc space-y-1 pl-6">
              <li>Your profile: your TikTok account ID for Vyra, username, display name, profile picture, and which permissions you allowed. Your access tokens are stored encrypted. TikTok also sends your bio and whether your account is verified. We don&apos;t keep or use them.</li>
              <li>Your account&apos;s numbers: followers, following, likes and video count.</li>
              <li>Your public videos: the newest 100, with their caption, title, date, length, views, likes, comments, shares and link. TikTok doesn&apos;t give Vyra the video files, and we don&apos;t download them.</li>
              <li>Before each post, what TikTok lets your account post right now: who can watch, whether comments, Duet and Stitch are allowed, and the longest video allowed.</li>
              <li>The posts and drafts Vyra sends for you: whether each is a post or a draft, which video and project it came from, whether it went through (and TikTok&apos;s reason if it didn&apos;t), and its TikTok ID and link once TikTok gives them. For a post, also its caption, who can watch it, your comment, Duet and Stitch settings, and your content disclosure choices.</li>
            </ul>
            <h3 className="mt-4 mb-2 text-[15px] font-semibold text-[var(--foreground)]">
              How we get it
            </h3>
            <ul className="list-disc space-y-1 pl-6">
              <li>When you connect, TikTok sends your profile.</li>
              <li>After that, Vyra reads your numbers and public videos from TikTok only when you or the assistant ask about your TikTok.</li>
              <li>Before each post, Vyra asks TikTok what your account can post right now.</li>
            </ul>
            <h3 className="mt-4 mb-2 text-[15px] font-semibold text-[var(--foreground)]">
              How we use it
            </h3>
            <ul className="list-disc space-y-1 pl-6">
              <li>To post a finished video to your TikTok, only when you tap Post on Vyra&apos;s Post to TikTok screen, with the caption and settings you chose there. The assistant can suggest a caption, but it can&apos;t post.</li>
              <li>To send a finished video to your TikTok inbox as a draft, only when you tap Send to TikTok drafts or ask the assistant for a draft. A draft isn&apos;t posted: you add the caption and settings and post it inside TikTok.</li>
              <li>To show which TikTok account you&apos;re posting to, and whether each post or draft went through.</li>
              <li>So the assistant can tell you how your TikTok videos and account are doing and answer questions about them. When a TikTok looks like the same video as one of your Instagram posts (similar caption, date and length), the assistant can watch the Instagram copy, since TikTok gives no video file.</li>
              <li>While the assistant works on your request, the AI provider that runs it (section 5) processes this data on our behalf.</li>
            </ul>
            <p className="mt-3">
              <span className="font-medium text-[var(--foreground)]">
                TikTok data is never used for advertising, never sold, and never
                used to train AI models.
              </span>
            </p>
            <h3 className="mt-4 mb-2 text-[15px] font-semibold text-[var(--foreground)]">
              How long we keep it
            </h3>
            <ul className="list-disc space-y-1 pl-6">
              <li>Your profile, permissions and tokens: while the account is connected.</li>
              <li>Your public videos and their numbers: not stored. Vyra reads them from TikTok when it needs them and keeps them in memory for up to 10 minutes.</li>
              <li>Your account&apos;s numbers: one entry for each day the assistant reads them, kept while you&apos;re connected so it can see how they change.</li>
              <li>Tables the assistant saves while working with your TikTok data: until you delete them or disconnect your last TikTok account.</li>
              <li>The record of each post and draft Vyra sent for you: kept with your Vyra account, so you and the assistant can see what was sent. It stays after you disconnect, until you delete your Vyra account or ask us to delete it.</li>
            </ul>
            <h3 className="mt-4 mb-2 text-[15px] font-semibold text-[var(--foreground)]">
              Comments and insights (TikTok&apos;s business features)
            </h3>
            <p className="mb-3">
              These need TikTok&apos;s approval and aren&apos;t on yet. Once they
              are, TikTok asks you on a second screen when you connect. This part
              applies only if you allow them there.
            </p>
            <ul className="list-disc space-y-1 pl-6">
              <li>
                <span className="font-medium text-[var(--foreground)]">
                  What we access:
                </span>{" "}
                Comments on your public posts (their text, the commenter&apos;s
                username and display name, time, likes and replies, and whether
                they&apos;re hidden); insights on your public posts (reach, saves,
                watch time, how many watched to the end, how long viewers kept
                watching, where views came from, new followers, profile views and
                top countries); and your account&apos;s daily views, unique viewers,
                profile views, likes, comments, shares, followers gained and lost,
                and the age, gender, country and city breakdown of your followers.
                Also whether your account is a business account, and a second set
                of access tokens, stored encrypted. TikTok gives insights as
                totals; we don&apos;t receive who viewed or followed you.
              </li>
              <li>
                <span className="font-medium text-[var(--foreground)]">
                  How we get it:
                </span>{" "}
                TikTok sends Vyra new comments on your posts as they arrive. Vyra
                reads insights, and recent comments on your newest posts, when you
                or the assistant ask about them.
              </li>
              <li>
                <span className="font-medium text-[var(--foreground)]">
                  How we use it:
                </span>{" "}
                So the assistant can tell you how your posts and audience are
                doing and answer questions about your comments. To reply to, hide,
                unhide or delete comments, or comment on your posts, only after you
                say yes to that exact action. Vyra can delete only your own
                comments. To run reply rules you set up with the assistant (for
                example, a public reply to people who comment a word). A rule that
                replies runs only after you approve exactly what it sends, and
                waits for your approval again if that changes. Vyra doesn&apos;t
                send TikTok direct messages.
              </li>
              <li>
                <span className="font-medium text-[var(--foreground)]">
                  How long we keep it:
                </span>{" "}
                While you&apos;re connected, we keep the comments (updated as
                TikTok sends changes), one entry of your account&apos;s insights
                for each day, your reply rules, a record of each reply or action
                Vyra took (the comment, the text, and whether it went through),
                and what each rule did for each comment. Insights on your posts and your follower
                breakdown are not stored: Vyra reads them when it needs them and
                keeps them in memory for up to 10 minutes.
              </li>
            </ul>
            <h3 className="mt-4 mb-2 text-[15px] font-semibold text-[var(--foreground)]">
              Deleting it
            </h3>
            <p>
              Disconnect in Account &rarr; TikTok, or remove Vyra in TikTok&apos;s
              settings. Either way we delete your tokens, your profile details and
              your daily numbers, and, if you allowed the business features, the
              insights, reply rules and records of what Vyra did. When it&apos;s
              your last TikTok account, we also delete the tables the assistant
              saved. Comments on your posts are deleted once no Vyra account has
              that TikTok account connected. When you disconnect in Vyra, we also
              ask TikTok to end Vyra&apos;s access. If you turn off only the
              business features in TikTok, Vyra can no longer read them, and what
              it kept from them is deleted when you disconnect the account. The
              record of posts and drafts Vyra sent stays with your Vyra account
              until you delete your account or email us. Videos you posted, and
              replies Vyra posted for you, stay on TikTok until you delete them
              there. What you and the assistant said in chat stays in your chat
              history like any other message, until you delete it or your
              account. Deleting your Vyra account deletes all of the above (see
              Data Retention). For anything else, email{" "}
              <a href="mailto:support@usevyra.com" className="underline">
                support@usevyra.com
              </a>
              .
            </p>
          </section>

          {/* 9 */}
          <section>
            <h2 className="mb-3 text-lg font-semibold text-[var(--foreground)]">
              9. Connected YouTube and Google Drive Accounts
            </h2>
            <p className="mb-3">
              You can connect a YouTube channel or a Google Drive in Settings
              &rarr; Connections, or from the card the assistant shows when you
              ask it to use one. You sign in with Google and choose what to allow
              on Google&apos;s own screen. You can connect more than one. Vyra only
              reads and acts on the accounts you connect, and only for you.
            </p>
            <p className="mb-3">
              Vyra uses YouTube API Services. By connecting a YouTube channel you
              agree to the{" "}
              <a href="https://www.youtube.com/t/terms" className="text-[var(--brand-blue)] underline decoration-[var(--brand-blue)]/30 underline-offset-2 transition-colors hover:text-[var(--brand-blue-hover)]">YouTube Terms of Service</a>,
              and Google&apos;s use of your data is described in the{" "}
              <a href="https://policies.google.com/privacy" className="text-[var(--brand-blue)] underline decoration-[var(--brand-blue)]/30 underline-offset-2 transition-colors hover:text-[var(--brand-blue-hover)]">Google Privacy Policy</a>.
            </p>
            <h3 className="mt-4 mb-2 text-[15px] font-semibold text-[var(--foreground)]">
              What we access
            </h3>
            <ul className="list-disc space-y-1 pl-6">
              <li>YouTube, when you connect: your channel&apos;s ID, name, handle, picture and subscriber count.</li>
              <li>YouTube, when you or the assistant ask: your newest uploads (up to 100) with their title, description, date, length, privacy setting and views, likes and comments; your channel&apos;s subscriber, view and video counts; the newest comments on your videos (their text, the commenter&apos;s name, date, likes and replies); and public YouTube data such as the most popular videos and search results.</li>
              <li>Google Drive, when you connect: your Google account&apos;s email, name, picture and Drive ID.</li>
              <li>Google Drive, when you or the assistant ask: the names, types, sizes, dates and folders of your files and of files shared with you, Drive&apos;s search results, and the contents of the files you choose to use or open.</li>
              <li>Your Google sign-in for these accounts is held, encrypted, by Composio, the service Vyra uses to connect them (section 5). Vyra itself doesn&apos;t store your Google password or tokens.</li>
            </ul>
            <h3 className="mt-4 mb-2 text-[15px] font-semibold text-[var(--foreground)]">
              How we use it
            </h3>
            <ul className="list-disc space-y-1 pl-6">
              <li>To show which channel or Drive is connected, and so the assistant can answer questions about your channel, videos, comments and numbers, and find files in your Drive.</li>
              <li>To bring the Drive files you choose into your Vyra projects, and to save your finished videos and new folders to your Drive when you ask.</li>
              <li>To upload a finished video to your channel, only when you post it from Vyra with the title, description and privacy you chose.</li>
              <li>To comment, reply, moderate comments, change titles, descriptions, thumbnails and playlists, or rename, move, share or delete files, only when you ask the assistant to. In Settings &rarr; Connections you choose what the assistant may do on each account; by default it asks you before it posts, comments, shares or deletes anything.</li>
              <li>While the assistant works on your request, the AI provider that runs it (section 5) processes this data on our behalf.</li>
            </ul>
            <p className="mt-3">
              <span className="font-medium text-[var(--foreground)]">
                Vyra&apos;s use and transfer to any other app of information
                received from Google APIs will adhere to the{" "}
                <a href="https://developers.google.com/terms/api-services-user-data-policy" className="text-[var(--brand-blue)] underline decoration-[var(--brand-blue)]/30 underline-offset-2 transition-colors hover:text-[var(--brand-blue-hover)]">Google API Services User Data Policy</a>,
                including the Limited Use requirements. Data from your YouTube
                channel or Google Drive is never used for advertising, never sold,
                never used to train AI models, and never read by people at Vyra
                except with your permission, for security, or where the law
                requires it.
              </span>
            </p>
            <h3 className="mt-4 mb-2 text-[15px] font-semibold text-[var(--foreground)]">
              How long we keep it
            </h3>
            <ul className="list-disc space-y-1 pl-6">
              <li>Your channel&apos;s or Google account&apos;s ID, name and picture: while the account is connected.</li>
              <li>Your videos, comments and Drive listings: not stored. Vyra reads them from Google when it needs them and keeps them in memory for up to 10 minutes.</li>
              <li>Your channel&apos;s counts: one entry for each day the assistant reads them, kept while you&apos;re connected so it can see how they change.</li>
              <li>Which Drive folders the assistant has looked at, the files it saw there and the folders you pinned: kept while you&apos;re connected, so it can tell you what&apos;s new.</li>
              <li>Drive files you bring into Vyra become part of your projects and library, like any upload, until you delete them.</li>
              <li>Tables the assistant saves while working with your YouTube data: until you delete them or disconnect.</li>
            </ul>
            <h3 className="mt-4 mb-2 text-[15px] font-semibold text-[var(--foreground)]">
              Deleting it
            </h3>
            <p>
              Disconnect in Settings &rarr; Connections. We end Vyra&apos;s access
              and delete the account&apos;s details and what we kept from it as
              described above, except the files you brought into your projects.
              You can also remove Vyra at any time in your{" "}
              <a href="https://myaccount.google.com/connections" className="text-[var(--brand-blue)] underline decoration-[var(--brand-blue)]/30 underline-offset-2 transition-colors hover:text-[var(--brand-blue-hover)]">Google Account</a>{" "}
              (or at{" "}
              <a href="https://security.google.com/settings/security/permissions" className="text-[var(--brand-blue)] underline decoration-[var(--brand-blue)]/30 underline-offset-2 transition-colors hover:text-[var(--brand-blue-hover)]">security.google.com/settings/security/permissions</a>).
              Vyra then can&apos;t read or act on that account any more; disconnect
              it in Vyra too to delete what we kept, or email us. Videos you posted stay
              on YouTube, and files Vyra saved stay in your Drive, until you
              delete them there. What you and the assistant said in chat stays in
              your chat history like any other message, until you delete it or
              your account. For anything else, email{" "}
              <a href="mailto:support@usevyra.com" className="underline">
                support@usevyra.com
              </a>
              .
            </p>
          </section>

          {/* 10 */}
          <section>
            <h2 className="mb-3 text-lg font-semibold text-[var(--foreground)]">
              10. Advertising &amp; Attribution
            </h2>
            <p className="mb-3">
              We advertise Vyra, and on our iPhone app we use these partners to see
              which ads bring people to Vyra and to reach more people who may want
              it. Our website and web app do not use advertising pixels.
            </p>
            <ul className="list-disc space-y-1 pl-6">
              <li>
                <span className="font-medium text-[var(--foreground)]">
                  Meta:
                </span>{" "}
                ads on Facebook and Instagram, through its SDK in our app and
                purchase events we send through RevenueCat (
                <a href="https://www.facebook.com/privacy/policy/" className="text-[var(--brand-blue)] underline decoration-[var(--brand-blue)]/30 underline-offset-2 transition-colors hover:text-[var(--brand-blue-hover)]">Meta&apos;s privacy policy</a>)
              </li>
              <li>
                <span className="font-medium text-[var(--foreground)]">
                  AppsFlyer:
                </span>{" "}
                measures installs and in-app events across ad networks (
                <a href="https://www.appsflyer.com/legal/services-privacy-policy/" className="text-[var(--brand-blue)] underline decoration-[var(--brand-blue)]/30 underline-offset-2 transition-colors hover:text-[var(--brand-blue-hover)]">AppsFlyer&apos;s privacy policy</a>)
              </li>
              <li>
                <span className="font-medium text-[var(--foreground)]">
                  RevenueCat:
                </span>{" "}
                passes subscription events to these partners (
                <a href="https://www.revenuecat.com/privacy/" className="text-[var(--brand-blue)] underline decoration-[var(--brand-blue)]/30 underline-offset-2 transition-colors hover:text-[var(--brand-blue-hover)]">RevenueCat&apos;s privacy policy</a>)
              </li>
              <li>
                <span className="font-medium text-[var(--foreground)]">
                  Apple:
                </span>{" "}
                its ad measurement (SKAdNetwork, AdAttributionKit, and Apple Ads
                attribution), which reports results without using your IDFA
              </li>
            </ul>
            <p className="mb-3">
              These partners may receive the device and advertising data listed in
              section 3, your partner-specific anonymous ID, and an account
              identifier. They use it under their own policies as well as for us.
              They never receive your videos, images, audio, projects, or chat
              messages, and data from a connected Instagram or TikTok account is
              never used for advertising. We will update this list before adding another
              advertising partner.
            </p>
            <p className="mb-3">
              <span className="font-medium text-[var(--foreground)]">
                Your choice:
              </span>{" "}
              Vyra asks before it tracks you on iPhone. If you decline, or later turn
              it off in Settings &rarr; Privacy &amp; Security &rarr; Tracking, these
              partners do not receive your IDFA. They can still receive the other
              data above, which we use to measure results. To ask us about this
              sharing, contact us at the address below.
            </p>
          </section>

          {/* 11 */}
          <section>
            <h2 className="mb-3 text-lg font-semibold text-[var(--foreground)]">
              11. Data Sharing
            </h2>
            <p className="mb-3">
              We do not sell your content, and we do not sell your personal
              information for money. We share data only in these limited cases:
            </p>
            <ul className="list-disc space-y-1 pl-6">
              <li>
                With the service providers (sub-processors) listed above, solely
                to operate Vyra
              </li>
              <li>
                With the advertising and measurement partners in section 10, as
                described there
              </li>
              <li>
                With legal authorities when required by law, or to protect the
                rights, safety, and security of Vyra and its users
              </li>
              <li>
                In connection with a merger, acquisition, financing, or sale of
                assets - see below
              </li>
            </ul>
            <p className="mt-3">
              <span className="font-medium text-[var(--foreground)]">
                Business transfers:
              </span>{" "}
              If Vyra is involved in a merger, acquisition, financing, or sale of
              all or part of our business, your information may be transferred as
              part of that transaction. We will notify you of any such change, and
              any successor entity will be required to honor the commitments in
              this Privacy Policy, or to give you notice and a choice before your
              data is used under a materially different policy.
            </p>
          </section>

          {/* 12 */}
          <section>
            <h2 className="mb-3 text-lg font-semibold text-[var(--foreground)]">
              12. Data Security
            </h2>
            <p>
              We implement strong, layered security measures, including encryption
              of your content in transit (TLS) and at rest, securely hashed
              passwords, scoped authentication tokens, per-account data isolation,
              and access controls. No method of transmission or storage is 100%
              secure, but we work hard to protect your data and to limit who and
              what can access it.
            </p>
          </section>

          {/* 13 */}
          <section>
            <h2 className="mb-3 text-lg font-semibold text-[var(--foreground)]">
              13. International Data Transfers
            </h2>
            <p>
              Vyra is operated from the United States, and our infrastructure and
              service providers are primarily located in the United States. If you
              access Vyra from outside the U.S., your information will be
              transferred to and processed in the U.S. and other countries where
              our providers operate. Where required, we rely on appropriate
              safeguards (such as Standard Contractual Clauses) for these
              transfers.
            </p>
          </section>

          {/* 14 */}
          <section>
            <h2 className="mb-3 text-lg font-semibold text-[var(--foreground)]">
              14. Cookies &amp; Local Storage
            </h2>
            <p>
              We use cookies and browser storage to maintain your login session
              and cache preferences for faster loading. We do not use them for
              cross-site advertising.
            </p>
          </section>

          {/* 15 */}
          <section>
            <h2 className="mb-3 text-lg font-semibold text-[var(--foreground)]">
              15. Data Retention
            </h2>
            <p>
              We retain your content and account data while your account is
              active. You may delete individual files and projects at any time.
              When you delete your account, we remove your personal data and
              content from our active systems within 30 days, except where we are
              required to retain limited records to comply with legal, tax, or
              accounting obligations. Backups are purged on a rolling basis.{" "}
              <Link
                href="/delete-account"
                className="text-[var(--brand-blue)] underline decoration-[var(--brand-blue)]/30 underline-offset-2 transition-colors hover:text-[var(--brand-blue-hover)]"
              >
                How to delete your account
              </Link>
              .
            </p>
          </section>

          {/* 16 */}
          <section>
            <h2 className="mb-3 text-lg font-semibold text-[var(--foreground)]">
              16. Your Rights
            </h2>
            <p className="mb-2">
              Depending on where you live, you may have the right to:
            </p>
            <ul className="list-disc space-y-1 pl-6">
              <li>Access the personal data we hold about you</li>
              <li>Correct inaccurate information</li>
              <li>Delete your content and account</li>
              <li>Export your data</li>
              <li>
                Object to or restrict certain processing, and withdraw consent
              </li>
            </ul>
            <p className="mt-3">
              If you are in the EEA/UK, these rights are provided under the GDPR.
              If you are a California resident, you have rights under the CCPA/CPRA
              - including the right to know, delete, and opt out of the
              &quot;sale&quot; or &quot;sharing&quot; of personal information.
              We do not sell personal information for money, but the advertising
              activity in section 10 may count as &quot;sharing,&quot; or in some
              cases a &quot;sale,&quot; under California and similar state laws. To
              exercise any of these rights, including opting out of that activity,
              contact us at{" "}
              <a
                href="mailto:support@usevyra.com"
                className="text-[var(--brand-blue)] underline decoration-[var(--brand-blue)]/30 underline-offset-2 transition-colors hover:text-[var(--brand-blue-hover)]"
              >
                support@usevyra.com
              </a>
              .
            </p>
          </section>

          {/* 17 */}
          <section>
            <h2 className="mb-3 text-lg font-semibold text-[var(--foreground)]">
              17. Children&apos;s Privacy
            </h2>
            <p>
              Vyra is not intended for users under 13 (or the minimum age of
              digital consent in your country). We do not knowingly collect
              information from children. If you believe a child has provided us
              information, contact us and we will delete it.
            </p>
          </section>

          {/* 18 */}
          <section>
            <h2 className="mb-3 text-lg font-semibold text-[var(--foreground)]">
              18. Changes to This Policy
            </h2>
            <p>
              We may update this policy at any time, and will update the effective
              date accordingly. Under certain circumstances (for example, with
              certain material changes or where required by applicable privacy
              laws) we will provide notice to you of these changes and, where
              required by applicable law, we will obtain your consent. Notice may
              be by email to you, by posting a notice on our Services, or by other
              means consistent with applicable law.
            </p>
          </section>

          {/* 19 */}
          <section>
            <h2 className="mb-3 text-lg font-semibold text-[var(--foreground)]">
              19. Contact Us
            </h2>
            <p>Questions about this Privacy Policy? Contact us at:</p>
            <p className="mt-2">
              Email:{" "}
              <a
                href="mailto:support@usevyra.com"
                className="text-[var(--brand-blue)] underline decoration-[var(--brand-blue)]/30 underline-offset-2 transition-colors hover:text-[var(--brand-blue-hover)]"
              >
                support@usevyra.com
              </a>
            </p>
          </section>
        </div>

        {/* Back link */}
        <div className="mt-16 border-t border-[var(--surface-border)] pt-8">
          <Link
            href="/"
            className="text-[14px] text-[var(--foreground-subtle)] transition-colors hover:text-[var(--foreground-muted)]"
          >
            &larr; Back to home
          </Link>
        </div>
      </main>
    </>
  );
}
