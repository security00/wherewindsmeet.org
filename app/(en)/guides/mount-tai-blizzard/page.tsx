import type { Metadata } from "next";
import Link from "next/link";

import { HomeHubBacklink } from "@/components/HomeHubBacklink";
import { LiteYouTubeEmbed } from "@/components/LiteYouTubeEmbed";
import { OfficialMediaFigure } from "@/components/guides/OfficialMediaFigure";
import { buildHreflangAlternates } from "@/lib/hreflang";
import {
  blizzardDeductionClip,
  caseRoomClip,
  gongNoteZitherStill,
  mountTaiBlizzardInn,
  qingzhouAnnouncementTrailer,
  qingzhouMountTai,
} from "@/lib/officialQingzhouMedia";

const pageUrl = "https://wherewindsmeet.org/guides/mount-tai-blizzard";

export const metadata: Metadata = {
  title: "Mount Tai Blizzard Guide • Case Room, Clues & Reverse | Where Winds Meet",
  description:
    "Review the inn scene, compare clues on the Case Room board and reopen Mount Tai Blizzard with Reverse. Guest record answers are on a separate page.",
  alternates: buildHreflangAlternates("/guides/mount-tai-blizzard"),
  openGraph: {
    title: "Mount Tai Blizzard Guide • Case Room, Clues & Reverse | Where Winds Meet",
    description: "Spoiler-free steps for checking clues at the inn and revisiting a closed case with Reverse.",
    url: pageUrl,
    type: "article",
    images: [{ url: mountTaiBlizzardInn.src, alt: mountTaiBlizzardInn.alt }],
  },
};

const investigation = [
  ["A detail is missing", "Enter the Gong-Note Zither. Walk around the frozen scene and look from the other side. Check which people or objects were out of view from your first angle."],
  ["Two clues disagree", "Check your letters and keepsakes on the Case Room board. Pick one detail that conflicts with what you saw, then return to the scene to check it before changing your deduction."],
  ["You already concluded the case", "Use Reverse to revisit it. Start with the unresolved detail on your board and compare it with the scene again."],
] as const;

export default function MountTaiBlizzardPage() {
  return (
    <article className="space-y-10">
      <HomeHubBacklink language="en" />
      <section className="rounded-3xl border border-emerald-500/20 bg-slate-950/85 p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-300">Guides · Campaign · Qingzhou</p>
        <h1 className="mt-3 text-balance text-3xl font-bold text-slate-50 sm:text-4xl">
          Mount Tai Blizzard guide to the inn investigation
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">
          You can revisit a scene while the case is open. If you already concluded it, use <strong>Reverse</strong>.
          This guide keeps the guest identities and the ending hidden.
        </p>
        <p className="mt-3 max-w-3xl text-base leading-7 text-slate-300">
          The campaign opened on October 29, 2026 with Penglai in Version 2.3. The steps below build on the
          October 28 developer letter and its images.
        </p>
      </section>

      <p className="rounded-xl border border-emerald-500/30 p-4 text-slate-200">
        Filling out the guest sheet? <Link href="/guides/inn-character-record" className="text-emerald-300 underline">Find an Inn Character Record by number or description</Link> and reveal only the guest you need.
      </p>
      <OfficialMediaFigure item={mountTaiBlizzardInn} priority aspectClassName="aspect-[16/9]" />

      <section id="investigation" className="scroll-mt-24 space-y-4 rounded-3xl border border-slate-800 bg-slate-950/80 p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-slate-50">Where are you stuck?</h2>
        <ul className="grid gap-3 lg:grid-cols-3">
          {investigation.map(([problem, action]) => (
            <li key={problem} className="rounded-xl border-l-2 border-emerald-500 bg-slate-900 p-4">
              <h3 className="font-semibold text-emerald-200">{problem}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-200">{action}</p>
            </li>
          ))}
        </ul>
        <div className="grid gap-4 md:grid-cols-2">
          <OfficialMediaFigure item={gongNoteZitherStill} />
          <OfficialMediaFigure item={caseRoomClip} />
        </div>
      </section>

      <section className="space-y-4 rounded-3xl border border-slate-800 bg-slate-950/80 p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-slate-50">Why the guests are trapped at the inn</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-slate-300">
          <li>Heavy snow cuts off the roads, leaving the strangers trapped together.</li>
          <li>An old letter and a haunting zither melody reopen the cold case.</li>
          <li>The story casts doubt on accounts of a massacre on Mount Tai a century ago.</li>
        </ul>
        <OfficialMediaFigure item={qingzhouMountTai} />
        <p className="text-xs text-slate-400">
          Mount Tai / Eastern Peak still from Dev Letter Part 1. The Han tomb line under Mount Tai is not an official
          English Divinecraft dungeon name.
        </p>
      </section>

      <section className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-slate-50">How this ties to Qingzhou / Penglai</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-300">
          <li>Explore <Link href="/guides/qingzhou" className="text-emerald-300 underline underline-offset-4">Qingzhou’s Eastern Peak</Link>, available since October 15, 2026.</li>
          <li><Link href="/guides/penglai" className="text-emerald-300 underline underline-offset-4">Penglai</Link> opened on October 29 alongside this campaign. A shared release date alone does not establish an unlock requirement.</li>
          <li>Also released on October 29 were <Link href="/guides/cast-in-currents" className="text-emerald-300 underline underline-offset-4">Cast in Currents</Link> and <Link href="/guides/spirit-of-the-grove" className="text-emerald-300 underline underline-offset-4">Spirit of the Grove</Link>.</li>
        </ul>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <OfficialMediaFigure item={blizzardDeductionClip} />
          <div className="space-y-3">
            <LiteYouTubeEmbed
              videoId={qingzhouAnnouncementTrailer.videoId}
              title={qingzhouAnnouncementTrailer.title}
              poster="/background/bg4.webp"
              analytics={{ eventName: "guide_video_play", params: { guide: "mount-tai-blizzard", source: "official_youtube" } }}
            />
            <p className="text-xs text-slate-400">Official trailer introducing the region.</p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        {[
          ["Can I finish without finding every clue?", "Yes. The October 28 letter says you can conclude the case with answers missing and revisit it with Reverse."],
          ["Why did my PS5 dialogue get stuck?", "The October 29 patch notes list a fix for a PS5 dialogue issue in Mount Tai Blizzard. Check that your game is updated. A similar symptom today may have a different cause."],
        ].map(([q, a]) => (
          <div key={q} className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
            <h2 className="font-semibold text-slate-50">{q}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">{a}</p>
          </div>
        ))}
      </section>

      <p className="text-sm text-slate-400">
        See the <Link href="/guides/patch-notes" className="text-emerald-300 underline underline-offset-4">October 29 patch notes</Link> and the{" "}
        <Link href="/tools/interactive-map" className="text-emerald-300 underline underline-offset-4">interactive map</Link>.
      </p>

      <section className="rounded-3xl border border-slate-800 bg-slate-950/70 p-5 text-sm text-slate-400">
        <h2 className="font-semibold text-slate-200">Sources</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li><a className="text-emerald-300 underline underline-offset-4" href="https://www.wherewindsmeetgame.com/news/official/1028devletter.html" target="_blank" rel="noreferrer">October 28 Dev Letter</a></li>
          <li><a className="text-emerald-300 underline underline-offset-4" href="https://www.wherewindsmeetgame.com/news/official/1009devletter.html" target="_blank" rel="noreferrer">Dev Letter Part 1</a></li>
          <li><a className="text-emerald-300 underline underline-offset-4" href="https://www.wherewindsmeetgame.com/news/official/1029patchnotes.html" target="_blank" rel="noreferrer">October 29 patch notes</a></li>
        </ul>
        <p className="mt-4 text-xs">Unofficial fan hub. Not affiliated with NetEase / Everstone.</p>
      </section>
    </article>
  );
}
