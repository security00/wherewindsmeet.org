import type { Metadata } from "next";
import CdnImage from "@/components/CdnImage";
import { HomeHubBacklink } from "@/components/HomeHubBacklink";
import LiteMp4Embed from "@/components/LiteMp4Embed";
import Link from "next/link";
import { HangzhouDirectoryRoutes } from "@/components/guides/HangzhouDirectoryRoutes";
import { OfficialMediaFigure } from "@/components/guides/OfficialMediaFigure";
import { bosses } from "@/lib/bosses";
import { bossOldRaftsman, bossShuttlecock, bossTidewatcher } from "@/lib/officialQingzhouMedia";
import { buildHreflangAlternates } from "@/lib/hreflang";

const BOSS_PAGE_MODIFIED = "2026-12-30";

const baseUrl = "https://wherewindsmeet.org";

const versionBossWatch = [
  {
    label: "Ghost Master",
    status: "May 29 fix",
    detail:
      "The May 29 fix was for players who appeared outside the preparation area during the Skyward Bond fight. If you read about a bad spawn, check whether the report predates that fix.",
    source: "https://www.wherewindsmeetgame.com/news/official/529update.html",
  },
  {
    label: "Hero's Realm bosses",
    status: "May 27 tuning",
    detail:
      "If the marks above characters are hard to see, try Settings → Game → Combat Mark → Overhead Mark Customization. The May 27 update added this size control to both Hero's Realm and Sword Trial.",
    source: "https://www.wherewindsmeetgame.com/news/official/527update.html",
  },
  {
    label: "Sword Trial bosses",
    status: "May 27 tuning",
    detail:
      "Does your camera tilt when a boss jumps? Check the lock-on mode. The May 27 update made Fixed Pitch Angle the default for boss fights here and in Hero's Realm to limit vertical camera movement.",
    source: "https://www.wherewindsmeetgame.com/news/official/527update.html",
  },
  {
    label: "Sandstorm Tavern",
    status: "May 15 release",
    detail:
      "Finish the introductory quest to enter with a randomly assigned identity. The May 15 update says the tavern stays open after the May 15–June 5 event. Check the current reward preview before spending Wine Tokens.",
    source: "https://www.wherewindsmeetgame.com/news/official/515update.html",
  },
  {
    label: "Sunken City Lake / Lunar Eidolon",
    status: "May 15 fix",
    detail:
      "The May 15 patch fixed a bug that prevented players from defeating Lunar Eidolon in the final phase of Sunken City Lake. Check the date on older reports of an unbeatable boss.",
    source: "https://www.wherewindsmeetgame.com/news/official/515update.html",
  },
];

const bossFaqs = [
  {
    q: "Where can I find a Where Winds Meet boss list?",
    a: "Use the boss gallery on this page as a curated starting list, then open individual encounter pages for fight-specific prep. It is not presented as an exhaustive Hidden Mountain roster; use official notes and the in-game journal for encounters not yet documented here.",
  },
  {
    q: "Which bosses should new players prepare for first?",
    a: "Start with story bosses in your current region, then move into dungeon and Bloodbath variants once your weapon pair, inner arts, and recovery tools feel stable.",
  },
  {
    q: "What builds help against bosses in Where Winds Meet?",
    a: "Spear, Mo Blade, Fan, and Umbrella setups are strong comfort picks for learning bosses because they give reach, mitigation, healing, or counterplay. Use the builds and weapons pages to choose a setup before pushing harder encounters.",
  },
];

export const metadata: Metadata = {
  title: "Where Winds Meet Boss List – Chen Zixi Location & Rewards",
  description:
    "Find Chen Zixi at Chen Manor, check first-clear rewards and Sword Forge challenges, then browse boss videos, regional encounters and dungeon fixes.",
  alternates: buildHreflangAlternates("/guides/bosses"),
};

export default function BossesPage() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: metadata.title,
      description: metadata.description,
      url: `${baseUrl}/guides/bosses`,
      dateModified: BOSS_PAGE_MODIFIED,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${baseUrl}/guides` },
        { "@type": "ListItem", position: 3, name: "Bosses", item: `${baseUrl}/guides/bosses` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Where Winds Meet bosses",
      itemListOrder: "Unordered",
      numberOfItems: bosses.length,
      itemListElement: bosses.map((boss, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: boss.name,
        url: `${baseUrl}/guides/bosses/${boss.id}`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: bossFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    },
  ];

  return (
    <article className="space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HomeHubBacklink language="en" />
      <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-lg shadow-slate-950/60 sm:p-8">
        <div className="pointer-events-none absolute inset-0">
          <CdnImage
            src="/background/bg4.webp"
            alt="Where Winds Meet bosses background art"
            fill
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/30" />
        </div>

        <div className="relative">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-emerald-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Jiangnan · Chen Zixi · Version 2.5.2
          </div>
          <h1 className="text-balance text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
            Where Winds Meet boss list and encounter guides
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
            Looking for Chen Zixi? Start with the Chen Manor route and first-clear rewards. For a different fight, jump to the boss gallery or check the patch history for Ghost Master and dungeon fixes.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
            For fight preparation, use the{" "}
            <Link
              href="/guides/weapons"
              className="text-emerald-300 underline underline-offset-4 hover:text-emerald-200"
            >
              weapons overview
            </Link>{" "}
            and{" "}
            <Link
              href="/guides/builds"
              className="text-emerald-300 underline underline-offset-4 hover:text-emerald-200"
            >
              build guides
            </Link>{" "}
            to choose a weapon pair before your next attempt.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href="#chen-zixi" className="rounded-full border border-teal-400/60 px-4 py-2 text-xs font-semibold text-teal-100">Chen Zixi</a>
            <a href="#boss-gallery" className="rounded-full border border-teal-400/60 px-4 py-2 text-xs font-semibold text-teal-100">Boss gallery</a>
            <Link
              href="/guides/bosses#faq"
              className="rounded-full border border-emerald-400/50 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-100 hover:border-emerald-300/70"
            >
              Boss quick answers (FAQ)
            </Link>
            <Link
              href="/guides/patch-notes"
              className="rounded-full border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-100 hover:border-emerald-300/60"
            >
              Latest patch notes
            </Link>
            <Link
              href="/guides/tier-list"
              className="rounded-full border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-100 hover:border-emerald-300/60"
            >
              China tier list perspective
            </Link>
          </div>
          <p className="mt-3 text-xs text-slate-400 sm:text-sm">
            Boss information changes quickly after live-service patches. Official notes and in-game reward previews come first; this page helps you decide which encounter guide or build page to check next.
          </p>
        </div>
      </section>

      <HangzhouDirectoryRoutes locale="en" directory="bosses" />

      <section className="space-y-4 rounded-3xl border border-teal-400/30 bg-teal-500/10 p-6 shadow-lg shadow-teal-950/30">
        <p className="text-xs font-semibold uppercase tracking-wide text-teal-100">Qingzhou · Last checked 2026-10-29</p>
        <h2 className="text-xl font-semibold text-slate-50">Recognizing Qingzhou’s three world bosses</h2>
        <p className="text-sm leading-6 text-slate-200">
          To reach Qingzhou, get to level 32, finish Heaven Has No Pier and start{" "}
          <Link href="/guides/qingzhou" className="text-emerald-300 underline underline-offset-4">Away to Qingzhou</Link>.
          Use the official previews below to identify each encounter. The move timings are unverified.
        </p>
        <div className="grid gap-4 md:grid-cols-3">
          <OfficialMediaFigure item={bossOldRaftsman} />
          <OfficialMediaFigure item={bossTidewatcher} />
          <OfficialMediaFigure item={bossShuttlecock} />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-xs uppercase tracking-wide text-teal-100/80">
              <tr>
                <th className="px-3 py-2">Boss (official EN)</th>
                <th className="px-3 py-2">What to look for</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-teal-500/20 text-slate-200">
              <tr>
                <td className="px-3 py-3 font-semibold">Old Raftsman</td>
                <td className="px-3 py-3 leading-6">The raft duel on the rapids features a side view and a switch to a drunken staff style.</td>
              </tr>
              <tr>
                <td className="px-3 py-3 font-semibold">Tidewatcher</td>
                <td className="px-3 py-3 leading-6">Watch for the figure on stilts with a tasselled spear and waves that call for Lightness.</td>
              </tr>
              <tr>
                <td className="px-3 py-3 font-semibold">Shuttlecock Champion</td>
                <td className="px-3 py-3 leading-6">Look for close-range kicks and a feathered shuttlecock.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-400">
          Updated 2026-11-06 · Version 2.3 Friends From Afar · <a className="text-emerald-300 underline underline-offset-4" href="https://www.wherewindsmeetgame.com/news/official/1014devletter.html" target="_blank" rel="noreferrer">Dev Letter Part 2</a>. See also the <Link href="/guides/penglai" className="text-emerald-300 underline underline-offset-4">October 29 Penglai guide</Link>.
        </p>
      </section>

      <section id="hutuo-announced" className="rounded-3xl border border-amber-400/30 bg-slate-950/80 p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-200">Version 2.4 · not a full boss list</p>
        <h2 className="mt-2 text-xl font-semibold text-slate-50">Hutuo World Bosses listed by the Version 2.4 overview</h2>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          The Version 2.4 overview lists Wayfarer Bingshen and Yelu Abuli with the requirement “Unlock the Hutuo region in Hidden Mountain.” It does not give either one its own start clock. See{" "}
          <Link href="/guides/hutuo" className="text-emerald-300 underline underline-offset-4">Hutuo unlock steps</Link>.
          Level gates, player counts, refresh times, and full drop tables are not published here.
        </p>
      </section>

      <section className="grid gap-4 rounded-3xl border border-emerald-500/30 bg-emerald-500/10 p-6 shadow-lg shadow-emerald-950/30 md:grid-cols-3">
        {bossFaqs.map((faq) => (
          <div key={faq.q} className="rounded-2xl border border-emerald-400/30 bg-slate-950/70 p-4">
            <h2 className="text-sm font-semibold text-emerald-100">{faq.q}</h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">{faq.a}</p>
          </div>
        ))}
      </section>

      <section className="space-y-6 rounded-3xl border border-amber-400/30 bg-amber-500/10 p-6 shadow-lg shadow-amber-950/30">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-amber-200">Patch history · May 2026</p>
          <h2 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
            What changed for Ghost Master and dungeon bosses?
          </h2>
          <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
            These fixes can explain why an older walkthrough looks different. The earlier review covered Version 2.1.3 / September 2026. See each original note for the date and scope of the change.
          </p>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {versionBossWatch.map((item) => (
            <article key={item.label} className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-amber-400/15 px-2.5 py-1 text-[11px] font-semibold text-amber-100">
                  {item.status}
                </span>
                <a
                  href={item.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-semibold text-emerald-300 underline underline-offset-4 hover:text-emerald-200"
                >
                  Official source
                </a>
              </div>
              <h3 className="mt-3 text-base font-semibold text-slate-50">{item.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="boss-gallery" className="scroll-mt-24 space-y-6 rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-lg shadow-slate-950/60">
        <h2 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
          Boss gallery and quick themes.
        </h2>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {bosses.map((boss) => (
            <article
              key={boss.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/80 shadow-sm shadow-slate-950/60 transition hover:border-emerald-400/80 hover:shadow-emerald-500/30"
            >
              {boss.backgroundVideo ? <LiteMp4Embed src={boss.backgroundVideo} title={`${boss.name} publisher-hosted showcase clip`} poster="/background/bg4.webp" analytics={{ eventName: "boss_gallery_video_play", params: { boss: boss.id, locale: "en" } }} /> : <div className="relative aspect-video bg-slate-900"><CdnImage src={boss.titleImage} alt={`${boss.name} official identity art`} fill className="object-contain p-4" /></div>}
              <div className="flex flex-1 flex-col gap-2 p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-50">
                    {boss.name}
                  </h3>
                  <span className="rounded-full bg-slate-900/80 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-emerald-300">
                    {boss.encounterType}
                  </span>
                </div>
                <p className="text-xs text-slate-300">{boss.tagline}</p>
                <p className="text-[11px] text-slate-400">
                  Theme: {boss.theme}
                </p>
                <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
                  <Link
                    href={`/guides/bosses/${boss.id}`}
                    className="rounded-full bg-slate-900/80 px-3 py-1 text-emerald-300 ring-1 ring-emerald-400/60 hover:bg-emerald-500/10"
                  >
                    View encounter overview
                  </Link>
                  <Link
                    href="/guides/builds"
                    className="rounded-full bg-slate-900/80 px-3 py-1 text-slate-200 ring-1 ring-slate-700/70 hover:ring-emerald-400/60"
                  >
                    Browse builds
                  </Link>
                  {boss.backgroundVideo ? <a href={boss.backgroundVideo} target="_blank" rel="noopener noreferrer" className="rounded-full bg-slate-900/80 px-3 py-1 text-slate-200 ring-1 ring-slate-700/70 hover:ring-emerald-400/60">Open publisher CDN source</a> : <span className="rounded-full bg-slate-900/80 px-3 py-1 text-slate-400 ring-1 ring-slate-700/70">No licensed clip published</span>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-5 rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-lg shadow-slate-950/60">
        <h2 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
          General boss survival tips from high-difficulty runs.
        </h2>
        <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
          Community guides written in Traditional Chinese for the highest
          difficulty settings repeatedly highlight the same handful of tools
          that make brutal encounters more forgiving. Even if you never look up
          specific “cheese” routes, understanding these patterns can turn
          frustrating bosses into fair challenges.
        </p>
        <ul className="space-y-2 text-sm leading-relaxed text-slate-200 sm:text-base">
          <li className="flex gap-3">
            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>
              <span className="font-semibold">Do not solo out of pride:</span>{" "}
              story and Bloodbath bosses in Where Winds Meet are tuned assuming
              you may bring help. Summoned companions that act as tanks, healers
              or posture breakers can dramatically lower execution requirements,
              especially on three-phase “memory test” fights.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>
              <span className="font-semibold">Lean on powerful qi arts:</span>{" "}
              several offensive and defensive qi arts offer longer i-frames than
              a standard guard or dodge, or can instantly interrupt key skills.
              Consider assigning at least one panic button art (for unavoidable
              bursts) and one proactive tool that lets you safely punish long
              animations.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>
              <span className="font-semibold">
                Use weapon pairings that cover your weaknesses:
              </span>{" "}
              a secondary fan can provide healing and stabilizing support, while
              heavy weapons like Mo Blade offer shields and super armor on
              charged swings. If you dislike parry timing, combine a sturdier
              weapon with supportive tools instead of forcing a pure glass
              cannon.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>
              <span className="font-semibold">
                Respect level scaling and invest sideways:
              </span>{" "}
              bosses scale with your level, so blindly leveling can make fights
              feel worse. If you are stuck, pause leveling and funnel resources
              into gear, martial arts, and inner arts upgrades instead; a
              slightly lower level with stronger tools often feels easier than a
              higher level with weak equipment.
            </span>
          </li>
        </ul>
        <p className="text-xs text-slate-400 sm:text-sm">
          For players who want to go deeper, combine these principles with the{" "}
          <Link
            href="/guides/builds"
            className="text-emerald-300 underline underline-offset-4 hover:text-emerald-200"
          >
            builds section
          </Link>{" "}
          and weapon-specific pages like{" "}
          <Link
            href="/guides/weapons/mo-blade"
            className="text-emerald-300 underline underline-offset-4 hover:text-emerald-200"
          >
            Mo Blade
          </Link>{" "}
          to design setups tuned for your reflexes and preferred difficulty
          rather than a single “correct” meta.
        </p>
      </section>

      <section
        id="faq"
        className="space-y-4 rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-lg shadow-slate-900/50"
      >
        <div className="flex items-center gap-2">
          <span className="text-lg text-emerald-300">❓</span>
          <h2 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
            Boss quick answers
          </h2>
        </div>
        <div className="space-y-3 text-sm leading-relaxed text-slate-200">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <p className="font-semibold text-slate-50">Which Where Winds Meet bosses should I start with?</p>
            <p className="mt-1 text-slate-300">
              Begin with story bosses tied to your current region, then try Bloodbath variants once you have a comfort weapon pair. Use builds with
              posture breaks (Mo Blade, Spear, Dual Blades) to shorten early fights.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <p className="font-semibold text-slate-50">Do bosses have notable weaknesses or rewards?</p>
            <p className="mt-1 text-slate-300">
              Exact weaknesses and rewards vary by boss and can shift with updates. This page stays spoiler-light, so for reliable rewards info,
              check the in-game reward preview (if available) and official patch notes. Use the encounter overviews here for story tone, pacing,
              and prep links to weapons/builds.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <p className="font-semibold text-slate-50">What is the difference between story, Bloodbath, and world bosses?</p>
            <p className="mt-1 text-slate-300">
              Story bosses gate quests and scale with level; Bloodbath bosses add extra mechanics and tighter timings; world bosses are large open-field
              fights with shared rewards. Prep differently: more survivability for Bloodbath, more mobility for open-world bosses.
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}
