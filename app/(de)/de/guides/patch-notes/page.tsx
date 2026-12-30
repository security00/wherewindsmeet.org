import type { Metadata } from "next";
import { JiangnanUpdate } from "@/components/JiangnanUpdate";
import { JIANGNAN_UPDATE_DATE } from "@/lib/jiangnan-update";
import CdnImage from "@/components/CdnImage";
import { HomeHubBacklink } from "@/components/HomeHubBacklink";
import Link from "next/link";
import { buildHreflangAlternates } from "@/lib/hreflang";

const baseUrl = "https://wherewindsmeet.org";

const archivedUpdateCards = [
  {
    title: "October 16 Version 2.3 patch notes",
    date: "2026-10-16",
    source: "https://www.wherewindsmeetgame.com/news/official/1016patchnotes.html",
    summary:
      "25 offizielle Fehlerbehebungen, u. a. Echo-Bead-Anzeige auf PlayStation, Season-4-Forge-Ahead-Titel, Graceful-Melody-Bewertung, Seltenheit von Aureate Dominion, Fragen der Inkbound-Order-Aufnahmeprüfung, Homestead-Kochwarteschlangen und Controller-L3.",
    playerAction:
      "Infernal Twinblades: Die zweite Stufe von Greed Bane – Soul wirkt deutlich schneller und löst in Online-Dungeons einen Perfect Dodge aus.",
  },
  {
    title: "October 15 Version 2.3 patch notes",
    date: "2026-10-15",
    source: "https://www.wherewindsmeetgame.com/news/official/FriendsFromAfarPatchNotes.html",
    summary:
      "Komfortänderungen zu 2.3: Transdust Ruins Solo und Trio ganztägig, AFK-Erkennung, Ready Check und Tank-Rollenanfragen in Hero's Realm und Sword Trial, Mehrspieler-Holzpuppe, Avatar- und Färbe-Upgrades, Guild-War-Anpassungen, Lager und Reittier-Satteltasche.",
    playerAction:
      "Das Lager wird ab Lv. 20 freigeschaltet (bis zu 3 Tabs mit je 30 Plätzen).",
  },
  {
    title: "October 15 & 18 Version 2.3 new appearances",
    date: "2026-10-15",
    source: "https://www.wherewindsmeetgame.com/news/official/1015appearance.html",
    summary:
      "Aureate Dominion (Fading-Glory-Ziehung, bis 9. November), Frisur Blazing Sands (bis 13. Januar 2027), Veil of Lotus (bis 28. Dezember), Battle-Pass-Outfit Scarlet Whispers (bis 14. November), Reittier Eastwind Soarer (nur Qingzhou, bis 13. Dezember) und Set Path of Youth ab 18. Oktober.",
    playerAction:
      "Achte vor dem Ausgeben auf die Enddaten.",
  },
  {
    title: "October 15 Version 2.3 [Friends from Afar] update overview",
    date: "2026-10-15",
    source: "https://store.steampowered.com/news/app/3564740/view/1846651706675921",
    summary:
      "Live-Update am 15. Oktober von 5:00 bis 12:00 Uhr (UTC+8): neue Region Qingzhou – Eastern Peak, Waffe Waist Drum und Pfad Silkbind – Wings, Sekte Inkbound Order, drei Weltbosse, Gift of Gab: War of Words, Tier-100-Ausrüstung und Saison S5: Ever Aflame.",
    playerAction:
      "Erreiche Lv. 32 und schließe das Qinghe-Hauptkapitel Heaven Has No Pier ab, um Away to Qingzhou zu starten.",
  },
  {
    title: "September 16 Version 2.2 patch notes",
    date: "2026-09-16",
    source: "https://store.steampowered.com/news/app/3564740/view/1843481262704696",
    summary:
      "Rollende Wartung am 16. September von 5:00 bis 10:00 Uhr (UTC+8): bearbeitbare Gildenliste mit angehefteten Mitgliedern, saisonale Guild-War-Statistiken, Boss-Talent-Tracking für beide Bosse, Ehrentitel, Gildenbasis-Blacklist und zwei Fehlerbehebungen.",
    playerAction:
      "Die damalige Ankündigung sah eine Sperre des Reflection Temple bis zum Start von Jiangnan vor. Der Fortschritt blieb erhalten. Beim Nameless Sword wurde nur die Beschreibung von Sword Energy korrigiert.",
  },
  {
    title: "September 16 Version 2.2 [Perilous Eminence] update overview",
    date: "2026-09-16",
    source: "https://store.steampowered.com/news/app/3564740/view/1843481262704691",
    summary:
      "Vorherige Inhaltsversion: Hidden-Mountain-Hauptkapitel Bringer of Embers (A Bitter Winter und Sea of Sunfire), Kampagne Skyward City Ruins, Weltbosse Golden Colossus Taicu und Goshawk sowie der Extraktionsmodus Transdust Ruins ab 23. September.",
    playerAction:
      "Schließe Hidden Mountain Hauptkapitel IV: Gold Crow Fall ab, um die neuen Kapitel freizuschalten; Transdust Ruins erfordert Lv. 20 und die Erkundungsquest Sands of Perils.",
  },
  {
    title: "September 3 Version 2.1.3 Clouded Revelation overview",
    date: "2026-09-02",
    source: "https://www.wherewindsmeetgame.com/news/official/903update.html",
    summary:
      "Die Übersicht vom 3. September nennt Skystrike Gauntlets, Riven Twinblades, neue Draught-Inner-Ways und Reflection Temple.",
    playerAction:
      "Damals ließ sich zuerst Drunken Fist freischalten. Die Folgekapitel von Hidden Mountain erschienen am 16. September mit Version 2.2.",
  },
  {
    title: "August 27 Clouded Revelation Version 2.1 update overview",
    date: "2026-08-26",
    source: "https://www.wherewindsmeetgame.com/news/official/827update.html",
    summary:
      "Offizielle Update-Übersicht. Die offizielle Seite nennt den 27. August als Release-Fenster und wurde am 26. August veröffentlicht.",
    playerAction:
      "Vergleiche die Übersicht vom 3. September mit den im August dokumentierten Fehlerbehebungen.",
  },
  {
    title: "August 20 Version 2.1 Clouded Revelation patch notes",
    date: "2026-08-20",
    source: "https://www.wherewindsmeetgame.com/news/official/CloudedRevelationPatchNotes.html",
    summary:
      "Die hier aufgeführten Korrekturen wurden für Version 2.1 überprüft.",
    playerAction:
      "Prüfe betroffene Quests, Arena-Verhalten, Vernal-Umbrella-Rolls, Homestead-Steuerung und kosmetische Fixes erneut, bevor du alte Workarounds nutzt.",
  },
  {
    title: "Historisch: July 17 Version 1.8 optimizations and bug fixes",
    date: "2026-07-17",
    source: "https://www.wherewindsmeetgame.com/news/official/625update.html",
    summary:
      "Datierter Version-1.8-Patch-Verlauf mit July-17-, July-9-, July-2- und June-25-Fixes auf derselben offiziellen Quellseite.",
    playerAction:
      "Prüfe Arena, Taiping Mausoleum, Sleeping Daoist, Homestead und Skyward Bond, bevor du ältere Hinweise weiterverwendest.",
  },
  {
    title: "Version 1.8 / Companions Make Home overview",
    date: "2026-06-24",
    source: "https://www.wherewindsmeetgame.com/news/official/CompanionsMakeHome.html",
    summary:
      "Historische Version-1.8-Übersicht für Companions Make Home, die vor Version 2.0 und Version 2.1 veröffentlicht wurde.",
    playerAction:
      "Hier findest du die damaligen Regeln für Homestead und Companions.",
  },
  {
    title: "Version 1.8 Dev Q&A: A Place to Call Home",
    date: "2026-06-23",
    source: "https://www.wherewindsmeetgame.com/news/official/623faq.html",
    summary:
      "Offizielles Dev-Q&A zur A Place to Call Home / Homestead-Update-Phase und zu Companion-System-Fragen.",
    playerAction:
      "Nutze das Q&A als Kontext für Fragen zu Homestead, Companions und Erwartungen nach dem Update.",
  },
  {
    title: "June 5 Version 1.7 fixes",
    date: "2026-06-05",
    source: "https://www.wherewindsmeetgame.com/news/official/529update.html",
    summary:
      "Historische Version-1.7-Fixes: Server in Oceania, Middle East und South America sind voll verfügbar; Papercutting-Controller-Input, Imperial-Palace-Questtexte, Mobile-Loading, Palace Oddities, Hexi Familiar Faces NPCs, Jade Fish display, Skyward Bond UI text, PS5 Palace snow visuals, Skill Theft access und Grand Nuo Ritual wurden adressiert.",
    playerAction:
      "Teste Palace exploration, Imperial Palace quests, Hexi NPC befriending, mobile loading, Papercutting, Skill Theft routes, PS5 map visuals und Event-Rewards erneut, bevor du älteren Bug-Reports vertraust.",
  },
  {
    title: "May 29 Version 1.7 historical fixes",
    date: "2026-05-29",
    source: "https://www.wherewindsmeetgame.com/news/official/529update.html",
    summary:
      "Die gleiche offizielle Patch-Seite behält die May-29-Fixes: Soaring Record rewards, Ghost Master in Skyward Bond, Palace map on mobile, Guild Hero's Realm, Guild UI, Kaifeng model display, controller shop selection, Jadeware translation und Palace Unveiled rewards.",
    playerAction:
      "Vergleiche die damaligen Palace-Probleme mit den Korrekturen vom 29. Mai.",
  },
  {
    title: "May 27 / May 28 live maintenance",
    date: "2026-05-28",
    source: "https://www.wherewindsmeetgame.com/news/official/527update.html",
    summary:
      "Large live update for Path Tutorial, Martial Art Reset, Inner Way Conversion costs, Arena, Hero's Realm, Sword Trial, Guild War, World Map replay support, and social tools.",
    playerAction:
      "Check builds, reset costs, boss camera settings, Hero's Realm, Sword Trial, and Arena plans again after this patch.",
  },
  {
    title: "Version 1.7 / The Imperial Palace",
    date: "2026-05-27",
    source: "https://www.wherewindsmeetgame.com/news/official/TheImperialPalace.html",
    summary:
      "Historische offizielle Version-1.7-Übersicht für Palace-Events, Roadmap-Rückblick und Returning-player Catch-up.",
    playerAction:
      "Schau hier nach, welche Inhalte zum Start von The Imperial Palace verfügbar waren.",
  },
  {
    title: "Sandstorm Tavern and older boss fixes",
    date: "2026-05-15",
    source: "https://www.wherewindsmeetgame.com/news/official/515update.html",
    summary:
      "Sandstorm Tavern startete während des Events vom 15. Mai bis 5. Juni und blieb danach verfügbar. Der Patch behob auch einen Fehler in der letzten Phase von Lunar Eidolon am Sunken City Lake.",
    playerAction:
      "Wenn der Kampf am Sunken City Lake festhängt, vergleiche die letzte Phase mit dem dokumentierten Fehler.",
  },
];

const upcomingNerfWatch = [
  {
    topic: "Path Balance",
    status: "Offizielle Basis",
    action:
      "Die Ankündigung vom 26. Mai dokumentiert frühere Anpassungen. Vergleiche sie mit den neueren Patch Notes für deine Waffe.",
    href: "/de/news#version-1-7-path-balance-adjustment-may-28",
    // Native fragment navigation opens the archived news item and activates :target.
    link: "a" as const,
  },
  {
    topic: "Arena und PVP ranks",
    status: "PvP",
    action:
      "Vergleiche die Waffen deiner Gegner mit deiner eigenen Kombination, bevor du deinen Build änderst.",
    href: "/guides/pvp-tier-list",
  },
  {
    topic: "Build reset costs",
    status: "Live-Maintenance-Impact",
    action:
      "Günstigerer Martial Art Reset und niedrigere Inner Way Conversion-Kosten machen Post-Patch-Tests für Rückkehrer weniger riskant.",
    href: "/de/guides/builds",
  },
  {
    topic: "Boss- und Dungeon-Komfortfixes",
    status: "Nicht als Nerf überlesen",
    action:
      "Hero's Realm, Sword Trial, Ghost Master und Palace-Fixes können Guide-Ratschläge ändern, auch wenn sie keine Waffen-Nerfs sind.",
    href: "/de/guides/bosses",
  },
];

const title = "Where Winds Meet Patch Notes 2.5.2 | Jiangnan und Fehlerbehebungen";
const description =
  "Das globale Update vom 25. Dezember 2026 im Überblick. Lies nach, was sich bei Shared Horizons ändert und welche Fehler die Entwickler gemeldet haben.";

export const metadata: Metadata = {
  title,
  description,
  alternates: buildHreflangAlternates("/guides/patch-notes", { canonicalLanguage: "de" }),
  openGraph: {
    title,
    description,
    url: `${baseUrl}/de/guides/patch-notes`,
    locale: "de_DE",
  },
  twitter: { title, description },
};

export default function PatchNotesDePage() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: metadata.title,
      description: metadata.description,
      url: `${baseUrl}/de/guides/patch-notes`,
      dateModified: JIANGNAN_UPDATE_DATE,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Startseite", item: `${baseUrl}/de` },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${baseUrl}/de/guides` },
        { "@type": "ListItem", position: 3, name: "Patch Notes", item: `${baseUrl}/de/guides/patch-notes` },
      ],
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
            src="/background/bg1.webp"
            alt="Where Winds Meet Patch Notes Hintergrund"
            fill
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/30" />
        </div>

        <div className="relative">
          <h1 className="text-balance text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
            Where Winds Meet – Patch Notes 2.5.2
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
            Am 25. Dezember 2026 öffnete Jiangnan auf den globalen Servern. Was sich für dich ändert und welche Probleme die Entwickler gemeldet haben, liest du hier.
          </p>
          <p className="mt-3 text-xs text-emerald-200">Seite aktualisiert am <time dateTime={JIANGNAN_UPDATE_DATE}>{JIANGNAN_UPDATE_DATE.split("-").reverse().join(".")}</time></p>
        </div>
      </section>

      <JiangnanUpdate locale="de" patch />

      <section className="space-y-6 rounded-3xl border border-amber-400/30 bg-amber-500/10 p-6 shadow-lg shadow-amber-950/30">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-amber-200">Archiv · Mai bis Oktober 2026</p>
          <h2 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">Ältere Patch Notes und Updates</h2>
          <p className="text-sm leading-relaxed text-slate-200 sm:text-base">Die Karten beschreiben den Stand am jeweiligen Datum. Prüfe bei zeitlich begrenzten Events die Frist im verlinkten Original.</p>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {archivedUpdateCards.map((item) => (
            <article key={item.title} className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-amber-400/15 px-2.5 py-1 text-[11px] font-semibold text-amber-100">
                  {item.date}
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
              <h3 className="mt-3 text-base font-semibold text-slate-50">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.summary}</p>
              <p className="mt-3 text-xs leading-relaxed text-slate-400">
                <span className="font-semibold text-slate-200">Aktion:</span> {item.playerAction}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="version-2-3" className="space-y-4 rounded-3xl border border-emerald-400/30 bg-emerald-500/10 p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-emerald-200">Version 2.3 – 15. Oktober 2026</p>
        <h2 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">Version 2.3 [Friends from Afar] – Zusammenfassung</h2>
        <p className="text-sm leading-relaxed text-slate-200">Live-Update am 15. Oktober 2026, 5:00–12:00 Uhr (UTC+8). Alle Details stehen in der <a href="https://store.steampowered.com/news/app/3564740/view/1846651706675921" target="_blank" rel="noreferrer" className="underline underline-offset-4">offiziellen Steam-Ankündigung</a> (Englisch).</p>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-200">
          <li>Neue Region Qingzhou – Eastern Peak: ab Lv. 32 nach dem Qinghe-Hauptkapitel [Heaven Has No Pier] über das Lost Chapter [Away to Qingzhou].</li>
          <li>Neue Jianghu Legacies [Riddled Echoes] und [Sea Shepherd]; Weltbosse Tidewatcher, Old Raftsman und Shuttlecock Champion.</li>
          <li>Neue Waffe Waist Drum und neuer Pfad [Silkbind – Wings] mit [Museflow Waist Drum] und dem Fächer [Willowbend Fan]; dazu 4 zusätzliche kostenlose Inner-Way-Umwandlungen und 8 kostenlose Set-Umwandlungen bis zum Start der neuen Saison.</li>
          <li>Neue Sekte Inkbound Order (Aufnahme über die Primary Exam); Gift of Gab: War of Words in Qingzhou.</li>
          <li>Tier-100-Ausrüstung, Gear Enhance Lv. 66–70, Solo Mode Level Lv. 18; Levelobergrenze bleibt Lv. 100. Neue Lv.-100-Inhalte: Sword Trial [Compass &amp; Chime] und Hero&apos;s Realm [Liminal Ascension].</li>
          <li>Saison S5: Ever Aflame (Arena und Taiping Mausoleum): 15. Oktober 2026, 05:00 – 26. November 2026, 04:59:59.</li>
        </ul>
        <h3 id="version-2-3-patch-notes" className="pt-2 text-base font-semibold text-slate-100">Patch Notes vom 15. und 16. Oktober</h3>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-200">
          <li><strong>15. Oktober (<a href="https://www.wherewindsmeetgame.com/news/official/FriendsFromAfarPatchNotes.html" target="_blank" rel="noreferrer" className="underline underline-offset-4">offiziell</a>):</strong> Transdust Ruins Solo und Trio sind ganztägig geöffnet; Hero&apos;s Realm und Sword Trial erhalten AFK-Erkennung (bei Matchmaking-Teams), Ready Check, Tank-Rollenanfragen und Transparenz-Einstellungen für Effekte; Mehrspieler-Holzpuppe mit Team-Schadensstatistik; Lager (ab Lv. 20, bis zu 3 Tabs mit je 30 Plätzen) und Reittier-Satteltasche; Modular Download im PC-Launcher; Guild-War-Anpassungen; Verbesserungen für Galerie, Fotomodus, Avatare und Färben; neue Grafikoptionen auf Mobilgeräten.</li>
          <li><strong>16. Oktober (<a href="https://www.wherewindsmeetgame.com/news/official/1016patchnotes.html" target="_blank" rel="noreferrer" className="underline underline-offset-4">offiziell</a>):</strong> 25 Fehlerbehebungen, u. a. Echo-Bead-Anzeige auf PlayStation, Season-4-Titel, Graceful Melody, Dauer von Relaying Stone: Mirage (Tier 96), Seltenheit von Aureate Dominion, Inkbound-Order-Prüfungsfragen, Homestead-Kochen, Serene Breeze in der Arena, schnelleres Greed Bane – Soul der Infernal Twinblades, kürzere Super Armor von Talon Strike und Yaksha Rush, Rezept für Frost Paper und Controller-L3.</li>
          <li><strong>Neue Outfits (<a href="https://www.wherewindsmeetgame.com/news/official/1015appearance.html" target="_blank" rel="noreferrer" className="underline underline-offset-4">offiziell</a>):</strong> Aureate Dominion über Fading Glory (bis 9. November), Blazing Sands (bis 13. Januar 2027), Veil of Lotus (bis 28. Dezember), Scarlet Whispers (Battle Pass, bis 14. November), Eastwind Soarer (Qingzhou, bis 13. Dezember) sowie Path of Youth ab 18. Oktober (Rabatt bis 1. November).</li>
        </ul>
      </section>

      <section id="version-2-2" className="space-y-4 rounded-3xl border border-sky-400/30 bg-sky-500/10 p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-sky-200">Archiv – 16. September 2026</p>
        <h2 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">Version 2.2 [Perilous Eminence] und Patch Notes vom 16. September</h2>
        <p className="text-sm leading-relaxed text-slate-200">Rollende Wartung am 16. September 2026, 5:00–10:00 Uhr (UTC+8). Quellen: <a href="https://store.steampowered.com/news/app/3564740/view/1843481262704696" target="_blank" rel="noreferrer" className="underline underline-offset-4">offizielle Patch Notes</a> und <a href="https://store.steampowered.com/news/app/3564740/view/1843481262704691" target="_blank" rel="noreferrer" className="underline underline-offset-4">offizielle Übersicht</a>.</p>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-200">
          <li>Gildenliste bearbeitbar: Die Gildenleitung kann Mitglieder oben anheften; die übrigen werden nach der Aktivität der Vorwoche sortiert.</li>
          <li>Guild War zeigt persönliche und Gilden-Statistiken pro Saison (ab der neuen Saison).</li>
          <li>Boss-Talent-Tracking zählt Belohnungen nach dem Guild Hero&apos;s Realm jetzt für beide Bosse.</li>
          <li>Ehrentitel für herausragende Leistungen bei Gildenevents; Blacklist für die Gildenbasis (einzelne Spieler oder ganze Gilden).</li>
          <li>Die damalige Ankündigung sah eine Sperre des Reflection Temple bis zum Start von Jiangnan vor. Der Fortschritt blieb erhalten.</li>
          <li>Behoben: Anzeigefehler des Outfits [Hidden Scent] in bestimmten Ergebnis-Animationen.</li>
          <li>[Nameless Sword]: Beschreibung korrigiert – jede Stufe Sword Energy erhöht den Damage Boost gegen Nicht-Spieler-Einheiten um 10 %, ohne Exhausted-Zustand. Nur ein Textfehler; der Effekt funktionierte bereits so.</li>
          <li>Übersicht: Hidden-Mountain-Hauptkapitel [Bringer of Embers] mit A Bitter Winter und Sea of Sunfire, Kampagne Skyward City Ruins, Weltbosse Golden Colossus Taicu und Goshawk, Extraktionsmodus Transdust Ruins ab 23. September 2026, 06:00.</li>
        </ul>
      </section>

      <section id="upcoming-nerfs" className="space-y-5 rounded-3xl border border-red-400/30 bg-red-500/10 p-6 shadow-lg shadow-red-950/30">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-red-200">Waffen und Arena</p>
          <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
            Ändert sich die Stärke meiner Waffe?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-200 sm:text-base">
            Prüfe vor dem nächsten Upgrade, ob die Ankündigung deine Fertigkeit und deinen Spielmodus nennt. Ein behobener Anzeigefehler allein belegt keine Änderung am Schaden.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {upcomingNerfWatch.map(({ link: WatchLink = Link, ...item }) => (
            <WatchLink
              key={item.topic}
              href={item.href}
              className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4 transition hover:border-red-300/60"
            >
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-semibold text-slate-50">{item.topic}</p>
                <span className="rounded-full border border-red-300/40 bg-red-500/10 px-2 py-0.5 text-[11px] font-semibold text-red-100">
                  {item.status}
                </span>
              </div>
              <p className="mt-2 text-xs leading-5 text-slate-300">{item.action}</p>
            </WatchLink>
          ))}
        </div>
        <p className="text-xs leading-5 text-red-100/80">
          Hinweis: Creator-Listen und Social Posts können frühe Warnungen liefern, aber ein Nerf sollte erst als bestätigt gelten,
          wenn er in offiziellen Patch Notes oder Maintenance-Texten steht.
        </p>
      </section>

      <section className="space-y-6 rounded-3xl border border-emerald-500/30 bg-emerald-500/10 p-6 shadow-lg shadow-emerald-950/40">
        <h2 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
          Historischer Version-1.7-Catch-up: was Rückkehrer erneut prüfen sollten.
        </h2>
        <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
          Wenn du seit The Imperial Palace pausiert hast, prüfe zuerst die Eventfristen und die Kosten für einen Build-Wechsel im Spiel.
        </p>
        <div className="grid gap-3 md:grid-cols-2">
          <Link
            href="/de/guides/bosses"
            className="rounded-2xl border border-emerald-400/40 bg-slate-950/60 p-4 transition hover:border-emerald-300/70"
          >
            <p className="text-sm font-semibold text-slate-50">Guides für Bosse und Dungeons</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              Ghost Master, Hero&apos;s Realm, Sword Trial, Sandstorm Tavern, Sunken City Lake und weitere patch-relevante Seiten.
            </p>
          </Link>
          <Link
            href="/de/guides/builds"
            className="rounded-2xl border border-emerald-400/40 bg-slate-950/60 p-4 transition hover:border-emerald-300/70"
          >
            <p className="text-sm font-semibold text-slate-50">Build-Reset und Meta-Checks</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              Vergleiche die Kosten für das Zurücksetzen und Umwandeln mit den Angaben deines alten Builds.
            </p>
          </Link>
        </div>
      </section>
    </article>
  );
}
