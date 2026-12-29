import type { Metadata } from "next";
import CdnImage from "@/components/CdnImage";
import Link from "next/link";
import { buildHreflangAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: "Where Winds Meet Guides – Deutsch",
  description:
    "Fokussierte Where Winds Meet Guides auf Deutsch: Einsteigerhilfen, Level-Routen, Open-World-Systeme, Tierlisten, Builds und Codes – immer wissen, was als Nächstes zu tun ist.",
  alternates: buildHreflangAlternates("/guides", { canonicalLanguage: "de" }),
};

const guideSections = [
  {
    title: "Route für Einsteiger",
    slug: "/de/guides/new-players",
    label: "Hier starten",
    icon: "🌱",
    color: "text-emerald-400",
    size: "large",
    description:
      "Vom ersten Start bis zum ersten Wochen-Reset: clevere Einstellungen, sichere Story-Routen, Daily-Checklisten.",
  },
  {
    title: "Platforms & Download",
    slug: "/de/guides/platforms",
    label: "PS5 / PC / Mobile",
    icon: "PC",
    color: "text-sky-300",
    size: "medium",
    description:
      "Offizieller Where Winds Meet Plattformstatus fuer Xbox, PS5, PC, iOS, Android, Mobile, Cross-Play und Account-Linking.",
  },
  {
    title: "PvP-Evidenzprüfung",
    slug: "/guides/pvp-tier-list",
    label: "Version 2.1",
    icon: "⚔️",
    color: "text-red-400",
    size: "medium",
    description:
      "Modusspezifische Version-2.1-Evidenz und Matchup-Prüfungen; keine Buchstabenränge ohne reproduzierbare Stichprobe.",
  },
  {
    title: "Patch Notes / aktueller Stand",
    slug: "/de/guides/patch-notes",
    label: "Updates",
    icon: "🧭",
    color: "text-red-300",
    size: "small",
    description:
      "Offizielle Version-2.1-Updates, datierte Patch-Historie, Balance-Evidenz und Build-Neuprüfung.",
  },
  {
    title: "Heaven’s Threshold & Cloudstair",
    slug: "/de/guides/heavens-threshold-cloudstair",
    label: "Server-Freischaltung",
    icon: "☁️",
    color: "text-sky-300",
    size: "medium",
    description: "Cloudtop Ascent, Mountain Express, Work Merit, Serverfortschritt und Sperrfehler.",
  },
  {
    title: "Evershift Labyrinth",
    slug: "/de/guides/evershift-labyrinth",
    label: "Rätsel",
    icon: "⚙️",
    color: "text-amber-300",
    size: "medium",
    description: "Drehblock-Lösung mit Hebel, Sprung, goldenem Vogel und Fehlerhilfe.",
  },
  {
    title: "Hidden Mountain freischalten",
    slug: "/de/guides/hidden-mountain",
    label: "Version 2.1",
    icon: "🏔️",
    color: "text-violet-300",
    size: "medium",
    description: "Freischaltung, offizieller Trailer, Cloudstair, Wasserbahnen und neuer Entwicklerbrief.",
  },
  {
    title: "Jiangnan und Hangzhou",
    slug: "/de/guides/jiangnan-hangzhou",
    label: "Global · Stufe 32",
    icon: "🏞️",
    color: "text-teal-300",
    size: "medium",
    description: "Schalte Hangzhou frei, finde Jiangnan auf der offiziellen Karte und wähle deinen Modus in Blood and Silk.",
  },
  {
    title: "Game of Fates",
    slug: "/de/guides/game-of-fates",
    label: "Stufe 10 · 5–15",
    icon: "🎭",
    color: "text-amber-300",
    size: "medium",
    description: "Schalte Game of Fates frei, prüfe die Gruppengröße und lerne die Ziele der Fraktionen, Abstimmungen und fortgeschrittenen Rollen kennen.",
  },
  {
    title: "Character-Creation-Codes",
    slug: "/de/guides/character-creation-codes",
    label: "Text + QR",
    icon: "🎭",
    color: "text-rose-300",
    size: "medium",
    description: "Gesichts-Presets mit bebilderten Schritten importieren und Fehler beheben.",
  },
  {
    title: "Commerce Coins",
    slug: "/de/guides/commerce-coins",
    label: "Handel",
    icon: "🪙",
    color: "text-amber-300",
    size: "medium",
    description: "Sicherer Handelsablauf, Verwendungen, Live-Markt-Checks und Video.",
  },
  {
    title: "Clouded Revelation Version 2.1",
    slug: "/de/guides/clouded-revelation",
    label: "Neuestes Update",
    icon: "☁️",
    color: "text-sky-300",
    size: "medium",
    description: "Patch vom 20. August: A Flourishing Legacy, Rising Beyond, Vernal Umbrella, Arena und Homestead.",
  },
  {
    title: "Beste Builds",
    slug: "/de/guides/builds",
    label: "PvE & PvP",
    icon: "🔥",
    color: "text-orange-400",
    size: "medium",
    description: "Flexible Setups für jeden Spielstil: Tank, DPS und Support.",
  },
  {
    title: "Waffen-Enzyklopädie",
    slug: "/de/guides/weapons",
    label: "Alle Waffen",
    icon: "🗡️",
    color: "text-blue-400",
    size: "small",
    description:
      "Quellenstatus, Rolle, Paarungen und Routen für den aktuellen Bestand aus acht Waffen.",
  },
  {
    title: "Kampfkünste-Waffen",
    slug: "/de/guides/martial-arts-weapons",
    label: "Freischaltungen",
    icon: "🥋",
    color: "text-indigo-300",
    size: "medium",
    description: "Alle 12 Kampfkunst-Waffen mit Bildern, Skills und Freischaltwegen.",
  },
  {
    title: "Skill Theft",
    slug: "/de/guides/skill-theft",
    label: "Schleichen",
    icon: "🕶️",
    color: "text-emerald-300",
    size: "small",
    description: "Minigame beobachten, Stile sauber stehlen.",
  },
  {
    title: "Sekten-Überblick",
    slug: "/de/guides/sects",
    label: "Fraktionen",
    icon: "🏯",
    color: "text-emerald-300",
    size: "small",
    description: "Philosophie, Rollen & welcher Spielstil zu deiner Sektenwahl passt.",
  },
  {
    title: "Wandrätsel-Lösung",
    slug: "/de/guides/wall-puzzle",
    label: "Puzzle",
    icon: "🧱",
    color: "text-cyan-300",
    size: "small",
    description: "Exakte Wandkacheln und Feuerstellen für Echoes of Old Battles.",
  },
  {
    title: "Xiangqi (Schach) Puzzle Guide",
    slug: "/de/guides/xiangqi",
    label: "Puzzle",
    icon: "♟️",
    color: "text-emerald-300",
    size: "small",
    description: "Chinese Chess Puzzles: schnelle Checkliste, typische Muster und praktische Taktiken für Gewinnlinien.",
  },
  {
    title: "Desktop Widget (Daily Assistant)",
    slug: "/de/guides/desktop-widget",
    label: "Utility",
    icon: "🖥️",
    color: "text-sky-300",
    size: "small",
    description:
      "Erklärt die „Desktop Widget“-Verwirrung und zeigt das beste PC-Setup: Reset-Timer + Checkliste pinnen.",
  },
  {
    title: "An Unholy Prophecy",
    slug: "/guides/unholy-prophecy",
    label: "Jianghu Legacy",
    icon: "🔮",
    color: "text-purple-300",
    size: "small",
    description:
      "Jianghu Legacy 07 im Martial Temple: Dach-Feuerpfeile, Meridian-Touch-Puzzles, Stachelfallen, Shi-Zhen-Boss.",
  },
  {
    title: "Woven with Malice",
    slug: "/de/guides/woven-with-malice",
    label: "Encounter",
    icon: "🧶",
    color: "text-emerald-300",
    size: "small",
    description: "Lost-Chapter-Route mit Zeitgates, Fallenaufbau, Bambuspfad und Bug-Fixes.",
  },
  {
    title: "Nebelverhangenes Gefängnis",
    slug: "/de/guides/mist-shrouded-prison",
    label: "Gruft",
    icon: "🧭",
    color: "text-cyan-300",
    size: "small",
    description: "Grab in Mistveil Forest: Drei-Runden-Route mit sechs Truhen und Endschatz (inkl. Spawn-Fixes).",
  },
  {
    title: "Mistveil City (Freischaltung)",
    slug: "/de/guides/mistveil-city",
    label: "Region",
    icon: "🏙️",
    color: "text-cyan-300",
    size: "small",
    description:
      "Historische Freischalt-Timeline, aktuelle Voraussetzungen, Route, Ephemeral Blight und Blocker-Hilfe.",
  },
  {
    title: "One Leaf, One Life",
    slug: "/de/guides/one-leaf-one-life",
    label: "Lost Chapter",
    icon: "🍂",
    color: "text-amber-300",
    size: "medium",
    description: "Kaifeng-Questreihe mit Nebenstorys (weiße Blätter), Rätsellösungen und Gold-Leaf-Epilog.",
  },
  {
    title: "Gift of Gab",
    slug: "/de/guides/gift-of-gab",
    label: "Dialog",
    icon: "💬",
    color: "text-amber-300",
    size: "medium",
    description: "Rhetorik-Duelle meistern: Karten, Inspiration, Kombos, Scholar-Meisterschaft.",
  },
  {
    title: "Qin Caiwei Freundschaft",
    slug: "/de/guides/qin-caiwei",
    label: "AI‑Chat",
    icon: "🤝",
    color: "text-emerald-300",
    size: "small",
    description: "Qin Caiweis Dialogschleife stoppen: Aktionen in Klammern und klare Verabschiedungen.",
  },
  {
    title: "Murong Yuan Adoptivvater",
    slug: "/de/guides/murong-yuan-adoptive-father",
    label: "Quiz & Lore",
    icon: "🎯",
    color: "text-amber-300",
    size: "small",
    description: "Schnelle Quiz-Antwort (Li Jun) vs Story (Murong Yanzhao) + Namensvarianten.",
  },
  {
    title: "Purple-Star-Katastrophe (Quiz-Antwort)",
    slug: "/de/guides/who-is-destined-to-face-the-purple-star-catastrophe",
    label: "Quiz & Lore",
    icon: "🟣",
    color: "text-purple-300",
    size: "small",
    description: "Daily Prize Quiz: „Who is destined to face the Purple Star catastrophe?“ Antwort: The Zhao Brothers.",
  },
  {
    title: "Ghost Revelry Hall: Welche Fraktion kontrolliert es?",
    slug: "/de/guides/which-faction-controls-ghost-revelry-hall",
    label: "Quest / Ort",
    icon: "👻",
    color: "text-emerald-300",
    size: "small",
    description: "Kurzantwort: keine beitretbare Fraktion — Banden + Geister. Unbound-Cavern-Route mit Screenshots.",
  },
  {
    title: "Officer Nan finden",
    slug: "/de/guides/find-officer-nan",
    label: "Quest / NPC",
    icon: "🕵️",
    color: "text-sky-300",
    size: "small",
    description: "The Gilded Chase: Officer Nan am Harvestfall-Dock + Mirage-Boat-Position.",
  },
  {
    title: "Free Morph Mystic",
    slug: "/de/guides/free-morph",
    label: "Mystik",
    icon: "🌀",
    color: "text-cyan-300",
    size: "small",
    description: "Free-Morph-Juggle freischalten & upgraden: Kosten, Cooldown, Tier-Boni.",
  },
  {
    title: "Item-Index",
    slug: "/de/guides/items",
    label: "Material",
    icon: "🎒",
    color: "text-pink-300",
    size: "small",
    description: "Tabbierte Kategorien mit wichtigen Materialien, Verbrauchsgegenständen und Kuriositäten.",
  },
  {
    title: "Kosmetik & Erscheinung",
    slug: "/de/guides/cosmetics",
    label: "Anpassung",
    icon: "✨",
    color: "text-rose-300",
    size: "small",
    description: "Appearance-Sets, Frisuren und Cosmetics inspiriert von Mohisten-Legenden.",
  },
  {
    title: "The Great Faceologist",
    slug: "/de/guides/the-great-faceologist",
    label: "Event",
    icon: "🎭",
    color: "text-emerald-300",
    size: "small",
    description:
      "Where Winds Meet The Great Faceologist (Dez 2025): Edit-Face-Upload, Event-Tag, Daily Cap, Belohnungen und Fixes.",
  },
  {
    title: "Flicker of Faces (Appearance)",
    slug: "/de/guides/flicker-of-faces",
    label: "Kosmetik",
    icon: "🧧",
    color: "text-rose-300",
    size: "small",
    description:
      "Flicker of Faces Shop-Appearance (Dez 2025): Vorschau, Preis-Referenz, Listing-Zeit und Voucher-Stacking (10% × bis zu 5).",
  },
  {
    title: "WWM-Codes",
    slug: "/de/guides/codes",
    label: "Gratis",
    icon: "🎁",
    color: "text-yellow-400",
    size: "small",
    description: "Quelle des Hutuo-Codes und Anleitung zum Einlösen im Spiel.",
  },
  {
    title: "Gratis-Outfits",
    slug: "/de/guides/free-outfits",
    label: "Kosmetik",
    icon: "🪡",
    color: "text-amber-400",
    size: "small",
    description: "Null-Kosten-Routen für Outfits, Accessoires und Frisuren über Events, Quests und Codes.",
  },
  {
    title: "NPC-Liste (Old Friends)",
    slug: "/de/guides/npc-list",
    label: "AI‑Chat",
    icon: "📜",
    color: "text-emerald-300",
    size: "small",
    description: "NPC-Standorte, Belohnungen und AI-Chat-Tipps mit Karten-Vorschau.",
  },
  {
    title: "Boss-Guides",
    slug: "/de/guides/bosses",
    label: "Bosskämpfe",
    icon: "👹",
    color: "text-purple-400",
    size: "small",
    description: "Mechaniken und Strategien für große Bosse.",
  },
  {
    title: "Drunken Fist",
    slug: "/de/guides/drunken-fist",
    label: "Version 2.1.3",
    icon: "🍶",
    color: "text-amber-300",
    size: "medium",
    description: "Skystrike Gauntlets, Riven Twinblades und vier Draught-Inner-Ways vom 3. September.",
  },
  {
    title: "Reflection Temple",
    slug: "/de/guides/reflection-temple",
    label: "Live-Event",
    icon: "🕯️",
    color: "text-violet-300",
    size: "medium",
    description: "Ghost-Month-Bühne: Event-Teleport, Tabus, Opfergaben, Ende 27. September.",
  },
  {
    title: "Mystic Arts",
    slug: "/de/guides/mystic-arts",
    label: "Systeme",
    icon: "✨",
    color: "text-sky-300",
    size: "small",
    description: "Ausrüsten, Slots und die meistgesuchten Freischaltungen.",
  },
  {
    title: "Fliegen",
    slug: "/de/guides/how-to-fly",
    label: "Bewegung",
    icon: "🪶",
    color: "text-cyan-300",
    size: "small",
    description: "Afterglow, Meteor Flight und Afterglow Pendant auf Qinghe Exploration 4.",
  },
  {
    title: "Inner Ways",
    slug: "/de/guides/inner-ways",
    label: "Passive",
    icon: "📿",
    color: "text-emerald-300",
    size: "small",
    description: "Vier Slots plus Eonpour, Skyspeak, Mistwing und Volutefit.",
  },
  {
    title: "Gauntlets",
    slug: "/de/guides/gauntlets",
    label: "Version 2.0",
    icon: "🥊",
    color: "text-orange-300",
    size: "small",
    description: "Bamboocut - Kite im Mohist-Hill-Shop, getrennt von Drunken Fist.",
  },
  {
    title: "Mohist Hill",
    slug: "/de/guides/mohist-hill",
    label: "Sekte",
    icon: "⚙️",
    color: "text-slate-300",
    size: "small",
    description: "Bau-Sekte, Shop ohne Beitritt, Cloudstair-Hub.",
  },
  {
    title: "Divinecraft Dungeons",
    slug: "/de/guides/divinecraft-dungeons",
    label: "Erkundung",
    icon: "🏯",
    color: "text-amber-200",
    size: "medium",
    description: "Puzzle-Kavernen, Qinghe-Cluster, Phasecycle und Zenithstride.",
  },
  {
    title: "Phasecycle",
    slug: "/de/guides/phasecycle",
    label: "Dungeon",
    icon: "🔄",
    color: "text-cyan-200",
    size: "small",
    description: "Divinecraft im Nordwesten von Hidden Mountain.",
  },
  {
    title: "Zenithstride",
    slug: "/de/guides/zenithstride",
    label: "Dungeon",
    icon: "☁️",
    color: "text-sky-200",
    size: "small",
    description: "Heaven’s-Threshold-Divinecraft nach Cloudstair.",
  },
  {
    title: "Ephemeral Glory",
    slug: "/de/guides/ephemeral-glory",
    label: "Puzzle",
    icon: "🐦",
    color: "text-teal-300",
    size: "medium",
    description: "Mechanische Vogelrätsel mit Celestial Seize.",
  },
  {
    title: "Mirkvale",
    slug: "/de/guides/mirkvale",
    label: "Kampagne",
    icon: "🔔",
    color: "text-rose-300",
    size: "small",
    description: "Westlich von Heaven’s Threshold, Boss Bell Toller.",
  },
  {
    title: "Endgame-Guide",
    slug: "/de/guides/endgame",
    label: "Fortschritt",
    icon: "🏔️",
    color: "text-cyan-400",
    size: "wide",
    description: "Post-Story-Inhalte meistern: Farmrouten, Stat-Optimierung, mystische Künste.",
  },
];

export default function GuidesPage() {
  return (
    <div className="min-h-screen bg-ink-wash pb-20">
      <section className="relative h-[40vh] min-h-[400px] w-full overflow-hidden">
        <div className="absolute inset-0">
          <CdnImage
            src="/background/bg2.webp"
            alt="Where Winds Meet Guides Hintergrundbild"
            fill
            className="object-cover object-center opacity-50"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/30 via-slate-950/60 to-slate-950" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-transparent to-slate-950/80" />
        </div>

        <div className="relative z-30 flex h-full flex-col justify-center px-6 sm:px-12 lg:w-2/3">
          <h1 className="text-balance text-5xl font-bold tracking-tight text-slate-50 sm:text-6xl lg:text-7xl font-serif">
            Bibliothek der <span className="text-ink-gold">Wanderer</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-200/90 text-shadow-sm font-sans border-l-2 border-emerald-500/50 pl-4">
            Dein Begleiter auf dem Weg durchs Jianghu. Von Grundlagen bis Großmeister-Techniken – hier findest du deinen Pfad.
          </p>
          <Link
            href="/de/guides/one-leaf-one-life"
            className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/60 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-200 transition hover:border-emerald-300/80 hover:text-emerald-100"
          >
            🍂 Neuester Lost Chapter: One Leaf, One Life
          </Link>
          <Link
            href="/de/guides/murong-yuan-adoptive-father"
            className="mt-3 inline-flex w-fit items-center gap-2 rounded-full border border-amber-400/60 bg-amber-500/10 px-4 py-2 text-sm font-semibold text-amber-200 transition hover:border-amber-300/80 hover:text-amber-100"
          >
            🎯 Trend-Quiz: Murong Yuan Adoptivvater (schnelle Antwort)
          </Link>
          <Link
            href="/de/news#organic-search-watch"
            className="mt-3 inline-flex w-fit items-center gap-2 rounded-full border border-blue-400/60 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-200 transition hover:border-blue-300/80 hover:text-blue-100"
          >
            News: Version 2.1, Balance-Evidenz und Update-Verlauf
          </Link>
          <Link
            href="/guides/pvp-tier-list#pvp-evidence"
            className="mt-3 inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/60 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-200 transition hover:border-emerald-300/80 hover:text-emerald-100"
          >
            PvP-Waffenvergleich für Version 2.1 (Englisch)
          </Link>
        </div>

        <div className="absolute right-12 top-1/2 -translate-y-1/2 hidden text-vertical text-6xl font-bold text-slate-50/5 lg:block font-serif select-none">
          武林秘籍
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 sm:px-8 relative z-20 pb-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 auto-rows-[minmax(180px,auto)]">
          {guideSections.map((section) => (
            <Link
              key={section.slug}
              href={section.slug}
              className={`group relative overflow-hidden rounded-3xl border border-slate-800/60 bg-slate-950/80 p-6 shadow-xl backdrop-blur-md transition-all hover:-translate-y-1 hover:border-slate-600/50 hover:shadow-2xl hover:shadow-emerald-900/20
                ${section.size === 'large' ? 'md:col-span-2 md:row-span-2' : ''}
                ${section.size === 'medium' ? 'md:col-span-1 md:row-span-2' : ''}
                ${section.size === 'wide' ? 'md:col-span-2' : ''}
              `}
            >
              <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-gradient-to-br from-white/5 to-transparent blur-2xl transition-all group-hover:scale-150 group-hover:from-emerald-500/10" />

              <div className="relative flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-3xl ${section.size === 'large' ? 'text-5xl mb-4' : ''}`}>{section.icon}</span>
                    <span className={`text-[10px] font-bold uppercase tracking-widest border border-white/10 rounded-full px-2 py-1 ${section.color} bg-white/5`}>
                      {section.label}
                    </span>
                  </div>

                  <h3 className={`font-bold text-slate-100 font-serif group-hover:text-ink-gold transition-colors
                    ${section.size === 'large' ? 'text-4xl mb-4' : 'text-xl mb-2'}
                  `}>
                    {section.title}
                  </h3>

                  <p className={`text-slate-400 font-sans leading-relaxed
                    ${section.size === 'large' ? 'text-base max-w-md' : 'text-xs'}
                  `}>
                    {section.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs font-medium text-slate-500 group-hover:text-emerald-400 transition-colors mt-4">
                  <span>Guide lesen</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-3xl text-center mt-20 px-6">
        <div className="divider-ink mb-8" />
        <p className="text-slate-400 font-serif italic">
          &ldquo;Auch der längste Weg beginnt mit dem ersten Schritt.&rdquo;
        </p>
      </div>
    </div>
  );
}
