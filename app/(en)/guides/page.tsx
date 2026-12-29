import type { Metadata } from "next";
import CdnImage from "@/components/CdnImage";
import Link from "next/link";
import { buildHreflangAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: "Where Winds Meet Guides for Beginners & Veterans",
  description:
    "Focused Where Winds Meet guides with news, patch notes, arena ranks, tier lists, builds, maps, codes, beginner tips, and quest routes so you always know what to do next.",
  alternates: buildHreflangAlternates("/guides"),
};

const guideSections = [
  {
    title: "New Player Route",
    slug: "/guides/new-players",
    label: "Start Here",
    icon: "🌱",
    color: "text-emerald-400",
    size: "large", // 占据较大版面
    description:
      "From first launch to your first weekly reset. Smart settings, safe story routes, and daily checklists.",
  },
  {
    title: "Platforms & Download",
    slug: "/guides/platforms",
    label: "PS5 / PC / Mobile",
    icon: "PC",
    color: "text-sky-300",
    size: "medium",
    description:
      "Official Where Winds Meet platform status for Xbox, PS5, PC, iOS, Android, mobile, cross-play, and account-linking checks.",
  },
  {
    title: "PVP Evidence Review",
    slug: "/guides/pvp-tier-list",
    label: "Evidence",
    icon: "⚔️",
    color: "text-red-400",
    size: "medium",
    description:
      "Mode-specific evidence and matchup checks; no letter rank is published without a reproducible sample. Re-check after Version 2.3 Path Balance.",
  },
  {
    title: "Patch Notes / Current Baseline",
    slug: "/guides/patch-notes",
    label: "Version 2.4",
    icon: "!",
    color: "text-red-300",
    size: "medium",
    description:
      "Version 2.4 Across Autumn Waters: the November 13 Hutuo update, Path Balance, the November 22 overview, DLSS 5, and the November 26 update, plus dated Version 2.3 history.",
  },
  {
    title: "How do I unlock Hutuo?",
    slug: "/guides/hutuo",
    label: "Live · 2.4",
    icon: "📯",
    color: "text-amber-200",
    size: "medium",
    description:
      "Global server. Hutuo opened after the November 13 Version 2.4 update. Reach Lv. 32, finish [New Arrival in Kaifeng], then complete [Hutuo Memories].",
  },
  {
    title: "What are the 1st anniversary rewards?",
    slug: "/guides/anniversary",
    label: "Version 2.4",
    icon: "🎁",
    color: "text-amber-300",
    size: "medium",
    description:
      "Login is choose 1 of 12 outfits. That pick is separate from in-game Lingering Melody ×42 and Resonating Melody ×27. The anniversary events run from the November 13 update.",
  },
  {
    title: "Bellstrike - Bolt: dual spears",
    slug: "/guides/martial-arts-weapons#dual-spears-announced",
    label: "Nov 26 update",
    icon: "🔱",
    color: "text-amber-200",
    size: "medium",
    description:
      "The dual spear Path [Bellstrike - Bolt] is scheduled for the November 26 update (05:00–10:00 UTC+8): [Trialedge Spear] + [Peakwane Spear].",
  },
  {
    title: "Best Builds",
    slug: "/guides/builds",
    label: "PVE & PVP",
    icon: "🔥",
    color: "text-orange-400",
    size: "medium",
    description:
      "Flexible setups for every playstyle. Tank, DPS, and Support archetypes.",
  },
  {
    title: "Weapon Evidence Review",
    slug: "/guides/weapons/tier-list",
    label: "Roster",
    icon: "🗡️",
    color: "text-blue-400",
    size: "medium",
    description:
      "Current roster coverage and mode-specific evidence without an unsupported universal ranking. Silkbind – Wings notes live on martial arts.",
  },
  {
    title: "Weapon Encyclopedia",
    slug: "/guides/weapons",
    label: "All Weapons",
    icon: "📚",
    color: "text-blue-300",
    size: "small",
    description:
      "Source-status, role, pairing, and route coverage for the current eight-weapon roster.",
  },
  {
    title: "Martial Arts Weapons",
    slug: "/guides/martial-arts-weapons",
    label: "9 Paths",
    icon: "🥋",
    color: "text-indigo-300",
    size: "medium",
    description: "9 paths · 17 weapons including Version 2.3 Silkbind – Wings (Waist Drum + Willowbend Fan).",
  },
  {
    title: "Skill Theft",
    slug: "/guides/skill-theft",
    label: "Stealth",
    icon: "🕶️",
    color: "text-emerald-300",
    size: "small",
    description: "Unlock the observation mini-game and steal styles cleanly.",
  },
  {
    title: "Wall Puzzle Solution",
    slug: "/guides/wall-puzzle",
    label: "Puzzle",
    icon: "🧱",
    color: "text-cyan-300",
    size: "small",
    description: "Exact wall tile presses and fire contraptions for Echoes of Old Battles.",
  },
  {
    title: "Xiangqi (Chess) Puzzle Guide",
    slug: "/guides/xiangqi",
    label: "Puzzle",
    icon: "♟️",
    color: "text-emerald-300",
    size: "small",
    description: "Chinese chess puzzles: fast checklist, common patterns, and player-friendly tactics to spot winning lines.",
  },
  {
    title: "Desktop Widget (Daily Assistant)",
    slug: "/guides/desktop-widget",
    label: "Utility",
    icon: "🖥️",
    color: "text-sky-300",
    size: "small",
    description:
      "Clarifies the “desktop widget” confusion and shows a clean PC setup: pin a reset timer + checklist window.",
  },
  {
    title: "An Unholy Prophecy",
    slug: "/guides/unholy-prophecy",
    label: "Jianghu Legacy",
    icon: "🔮",
    color: "text-purple-300",
    size: "small",
    description: "Jianghu Legacy 07 at Martial Temple: rooftop fire arrows, Meridian Touch puzzles, spike traps, and Shi Zhen boss fight.",
  },
  {
    title: "Woven with Malice",
    slug: "/guides/woven-with-malice",
    label: "Encounter",
    icon: "🧶",
    color: "text-emerald-300",
    size: "small",
    description: "Lost Chapter route with time gates, trap setup, bamboo trail, and bug fixes.",
  },
  {
    title: "Mist-Shrouded Prison",
    slug: "/guides/mist-shrouded-prison",
    label: "Tomb",
    icon: "🧭",
    color: "text-cyan-300",
    size: "small",
    description: "Mistveil Forest tomb: three-loop route with six chests, final treasure, and spawn fixes.",
  },
  {
    title: "Qingzhou Eastern Peak",
    slug: "/guides/qingzhou",
    label: "Version 2.3",
    icon: "🏔️",
    color: "text-teal-300",
    size: "large",
    description: "Unlock Qingzhou – Eastern Peak, then the official October 29 Penglai batch: Mount Tai Blizzard, Cast in Currents, and Spirit of the Grove.",
  },
  {
    title: "Mount Penglai",
    slug: "/guides/penglai",
    label: "Oct 29",
    icon: "🌫️",
    color: "text-teal-200",
    size: "medium",
    description: "How to explore Mount Penglai after the October 29 opening. Official framing only; Journal steps still pending.",
  },
  {
    title: "Mount Tai Blizzard",
    slug: "/guides/mount-tai-blizzard",
    label: "Campaign",
    icon: "❄️",
    color: "text-sky-200",
    size: "medium",
    description: "Closed-circle detective Campaign: Gong-Note Zither, Case Room, and Reverse. No culprit walkthrough.",
  },
  {
    title: "Cast in Currents",
    slug: "/guides/cast-in-currents",
    label: "Jianghu Legacy",
    icon: "🌊",
    color: "text-cyan-200",
    size: "small",
    description: "Jianghu Legacy dreamscape with Zheng Sheng. Not Spirits of the Lake.",
  },
  {
    title: "Spirit of the Grove",
    slug: "/guides/spirit-of-the-grove",
    label: "Exploration",
    icon: "🪞",
    color: "text-violet-200",
    size: "small",
    description: "Light-horror Inkbound hall: looping corridors and a bronze mirror. Not Spirits of the Lake.",
  },
  {
    title: "Warehouse & Mount Sack",
    slug: "/guides/warehouse",
    label: "Lv. 20",
    icon: "📦",
    color: "text-amber-200",
    size: "small",
    description: "Level 20 storage and Mount Sack. Not the Zhao Feiyan warehouse key quest.",
  },
  {
    title: "Qinchuan Guide Hub",
    slug: "/guides/qinchuan",
    label: "Rising",
    icon: "🏔️",
    color: "text-emerald-300",
    size: "medium",
    description: "Qinchuan Path hub: unlocks, Sunken City Lake, Travel Permit, To Friends to the End, and exploration priorities.",
  },
  {
    title: "Jiangnan & Hangzhou Map",
    slug: "/guides/jiangnan-hangzhou",
    label: "Global · Level 32",
    icon: "🌧️",
    color: "text-cyan-300",
    size: "large",
    description: "Unlock Hangzhou, switch the official map to Jiangnan and choose a Blood and Silk campaign mode.",
  },
  {
    title: "Game of Fates",
    slug: "/guides/game-of-fates",
    label: "Level 10 · 5–15",
    icon: "🎭",
    color: "text-amber-300",
    size: "medium",
    description: "Unlock Game of Fates, check your group size for custom rooms and learn how factions, meetings and advanced roles work.",
  },
  {
    title: "Imperial Decree",
    slug: "/guides/imperial-decree",
    label: "Breakout",
    icon: "📜",
    color: "text-amber-300",
    size: "medium",
    description: "Imperial Palace activity guide: unlock location, Finance S answer meanings, rewards, and blockers.",
  },
  {
    title: "Sunken City Lake",
    slug: "/guides/sunken-city-lake",
    label: "Breakout",
    icon: "🌊",
    color: "text-cyan-300",
    size: "small",
    description: "Breakout quest query: Qinchuan painter chain, unlock blockers, and quick route notes.",
  },
  {
    title: "To Friends, to the End",
    slug: "/guides/to-friends-to-the-end",
    label: "Breakout",
    icon: "🎨",
    color: "text-amber-300",
    size: "small",
    description: "Qinchuan Worldly Affairs walkthrough bridge for Sunken City Lake and painter quest blockers.",
  },
  {
    title: "Travel Permit",
    slug: "/guides/travel-permit",
    label: "Puzzle",
    icon: "🧾",
    color: "text-sky-300",
    size: "small",
    description: "The People's Wish permit form: identity details, waiter delivery, and common stuck steps.",
  },
  {
    title: "Verdant Flute",
    slug: "/guides/verdant-flute",
    label: "Mystic",
    icon: "🎶",
    color: "text-emerald-300",
    size: "small",
    description: "Verdant Flute / Flute of the Tides query guide: start area, unlock logic, and mystic skill notes.",
  },
  {
    title: "Mistveil City (Unlock)",
    slug: "/guides/mistveil-city",
    label: "Region",
    icon: "🏙️",
    color: "text-cyan-300",
    size: "small",
    description:
      "Historical unlock timeline, current prerequisites, route checks, Ephemeral Blight, and blocker recovery.",
  },
  {
    title: "One Leaf, One Life",
    slug: "/guides/one-leaf-one-life",
    label: "Lost Chapter",
    icon: "🍂",
    color: "text-amber-300",
    size: "medium",
    description: "Kaifeng questline with white-leaf side stories, puzzle answers, and Gold Leaf epilogue rewards.",
  },
  {
    title: "Gift of Gab",
    slug: "/guides/gift-of-gab",
    label: "Dialogue",
    icon: "💬",
    color: "text-amber-300",
    size: "medium",
    description: "Master rhetoric duels and persuasion tactics using dialogue cards.",
  },
  {
    title: "Qin Caiwei Friendship",
    slug: "/guides/qin-caiwei",
    label: "AI Chat",
    icon: "🤝",
    color: "text-emerald-300",
    size: "small",
    description: "Stop her dialogue loop with bracketed actions and clear farewells.",
  },
  {
    title: "Murong Yuan Adoptive Father",
    slug: "/guides/murong-yuan-adoptive-father",
    label: "Quiz / Lore",
    icon: "🎯",
    color: "text-amber-300",
    size: "small",
    description: "Fast quiz answer (Li Jun) + story context (Murong Yanzhao) with name-variant cheat sheet.",
  },
  {
    title: "Purple Star Catastrophe (Quiz Answer)",
    slug: "/guides/who-is-destined-to-face-the-purple-star-catastrophe",
    label: "Quiz / Lore",
    icon: "🟣",
    color: "text-purple-300",
    size: "small",
    description: "Daily Prize Quiz: “Who is destined to face the Purple Star catastrophe?” Answer: The Zhao Brothers.",
  },
  {
    title: "Which Faction Controls Ghost Revelry Hall?",
    slug: "/guides/which-faction-controls-ghost-revelry-hall",
    label: "Quest / Location",
    icon: "👻",
    color: "text-emerald-300",
    size: "small",
    description: "Fast answer: no joinable faction — gangs + haunted forces. Unbound Cavern route with screenshots.",
  },
  {
    title: "Find Officer Nan",
    slug: "/guides/find-officer-nan",
    label: "Quest / NPC",
    icon: "🕵️",
    color: "text-sky-300",
    size: "small",
    description: "The Gilded Chase: Officer Nan at the Harvestfall docks + Mirage Boat location.",
  },
  {
    title: "Free Morph Mystic",
    slug: "/guides/free-morph",
    label: "Mystic",
    icon: "🌀",
    color: "text-cyan-300",
    size: "small",
    description: "Unlock and upgrade Free Morph juggle skill; costs, cooldown, tier bonuses.",
  },
  {
    title: "Items Index",
    slug: "/guides/items",
    label: "Supplies",
    icon: "🎒",
    color: "text-pink-300",
    size: "small",
    description: "Tabbed categories of key materials, consumables, and curios.",
  },
  {
    title: "Cosmetics & Appearance",
    slug: "/guides/cosmetics",
    label: "Customization",
    icon: "✨",
    color: "text-rose-300",
    size: "small",
    description: "Appearance sets, hairstyles, and cosmetics inspired by Mohist legends.",
  },
  {
    title: "The Great Faceologist",
    slug: "/guides/the-great-faceologist",
    label: "Event",
    icon: "🎭",
    color: "text-emerald-300",
    size: "small",
    description:
      "Where Winds Meet The Great Faceologist (Dec 2025): correct Edit Face uploads, event tag, daily cap, rewards, and fixes.",
  },
  {
    title: "Flicker of Faces (Appearance)",
    slug: "/guides/flicker-of-faces",
    label: "Cosmetics",
    icon: "🧧",
    color: "text-rose-300",
    size: "small",
    description:
      "Flicker of Faces shop appearance (Dec 2025): preview images, price, listing time, and voucher stacking (10% × up to 5).",
  },
  {
    title: "Heaven’s Threshold & Cloudstair",
    slug: "/guides/heavens-threshold-cloudstair",
    label: "Server Unlock",
    icon: "☁️",
    color: "text-sky-300",
    size: "medium",
    description: "Cloudtop Ascent Foundation, Mountain Express, Work Merit, server progress, and locked-area fixes.",
  },
  {
    title: "Evershift Labyrinth",
    slug: "/guides/evershift-labyrinth",
    label: "Puzzle",
    icon: "⚙️",
    color: "text-amber-300",
    size: "medium",
    description: "Rotating-block solution: lever, timed jump, golden bird, objective confirmation, and blocker fixes.",
  },
  {
    title: "Hidden Mountain Unlock Guide",
    slug: "/guides/hidden-mountain",
    label: "Version 2.1",
    icon: "🏔️",
    color: "text-violet-300",
    size: "medium",
    description: "Unlock route, official trailer, region scope, Cloudstair, water rails, and the latest developer-letter changes.",
  },
  {
    title: "Character Creation Codes",
    slug: "/guides/character-creation-codes",
    label: "Text + QR",
    icon: "🎭",
    color: "text-rose-300",
    size: "medium",
    description: "Import face presets with visual menu steps, cosmetic limits, and code troubleshooting.",
  },
  {
    title: "Commerce Coins",
    slug: "/guides/commerce-coins",
    label: "Trade Guide",
    icon: "🪙",
    color: "text-amber-300",
    size: "medium",
    description: "A safer cross-world trading loop, uses, live-market checks, and a video walkthrough.",
  },
  {
    title: "Drunken Fist Unlock",
    slug: "/guides/drunken-fist",
    label: "Version 2.1.3",
    icon: "🍶",
    color: "text-amber-300",
    size: "medium",
    description: "Skystrike Gauntlets, Riven Twinblades, and four Draught Inner Ways from the September 3 path.",
  },
  {
    title: "Reflection Temple",
    slug: "/guides/reflection-temple",
    label: "Event guide",
    icon: "🕯️",
    color: "text-violet-300",
    size: "medium",
    description: "Ghost Month stage guide with taboos, offerings and the September closure notice. Check current access in the game.",
  },
  {
    title: "Mystic Arts Unlock List",
    slug: "/guides/mystic-arts",
    label: "Systems",
    icon: "✨",
    color: "text-sky-300",
    size: "medium",
    description: "Equip slots, Talent-track expansions, and the mystic arts players actually search for.",
  },
  {
    title: "How to Fly",
    slug: "/guides/how-to-fly",
    label: "Movement",
    icon: "🪶",
    color: "text-cyan-300",
    size: "small",
    description: "Afterglow quest, Meteor Flight, and the Qinghe Exploration Level 4 Afterglow Pendant.",
  },
  {
    title: "Inner Ways",
    slug: "/guides/inner-ways",
    label: "Passives",
    icon: "📿",
    color: "text-emerald-300",
    size: "small",
    description: "Four-slot rules plus Eonpour, Skyspeak, Mistwing, and Volutefit.",
  },
  {
    title: "Gauntlets (Mohist Shop)",
    slug: "/guides/gauntlets",
    label: "Version 2.0",
    icon: "🥊",
    color: "text-orange-300",
    size: "small",
    description: "Buy Bamboocut - Kite from Mohist Hill without joining. Not the Drunken Fist gauntlets.",
  },
  {
    title: "Mohist Hill",
    slug: "/guides/mohist-hill",
    label: "Sect",
    icon: "⚙️",
    color: "text-slate-300",
    size: "small",
    description: "Construction sect, shop-without-join, and Cloudstair hub inside Hidden Mountain.",
  },
  {
    title: "Divinecraft Dungeons",
    slug: "/guides/divinecraft-dungeons",
    label: "Exploration",
    icon: "🏯",
    color: "text-amber-200",
    size: "medium",
    description: "Puzzle cavern loop, Qinghe cluster, plus Phasecycle and Zenithstride in Hidden Mountain.",
  },
  {
    title: "Phasecycle",
    slug: "/guides/phasecycle",
    label: "Dungeon",
    icon: "🔄",
    color: "text-cyan-200",
    size: "small",
    description: "Northwest Hidden Mountain Divinecraft entrance and chest-loop logic.",
  },
  {
    title: "Zenithstride & Zenithmaze",
    slug: "/guides/zenithstride",
    label: "Dungeon",
    icon: "☁️",
    color: "text-sky-200",
    size: "small",
    description: "Heaven’s Threshold Divinecraft pair after Cloudstair completes.",
  },
  {
    title: "Ephemeral Glory",
    slug: "/guides/ephemeral-glory",
    label: "Puzzle",
    icon: "🐦",
    color: "text-teal-300",
    size: "medium",
    description: "Mechanical bird puzzles: Celestial Seize, chain power, Chen Hour start.",
  },
  {
    title: "Mirkvale",
    slug: "/guides/mirkvale",
    label: "Campaign",
    icon: "🔔",
    color: "text-rose-300",
    size: "small",
    description: "West of Heaven’s Threshold after Cloudstair, with the Bell Toller fight.",
  },
  {
    title: "Friends From Afar Version 2.3",
    slug: "/guides/patch-notes",
    label: "Latest Update",
    icon: "🌊",
    color: "text-teal-300",
    size: "wide",
    description:
      "Qingzhou – Eastern Peak, Silkbind – Wings, Inkbound Order, October 25 appearances, and the October 29 Penglai / Mount Tai Blizzard watch.",
  },
  {
    title: "Clouded Revelation Version 2.1.3",
    slug: "/guides/clouded-revelation",
    label: "History",
    icon: "☁️",
    color: "text-sky-300",
    size: "wide",
    description:
      "September 3 Drunken Fist and Reflection Temple on top of the August 20 quest, umbrella, Arena, and Homestead fixes.",
  },
  {
    title: "WWM redeem codes",
    slug: "/guides/codes",
    label: "Free Rewards",
    icon: "🎁",
    color: "text-yellow-400",
    size: "small",
    description: "Find the Hutuo code, check its source and see how to redeem it.",
  },
  {
    title: "Free Outfits",
    slug: "/guides/free-outfits",
    label: "Cosmetics",
    icon: "🪡",
    color: "text-amber-400",
    size: "small",
    description:
      "Zero-cost routes to unlock free outfits, accessories, and hairstyles via events, quests, and codes.",
  },
  {
    title: "NPC List (Old Friends)",
    slug: "/guides/npc-list",
    label: "AI Chat",
    icon: "📜",
    color: "text-emerald-300",
    size: "small",
    description: "NPC locations, rewards, and AI Chat tips with a map preview.",
  },
  {
    title: "Boss Guides",
    slug: "/guides/bosses",
    label: "Encounters",
    icon: "👹",
    color: "text-purple-400",
    size: "small",
    description: "Mechanics and strategies for major bosses.",
  },
  {
    title: "Endgame Guide",
    slug: "/guides/endgame",
    label: "Progression",
    icon: "🏔️",
    color: "text-cyan-400",
    size: "wide", // 横向宽卡片
    description:
      "Master the post-story content. Farming routes, stat optimization, and mystic arts.",
  },
];

export default function GuidesPage() {
  return (
    <div className="min-h-screen bg-ink-wash pb-20">
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[400px] w-full overflow-hidden">
        <div className="absolute inset-0">
          <CdnImage
            src="/background/bg2.webp"
            alt="Where Winds Meet guides background art"
            fill
            className="object-cover object-center opacity-50"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/30 via-slate-950/60 to-slate-950" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-transparent to-slate-950/80" />
        </div>

        <div className="relative z-30 flex h-full flex-col justify-center px-6 sm:px-12 lg:w-2/3">
          <h1 className="text-balance text-5xl font-bold tracking-tight text-slate-50 sm:text-6xl lg:text-7xl font-serif">
            Wanderer&apos;s <span className="text-ink-gold">Library</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-200/90 text-shadow-sm font-sans border-l-2 border-emerald-500/50 pl-4">
            Your companion for the journey through Jianghu. From basic movements to grandmaster techniques, find your path here.
          </p>
          <Link
            href="/guides/imperial-decree"
            className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/60 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-200 transition hover:border-emerald-300/80 hover:text-emerald-100"
          >
            Trending: Imperial Decree Finance S answers
          </Link>
          <Link
            href="/news#organic-search-watch"
            className="mt-3 inline-flex w-fit items-center gap-2 rounded-full border border-amber-400/60 bg-amber-500/10 px-4 py-2 text-sm font-semibold text-amber-100 transition hover:border-amber-300/80 hover:text-amber-50"
          >
            News: future draw previews and update watch
          </Link>
          <Link
            href="/guides/patch-notes"
            className="mt-3 inline-flex w-fit items-center gap-2 rounded-full border border-red-400/60 bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-100 transition hover:border-red-300/80 hover:text-red-50"
          >
              Version 2.3 patch notes / Oct 29 Penglai
          </Link>
          <Link
            href="/guides/hutuo"
            className="mt-3 inline-flex w-fit items-center gap-2 rounded-full border border-amber-400/60 bg-amber-500/10 px-4 py-2 text-sm font-semibold text-amber-100 transition hover:border-amber-300/80 hover:text-amber-50"
          >
              Announced: Hutuo, November 13 UTC (not live)
          </Link>
          <Link
            href="/guides/qingzhou"
            className="mt-3 inline-flex w-fit items-center gap-2 rounded-full border border-teal-400/60 bg-teal-500/10 px-4 py-2 text-sm font-semibold text-teal-100 transition hover:border-teal-300/80 hover:text-teal-50"
          >
              Qingzhou · Penglai is live
          </Link>
          <Link
            href="/guides/weapons/tier-list"
            className="mt-3 inline-flex w-fit items-center gap-2 rounded-full border border-blue-400/60 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-100 transition hover:border-blue-300/80 hover:text-blue-50"
          >
              🗡️ Weapon evidence and build checks
          </Link>
        </div>

        {/* Decorative Vertical Text */}
        <div className="absolute right-12 top-1/2 -translate-y-1/2 hidden text-vertical text-6xl font-bold text-slate-50/5 lg:block font-serif select-none">
          武林秘籍
        </div>
      </section>

      {/* Bento Grid Section */}
      <div className="mx-auto max-w-7xl px-6 sm:px-8 relative z-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 auto-rows-[180px]">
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
              {/* Background Decoration */}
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
                  <span>Read Guide</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer Note */}
      <div className="mx-auto max-w-3xl text-center mt-20 px-6">
        <div className="divider-ink mb-8" />
        <p className="text-slate-400 font-serif italic">
          &ldquo;The journey of a thousand miles begins with a single step.&rdquo;
        </p>
      </div>
    </div>
  );
}
