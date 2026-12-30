import type { Metadata } from "next";
import CdnImage from "@/components/CdnImage";
import { HomeHubBacklink } from "@/components/HomeHubBacklink";
import LiteMp4Embed from "@/components/LiteMp4Embed";
import Link from "next/link";
import { HangzhouDirectoryRoutes } from "@/components/guides/HangzhouDirectoryRoutes";
import { bosses } from "@/lib/bosses.de";
import { buildLocalizedPath } from "@/i18n/routing.mjs";
import { buildHreflangAlternates } from "@/lib/hreflang";

const baseUrl = "https://wherewindsmeet.org";
const BOSS_PAGE_MODIFIED = "2026-12-30";

const bossHref = (id: string) => {
  const bossPath = `/guides/bosses/${id}`;
  return buildLocalizedPath(bossPath, "de") ?? bossPath;
};

const versionBossWatch = [
  {
    label: "Ghost Master",
    status: "Fehlerkorrektur · 29. Mai",
    detail:
      "Am 29. Mai wurde ein Fehler in Skyward Bond behoben. Manche Spieler erschienen beim Kampf gegen Ghost Master außerhalb des Vorbereitungsbereichs. Prüfe bei älteren Berichten das Datum.",
    source: "https://www.wherewindsmeetgame.com/news/official/529update.html",
  },
  {
    label: "Bosse in Hero's Realm",
    status: "Anpassung · 27. Mai",
    detail:
      "Sind die Markierungen über den Figuren zu klein? Seit dem 27. Mai kannst du ihre Größe in Hero's Realm und Sword Trial anpassen. Im englischen Menü findest du die Option unter Settings → Game → Combat Mark → Overhead Mark Customization.",
    source: "https://www.wherewindsmeetgame.com/news/official/527update.html",
  },
  {
    label: "Bosse in Sword Trial",
    status: "Anpassung · 27. Mai",
    detail:
      "Schwenkt die Kamera bei Sprüngen des Bosses mit? Prüfe den Modus für die Zielerfassung. Am 27. Mai wurde Fixed Pitch Angle für Bosskämpfe in Sword Trial und Hero's Realm als Standard festgelegt. Dadurch bleibt die Kameraneigung stabil.",
    source: "https://www.wherewindsmeetgame.com/news/official/527update.html",
  },
  {
    label: "Sandstorm Tavern",
    status: "Veröffentlichung · 15. Mai",
    detail:
      "Schließe die Einführungsquest ab, um die Taverne mit einer zufällig vergebenen Identität zu betreten. Laut Update blieb die Taverne nach dem Event vom 15. Mai bis 5. Juni dauerhaft zugänglich. Prüfe vor dem Einlösen deiner Wine Tokens die aktuellen Belohnungen.",
    source: "https://www.wherewindsmeetgame.com/news/official/515update.html",
  },
  {
    label: "Sunken City Lake / Lunar Eidolon",
    status: "Fehlerkorrektur · 15. Mai",
    detail:
      "Der Patch vom 15. Mai behob einen Fehler, durch den Spieler Lunar Eidolon in der letzten Phase von Sunken City Lake nicht besiegen konnten. Achte bei älteren Berichten über einen unbesiegbaren Boss auf das Datum.",
    source: "https://www.wherewindsmeetgame.com/news/official/515update.html",
  },
];

export const metadata: Metadata = {
  title: "Where Winds Meet Bossliste – Chen Zixi finden und Belohnungen",
  description:
    "Finde Chen Zixi im Chen Manor. Vergleiche Belohnungen für den ersten Sieg und Sword Forge, sieh dir Bossvideos an und prüfe frühere Dungeon-Änderungen.",
  alternates: buildHreflangAlternates("/guides/bosses", { canonicalLanguage: "de" }),
};

export default function BossesPage() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: metadata.title,
      description: metadata.description,
      url: `${baseUrl}/de/guides/bosses`,
      dateModified: BOSS_PAGE_MODIFIED,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Startseite", item: `${baseUrl}/de` },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${baseUrl}/de/guides` },
        { "@type": "ListItem", position: 3, name: "Bosse", item: `${baseUrl}/de/guides/bosses` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Where Winds Meet Bosse",
      itemListOrder: "Unordered",
      numberOfItems: bosses.length,
      itemListElement: bosses.map((boss, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: boss.name,
        url: `${baseUrl}${bossHref(boss.id)}`,
      })),
    },
  ];

  return (
    <article className="space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HomeHubBacklink language="de" />
      <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-lg shadow-slate-950/60 sm:p-8">
        <div className="pointer-events-none absolute inset-0">
          <CdnImage
            src="/background/bg4.webp"
            alt="Where Winds Meet Bosse Hintergrund"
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
            Where Winds Meet – Bossliste und Kampftipps
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
            Du suchst Chen Zixi? Hier findest du den Weg zum Chen Manor und die Belohnungen für den ersten Sieg. In der Galerie kannst du weitere Kämpfe auswählen. Das Archiv erklärt frühere Änderungen an Ghost Master und Dungeons.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
            Zur Vorbereitung findest du hier{" "}
            <Link href="/de/guides/weapons" className="text-emerald-300 underline underline-offset-4 hover:text-emerald-200">
              Waffen-Guides
            </Link>{" "}
            und{" "}
            <Link href="/de/guides/builds" className="text-emerald-300 underline underline-offset-4 hover:text-emerald-200">
              Builds
            </Link>
            .
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href="#chen-zixi" className="rounded-full border border-teal-400/60 px-4 py-2 text-xs font-semibold text-teal-100">Chen Zixi</a>
            <a href="#boss-gallery" className="rounded-full border border-teal-400/60 px-4 py-2 text-xs font-semibold text-teal-100">Bossgalerie</a>
            <Link
              href="/de/guides/bosses#faq"
              className="rounded-full border border-emerald-400/50 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-100 hover:border-emerald-300/70"
            >
              Boss-FAQ
            </Link>
            <Link
              href="/de/guides/patch-notes"
              className="rounded-full border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-100 hover:border-emerald-300/60"
            >
              Aktuelle Patch Notes
            </Link>
            <Link
              href="/guides/tier-list"
              className="rounded-full border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-100 hover:border-emerald-300/60"
            >
              Tierliste (EN)
            </Link>
          </div>
          <p className="mt-3 text-xs text-slate-400 sm:text-sm">
            Boss-Informationen können sich nach Live-Service-Patches schnell ändern. Offizielle Notes und In-Game-Reward-Previews haben Vorrang.
          </p>
        </div>
      </section>

      <HangzhouDirectoryRoutes locale="de" directory="bosses" />

      <section className="space-y-6 rounded-3xl border border-amber-400/30 bg-amber-500/10 p-6 shadow-lg shadow-amber-950/30">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-amber-200">Patch-Archiv · Mai 2026</p>
          <h2 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
            Was hat sich bei Ghost Master und den Dungeon-Bossen geändert?
          </h2>
          <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
            Diese im Rahmen von Version 2.1 dokumentierten Hinweise (Archivstand 2026-08-26) erklären Abweichungen in älteren Anleitungen. Details stehen jeweils in der offiziellen Quelle.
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
                  Offizielle Quelle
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
          Boss-Galerie und Kurzthemen.
        </h2>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {bosses.map((boss) => (
            <article
              key={boss.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/80 shadow-sm shadow-slate-950/60 transition hover:border-emerald-400/80 hover:shadow-emerald-500/30"
            >
              {boss.backgroundVideo ? <LiteMp4Embed src={boss.backgroundVideo} title={`${boss.name} Publisher-Showcase-Clip`} poster="/background/bg4.webp" analytics={{ eventName: "boss_gallery_video_play", params: { boss: boss.id, locale: "de" } }} /> : <div className="relative aspect-video bg-slate-900"><CdnImage src={boss.titleImage} alt={`${boss.name} offizielles Identitätsmotiv`} fill className="object-contain p-4" /></div>}
              <div className="flex flex-1 flex-col gap-2 p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-50">{boss.name}</h3>
                  <span className="rounded-full bg-slate-900/80 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-emerald-300">
                    {boss.encounterType}
                  </span>
                </div>
                <p className="text-xs text-slate-300">{boss.tagline}</p>
                <p className="text-[11px] text-slate-400">Thema: {boss.theme}</p>
                <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
                  <Link
                    href={bossHref(boss.id)}
                    className="rounded-full bg-slate-900/80 px-3 py-1 text-emerald-300 ring-1 ring-emerald-400/60 hover:bg-emerald-500/10"
                  >
                    Encounter ansehen
                  </Link>
                  <Link
                    href="/de/guides/builds"
                    className="rounded-full bg-slate-900/80 px-3 py-1 text-slate-200 ring-1 ring-slate-700/70 hover:ring-emerald-400/60"
                  >
                    Passende Builds
                  </Link>
                  {boss.backgroundVideo ? <a href={boss.backgroundVideo} target="_blank" rel="noopener noreferrer" className="rounded-full bg-slate-900/80 px-3 py-1 text-slate-200 ring-1 ring-slate-700/70 hover:ring-emerald-400/60">Publisher-CDN-Quelle öffnen</a> : <span className="rounded-full bg-slate-900/80 px-3 py-1 text-slate-400 ring-1 ring-slate-700/70">Kein lizenzierter Clip veröffentlicht</span>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        id="faq"
        className="space-y-4 rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-lg shadow-slate-900/50"
      >
        <h2 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
          Boss-FAQ kurz.
        </h2>
        <div className="space-y-3 text-sm leading-relaxed text-slate-200">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <p className="font-semibold text-slate-50">Mit welchen Bossen sollte ich anfangen?</p>
            <p className="mt-1 text-slate-300">
              Starte mit Story-Bossen in deiner aktuellen Region. Danach teste Hero&apos;s Realm, Sword Trial und Bloodbath-Varianten, sobald du eine stabile Waffen-Kombination hast.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <p className="font-semibold text-slate-50">Wie bekomme ich den Avatar von Chen Zixi?</p>
            <p className="mt-1 text-slate-300">
              Öffne Trial → Sword Forge und prüfe die Bedingungen für den Avatar. Die offizielle Übersicht führt ihn bei den Herausforderungen auf.
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}
