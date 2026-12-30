import type { Metadata } from "next";
import { JiangnanUpdate } from "@/components/JiangnanUpdate";
import { JIANGNAN_UPDATE_DATE } from "@/lib/jiangnan-update";
import CdnImage from "@/components/CdnImage";
import { HomeHubBacklink } from "@/components/HomeHubBacklink";
import Link from "next/link";
import type { NewsType } from "@/lib/news";
import { newsItems } from "@/lib/news.de";
import { OfficialNewsCard } from "@/components/news/OfficialNewsCard";
import { buildHreflangAlternates } from "@/lib/hreflang";

const baseUrl = "https://wherewindsmeet.org";

const title = "Where Winds Meet News | Jiangnan und Blood and Silk";
const description =
  "Was die Entwickler am 29. Dezember über Blood and Silk verraten haben. Dazu der Start von Jiangnan auf den globalen Servern und frühere Ankündigungen.";

export const metadata: Metadata = {
  title,
  description,
  alternates: buildHreflangAlternates("/news", { canonicalLanguage: "de" }),
  openGraph: {
    title,
    description,
    url: `${baseUrl}/de/news`,
    locale: "de_DE",
  },
  twitter: { title, description },
};

export default function NewsPage() {
  const typeLabel: Record<NewsType, string> = {
    announcement: "Ankündigung",
    event: "Event",
    guide: "Guide",
    beta: "Beta",
  };

  const formatDateDe = (iso: string) => {
    const parts = iso.split("-");
    if (parts.length !== 3) return iso;
    const [year, month, day] = parts;
    if (!year || !month || !day) return iso;
    return `${day}.${month}.${year}`;
  };

  const sortedNews = newsItems;

  const lastUpdatedLabel = `Aktualisiert: ${formatDateDe(JIANGNAN_UPDATE_DATE)}`;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: metadata.title,
      description: metadata.description,
      url: `${baseUrl}/de/news`,
      dateModified: JIANGNAN_UPDATE_DATE,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Start", item: `${baseUrl}/de` },
        { "@type": "ListItem", position: 2, name: "News", item: `${baseUrl}/de/news` },
      ],
    },
  ];

  const roadmapBlock = {
    title: "Roadmap und frühere Änderungen",
    summary:
      "Für kommende Termine prüfe die offiziellen Ankündigungen. Die verlinkten Guides helfen bei Fragen zu Bossen und Quests.",
    links: [
      { href: "/guides/tier-list", label: "Tierliste und Balance (Englisch)" },
      { href: "/de/guides/bosses", label: "Bossliste & Änderungen" },
      { href: "/guides/unholy-prophecy", label: "An Unholy Prophecy (Quest-Fixes)" },
      { href: "/de/guides/woven-with-malice", label: "Woven with Malice (Zeitschranken)" },
    ],
  };

  const relatedGuides = [
    {
      title: "Vorschau auf kommende Ziehungen und Belohnungen",
      action:
        "Prüfe in der Ankündigung zur jeweiligen Ziehung die Laufzeit und welche Währung du brauchst.",
      href: "/de/guides/cosmetics",
      cta: "Kosmetik-Hub",
    },
    {
      title: "Arena-Ränge und Tierlisten-Prüfung",
      action:
        "Vergleiche Duelle auf derselben Rangstufe. Prüfe die Waffen deines Gegners und deine Latenz, bevor du deinen Build änderst.",
      href: "/guides/pvp-tier-list#arena-rank-checklist",
      cta: "Arena-Ergebnisse prüfen (Englisch)",
    },
    {
      title: "Kommende Abschwächungen und Balance-Beobachtung",
      action:
        "Prüfe vor dem Waffenwechsel, ob die Patch Notes eine Änderung an deiner Fertigkeit bestätigen.",
      href: "/de/guides/patch-notes#upcoming-nerfs",
      cta: "Balance-Beobachtung",
    },
    {
      title: "Namensvarianten von Mistveil / Mist-Shrouded Prison",
      action:
        "Folge der Truhenroute durch das Gefängnis und merke dir die Markierungen für den Rückweg.",
      href: "/de/guides/mist-shrouded-prison#mistveil-prison",
      cta: "Gefängnisroute",
    },
  ];

  return (
    <article className="space-y-12 bg-ink-wash min-h-screen pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HomeHubBacklink language="de" />

      <section className="relative overflow-hidden rounded-3xl border border-slate-800/60 bg-slate-950/40 p-4 sm:p-8 shadow-2xl backdrop-blur-md bg-texture-noise">
        <div className="pointer-events-none absolute inset-0">
          <CdnImage
            src="/background/6.webp"
            alt="Where Winds Meet News Hintergrund"
            fill
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/60 to-slate-950/20" />
        </div>

        <div className="absolute right-8 top-8 hidden text-vertical text-3xl font-bold text-slate-50/10 lg:block font-serif select-none">
          江湖风云
        </div>

        <div className="relative space-y-6 z-10 max-w-3xl">
          <h1 className="text-balance text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl font-serif">
            <span className="text-ink-gold">Where Winds Meet</span> – Neues aus Jiangnan
          </h1>
          <p className="text-base leading-relaxed text-slate-200">
            Im Entwicklerbrief vom 29. Dezember geht es um die erste Kampagne in Jiangnan. Die{" "}
            <Link href="/de/guides/patch-notes#version-2-5-2" className="text-emerald-300 underline underline-offset-4">
              Patch Notes zu Version 2.5.2
            </Link>{" "}
            fassen die Änderungen am Spiel zusammen.
          </p>
          <p className="text-xs font-semibold text-emerald-200">{lastUpdatedLabel}</p>
          <div id="next-update">
            <JiangnanUpdate locale="de" />
          </div>

          <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-50 shadow-inner shadow-emerald-900/40">
            <h2 className="font-semibold">Rückblick auf die Versionen 2.1 bis 2.4 · 2026</h2>
            <p className="mt-2 text-emerald-100/90">
              Mit Version 2.4 öffnete Hutuo am 13. November.
              Die frühere{' '}
              <a href="https://store.steampowered.com/news/app/3564740/view/1846651706675921" target="_blank" rel="noopener noreferrer" className="underline">Übersicht zu Version 2.3 vom 15. Oktober</a>
              {' '}bleibt als Historie (Qingzhou – Eastern Peak, Waist Drum, Silkbind – Wings, Inkbound Order).
            </p>
            <p className="mt-2 text-emerald-100/90">
              Im September erschienen die{' '}
              <a href="https://store.steampowered.com/news/app/3564740/view/1843481262704696" target="_blank" rel="noopener noreferrer" className="underline">Patch Notes zu Version 2.2 vom 16. September</a>
              {' '}(Gilden, Fehlerbehebungen und die damalige vorübergehende Schließung des Reflection Temple mit gesichertem Fortschritt) und die{' '}
              <a href="https://store.steampowered.com/news/app/3564740/view/1843481262704691" target="_blank" rel="noopener noreferrer" className="underline">Übersicht zu Version 2.2 [Perilous Eminence]</a>
              {' '}mit dem Hidden-Mountain-Hauptkapitel Bringer of Embers und dem Extraktionsmodus Transdust Ruins ab 23. September.
              Version 2.1 mit den{' '}
              <a href="https://www.wherewindsmeetgame.com/news/official/CloudedRevelationPatchNotes.html" target="_blank" rel="noopener noreferrer" className="underline">Patch Notes vom 5. September</a>
              {' '}und der{' '}
              <a href="https://www.wherewindsmeetgame.com/news/official/903update.html" target="_blank" rel="noopener noreferrer" className="underline">Übersicht zum 3. September</a>
              {' '}sowie ältere Versionen bleiben darunter als datierter Rückblick.
            </p>
            <p className="mt-2 text-emerald-100/90">
              Weitere Meldungen zu Version 2.3:{' '}
              <a href="https://www.wherewindsmeetgame.com/news/official/FriendsFromAfarPatchNotes.html" target="_blank" rel="noopener noreferrer" className="underline">Patch Notes vom 15. Oktober</a>
              {' '}(u. a. Transdust Ruins ganztägig, AFK-Erkennung, Lager ab Lv. 20),{' '}
              <a href="https://www.wherewindsmeetgame.com/news/official/1016patchnotes.html" target="_blank" rel="noopener noreferrer" className="underline">Patch Notes vom 16. Oktober</a>
              {' '}(25 Fehlerbehebungen) und die{' '}
              <a href="https://www.wherewindsmeetgame.com/news/official/1015appearance.html" target="_blank" rel="noopener noreferrer" className="underline">Übersicht der neuen Outfits</a>
              {' '}(u. a. Aureate Dominion bis 9. November, Path of Youth ab 18. Oktober).
            </p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              <Link href="/guides/tier-list" className="rounded-full border border-emerald-400/60 px-3 py-1 font-semibold text-emerald-50 hover:border-emerald-300/80">
                Tierliste (Englisch)
              </Link>
              <Link href="/de/guides/bosses" className="rounded-full border border-emerald-400/60 px-3 py-1 font-semibold text-emerald-50 hover:border-emerald-300/80">
                Boss-Änderungen
              </Link>
              <Link href="/de/guides/codes" className="rounded-full border border-emerald-400/60 px-3 py-1 font-semibold text-emerald-50 hover:border-emerald-300/80">
                WWM-Codes
              </Link>
            </div>
          </div>

          <div
            id="roadmap"
            className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 text-sm text-slate-100 shadow-inner shadow-slate-900/40"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="font-semibold">{roadmapBlock.title}</p>
              <a href="https://www.wherewindsmeetgame.com/news/" className="text-emerald-300 underline underline-offset-4">Offizielle Meldungen (Englisch)</a>
            </div>
            <p className="mt-2 text-slate-300">{roadmapBlock.summary}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              {roadmapBlock.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1 font-semibold text-slate-100 hover:border-emerald-300/60"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div
            id="organic-search-watch"
            className="rounded-2xl border border-blue-400/30 bg-blue-500/10 p-4 text-sm text-blue-50 shadow-inner shadow-blue-950/40"
          >
            <h2 className="font-semibold">Passende Guides zu den Updates</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {relatedGuides.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-xl border border-blue-300/30 bg-slate-950/70 p-3 transition hover:border-blue-200/70"
                >
                  <p className="mt-1 text-sm font-semibold text-slate-50">{item.title}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-300">{item.action}</p>
                  <p className="mt-2 text-xs font-semibold text-emerald-300">{item.cta}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <h2 className="text-xl font-semibold text-slate-50">Archiv der offiziellen englischen Meldungen</h2>
            {sortedNews.map((item) => (
              <OfficialNewsCard
                key={item.id}
                item={{ ...item, date: formatDateDe(item.date) }}
                typeLabel={typeLabel[item.type] ?? item.type}
                titleNote="Offizieller englischer Titel"
                officialCta="Offizielle Quelle"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-800/60 bg-slate-950/40 p-8 shadow-lg backdrop-blur-sm bg-texture-noise">
        <h2 className="text-balance text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl font-serif border-brush inline-block pb-2 mb-4">
          Quellen und Übersetzungen
        </h2>
        <div className="space-y-4 text-slate-300 font-sans leading-relaxed">
          <p>
            Wir sammeln offizielle Where Winds Meet Meldungen in einem ruhigen, lesbaren Stream. Die Karten nennen Datum, Typ und Quelle, erheben aber keinen Anspruch auf eine vollständige deutsche Übersetzung des englischen Artikels.
          </p>
          <p>
            Schwerpunkt sind Updates, die dein tägliches Spielgefühl ändern — etwa Steuerung, Performance, Events und Balance. Für die inhaltlichen Einzelheiten ist die verlinkte offizielle Quelle maßgeblich.
          </p>
          <p>
            Relevante Meldungen verknüpfen wir mit passenden Guides, etwa Boss-Änderungen → Boss-Guide oder Codes → Belohnungs-Guide, damit du direkt weiterklicken kannst.
          </p>
        </div>
      </section>
    </article>
  );
}
