import { WeaponPathUpdates } from "@/components/guides/WeaponPathUpdates";
import type { Metadata } from "next";
import CdnImage from "@/components/CdnImage";
import LiteMp4Embed from "@/components/LiteMp4Embed";
import { HomeHubBacklink } from "@/components/HomeHubBacklink";
import Link from "next/link";
import { weapons } from "@/lib/weapons";
import { buildHreflangAlternates } from "@/lib/hreflang";

const baseUrl = "https://wherewindsmeet.org";
const weaponFaqs = [
  {
    q: "Is the gallery a complete weapon list?",
    a: "The gallery covers seven classic weapons and Gauntlets. For the Waist Drum, follow the Silkbind – Wings guide. Dual Spears are a path with two distinct spear styles.",
  },
  {
    q: "What is the best weapon for new players?",
    a: "There is no evidence-backed universal first place. New players should choose a role and control rhythm they can repeat comfortably, then use the linked guide and a consistent practice encounter before spending upgrade materials.",
  },
  {
    q: "Where is the Where Winds Meet weapon tier list?",
    a: "Use the dedicated weapon evidence review linked from this page. It covers roster, PvE, and PvP separately and withholds unsupported letter grades.",
  },
];

export const metadata: Metadata = {
  title: "Where Winds Meet Weapons: Roles, Roster & Guides",
  description:
    "Choose a weapon by role, find both Dual Spears in Kaifeng and see the two Panlong Staff forms planned for January 14, 2027.",
  alternates: buildHreflangAlternates("/guides/weapons"),
  openGraph: {
    title: "Where Winds Meet Weapons: Roles, Roster & Guides",
    description:
      "Choose a weapon by role, find both Dual Spears in Kaifeng and see the two Panlong Staff forms planned for January 14, 2027.",
    url: `${baseUrl}/guides/weapons`,
  },
  twitter: {
    title: "Where Winds Meet Weapons: Roles, Roster & Guides",
    description:
      "Choose a weapon by role, find both Dual Spears in Kaifeng and see the two Panlong Staff forms planned for January 14, 2027.",
  },
};

const swordShowcase = weapons.find((weapon) => weapon.id === "sword");

export default function WeaponsPage() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: metadata.title,
      description: metadata.description,
      url: `${baseUrl}/guides/weapons`,
      dateModified: "2026-12-30",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: baseUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Guides",
          item: `${baseUrl}/guides`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Weapons",
          item: `${baseUrl}/guides/weapons`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: weaponFaqs.map((faq) => ({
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
            src="/background/bg3.webp"
            alt="Where Winds Meet weapons background art"
            fill
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/30" />
        </div>

        <div className="relative">
          <h1 className="text-balance text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
            Where Winds Meet Weapons
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
            Choose by role in the gallery below. For Dual Spears, follow the two Kaifeng unlocks. If you are waiting for Panlong Staff, check its planned date and how the two forms differ.
          </p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm">
            <Link href="/guides/martial-arts-weapons" className="text-emerald-300 underline underline-offset-4">Martial arts and unlocks</Link>
            <Link href="/guides/builds" className="text-emerald-300 underline underline-offset-4">Builds and combos</Link>
            <Link href="/guides/weapons/tier-list" className="text-emerald-300 underline underline-offset-4">Weapon tier review (v2.1)</Link>
          </div>
        </div>
      </section>

      <WeaponPathUpdates language="en" />

      <section className="space-y-6 rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-lg shadow-slate-950/60">
        <h2 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
          Weapon gallery and roles
        </h2>
        <p className="text-sm leading-relaxed text-slate-300">
          The gallery uses official weapon art. Play the Sword clip to see its movement before choosing a weapon. The clip was added on 2026-12-17.
        </p>
        {swordShowcase ? (
          <div className="max-w-3xl space-y-2">
            <LiteMp4Embed
              src={swordShowcase.officialVideo}
              title="Sword official showcase clip"
              poster={swordShowcase.officialArt}
            />
            <p className="text-xs leading-5 text-slate-400">
              Official Sword showcase clip on the publisher file host (yysls-build-na.fp.ps.easebar.com), the same URL the Sword detail page labels as the official showcase.{" "}
              <a
                href={swordShowcase.officialVideo}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-emerald-300 underline underline-offset-4 hover:text-emerald-200"
              >
                Open the Sword showcase file ↗
              </a>
            </p>
          </div>
        ) : null}
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {weapons.map((weapon) => (
            <article
              key={weapon.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/80 shadow-sm shadow-slate-950/60 transition hover:border-emerald-400/80 hover:shadow-emerald-500/30"
            >
              <div className="relative aspect-[16/9] w-full bg-slate-900/80">
                <CdnImage
                  src={weapon.officialArt}
                  alt={weapon.name}
                  fill
                  className="object-contain object-center"
                  sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2 p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-50">
                    {weapon.name}
                  </h3>
                  <div className="flex gap-2">
                    <span className="rounded border border-cyan-400/30 bg-cyan-500/10 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-cyan-100">
                      Guide published
                    </span>
                    <span className="rounded-full bg-slate-900/80 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-emerald-300">
                      {weapon.role}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-slate-300">{weapon.description}</p>
                <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
                  <Link
                    href={`/guides/weapons/${weapon.id}`}
                    className="rounded-full bg-slate-900/80 px-3 py-1 text-emerald-300 ring-1 ring-emerald-400/60 hover:bg-emerald-500/10"
                  >
                    View weapon details
                  </Link>
                  <Link
                    href="/guides/weapons/tier-list"
                    className="rounded-full bg-slate-900/80 px-3 py-1 text-slate-200 ring-1 ring-slate-700/70 hover:ring-emerald-400/60"
                  >
                    Check evidence status
                  </Link>
                </div>
              </div>
            </article>
          ))}
          <article className="flex flex-col overflow-hidden rounded-3xl border border-emerald-400/40 bg-emerald-500/10 shadow-sm shadow-emerald-950/40">
            <div className="flex aspect-[16/9] items-center justify-center bg-gradient-to-br from-emerald-950/60 to-slate-950 text-6xl font-black text-emerald-100" aria-label="Gauntlets official confirmation; dedicated artwork not stored">
              G
            </div>
            <div className="flex flex-1 flex-col gap-3 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-50">Gauntlets</h3>
                <span className="rounded border border-emerald-400/30 bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-emerald-100">
                  Officially confirmed
                </span>
              </div>
              <p className="text-xs leading-5 text-slate-300">
                Version 2.0 introduced Gauntlets for fast close-range combos and explosive burst, alongside the
                Bamboocut Kite Martial Art and a Rope Dart pairing.{" "}
                <Link href="/guides/gauntlets" className="text-emerald-300 underline">How to buy Gauntlets at Mohist Hill</Link>
              </p>
              <a
                href="https://www.wherewindsmeetgame.com/news/official/719devletter.html"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto w-fit rounded-full bg-slate-950/70 px-3 py-1 text-[11px] font-semibold text-emerald-200 ring-1 ring-emerald-400/50 hover:ring-emerald-300"
              >
                Read the official Gauntlets source →
              </a>
            </div>
          </article>
        </div>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-50">Weapon questions</h2>
        {weaponFaqs.map(({ q, a }) => (
          <details key={q} className="rounded-2xl border border-slate-700 bg-slate-950/80 p-4">
            <summary className="cursor-pointer text-emerald-200">{q}</summary>
            <p className="mt-2 text-sm leading-6 text-slate-200">{a}</p>
          </details>
        ))}
      </section>
    </article>
  );
}
