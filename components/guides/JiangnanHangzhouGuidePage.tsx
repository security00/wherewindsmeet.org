import Image from "next/image";
import Link from "next/link";
import { HomeHubBacklink } from "@/components/HomeHubBacklink";
import { LiteYouTubeEmbed } from "@/components/LiteYouTubeEmbed";
import { buildLocalizedPath } from "@/i18n/routing.mjs";
import { JIANGNAN_UPDATE_DATE, jiangnanSources } from "@/lib/jiangnan-update";

type Locale = "en" | "vi" | "de";

type GuideCopy = {
  language: Locale;
  inLanguage: "en-US" | "vi-VN" | "de-DE";
  eyebrow: string;
  title: string;
  intro: string;
  statusTitle: string;
  statuses: [string, string, string][];
  evidenceTitle: string;
  evidence: string[];
  showcaseTitle: string;
  showcaseNote: string;
  communityVideosTitle: string;
  communityVideosNote: string;
  showcaseEyebrow: string;
  showcaseLink: string;
  mapTitle: string;
  mapBody: string;
  mapPoints: string[];
  campaignTitle: string;
  campaignBody: string;
  faqTitle: string;
  faq: [string, string][];
  related: string;
  sources: string;
  openDiagram: string;
  diagramAlt: string;
  diagramCaption: string;
  cnLaunchLink: string;
  regionPreviewLink: string;
  communitySourceLink: (author: string) => string;
  officialPostLink: string;
  patch: string;
  notice: string;
  mapCheck: string;
  officialMapLink: string;
  compareMapsLink: string;
  globalNewsLink: string;
  relatedHiddenMountain: string;
  relatedQinchuan: string;
  relatedUpdates: string;
  sourcesNote: string;
};

const baseUrl = "https://wherewindsmeet.org";
const cnLaunchUrl = "https://www.yysls.cn/news/official/20260629/37780_1305936.html";
const cnPreviewUrl = "https://www.yysls.cn/news/official/20260522/37780_1301228.html";
const cnVideoUrl = "https://www.yysls.cn/news/official/20260630/37780_1306022.html";
const officialMapUrl = "https://www.wherewindsmeetgame.com/map/en/";
const showcaseBvid = "BV1RP7g6wEYt";
const showcaseUrl = `https://www.bilibili.com/video/${showcaseBvid}/`;
const communityVideos = [
  {
    videoId: "0eiyH697f8M",
    title: "Where Winds Meet #177 | Jiangnan New Region - Full Map Exploration",
    author: "Drvisage Nguyen",
    purpose: {
      en: "Long-form map exploration for players who want to see how the first Jiangnan release connects in practice.",
      vi: "Video khám phá dài giúp người chơi xem các khu vực trong bản phát hành Jiangnan đầu tiên kết nối với nhau như thế nào.",
      de: "Eine ausführliche Kartenerkundung, die zeigt, wie die Gebiete der ersten Jiangnan-Veröffentlichung praktisch zusammenhängen.",
    },
  },
  {
    videoId: "zY1zZQMqYd8",
    title: "Where Winds Meet — Relaxing Walk in the New Jiangnan Region (Hangzhou) | 4K 60FPS No HUD",
    author: "RoamPixel",
    purpose: {
      en: "A clean, no-HUD Hangzhou walk that shows streets, waterways, scale, lighting, and atmosphere without guide overlays.",
      vi: "Chuyến đi bộ Hangzhou không HUD, cho thấy đường phố, kênh rạch, quy mô, ánh sáng và không khí mà không bị lớp hướng dẫn che khuất.",
      de: "Ein ruhiger Hangzhou-Rundgang ohne HUD, der Straßen, Wasserwege, Maßstab, Licht und Atmosphäre ohne Guide-Einblendungen zeigt.",
    },
  },
  {
    videoId: "OwTmLRNcPoI",
    title: "Jiangnan New Map: Virtual Tour of Hangzhou (CN Server Livestream Replay)",
    author: "桃苒小桃花",
    purpose: {
      en: "A 4-hour 42-minute CN-server livestream replay for viewers who want extended, real-play context: travel routes, exploration pacing, encounters, and the lived-in feel of Hangzhou beyond a short trailer.",
      vi: "Bản phát lại livestream máy chủ CN dài 4 giờ 42 phút, phù hợp để xem tuyến di chuyển, nhịp khám phá, các cuộc chạm trán và trải nghiệm Hangzhou thực tế ngoài trailer ngắn.",
      de: "Eine 4 Stunden 42 Minuten lange CN-Server-Livestream-Aufzeichnung mit ausführlichen Reiserouten, Erkundungstempo, Begegnungen und einem realistischen Eindruck von Hangzhou jenseits kurzer Trailer.",
    },
  },
];

const copy = {
  en: {
    language: "en",
    inLanguage: "en-US",
    eyebrow: "Where Winds Meet · Global 2.5.2 · December 25, 2026",
    title: "How to unlock Jiangnan and find Hangzhou on the map",
    intro: "Start in Qinghe. At level 32, check your main story progress before looking for a boat or a map marker. The quest that takes you to Hangzhou is A View Once Known.",
    statusTitle: "How do I get to Jiangnan?",
    statuses: [
      ["1 · Character", "Reach level 32", "Check your character level first. The region also has a story requirement."],
      ["2 · Qinghe", "For Whom Does He Return", "Finish this Qinghe main chapter. If the prologue is missing, check whether this chapter is complete."],
      ["3 · Memories of Jiangnan", "A View Once Known", "Accept this prologue and follow its objectives into Jiangnan. Finishing it also rewards the Spring’s Bounty accessory."],
    ],
    evidenceTitle: "What to do after arriving in Hangzhou",
    evidence: [
      "Finish A View Once Known to open these two side quests. Your choices can change their endings.",
      "A Case Most Curious — search Lord Yushan’s residence in Hangzhou.",
      "Beneath the Same Moon — start at the bridgehead on Spring Breeze Lane.",
      "Chen Zixi — follow the questline to Chen Manor after unlocking Hangzhou for the world boss encounter.",
    ],
    showcaseTitle: "Wind and Water Rise: the official Jiangnan version showcase",
    showcaseNote: "The June 23 preview shows the China server release. For global entry requirements, use the December update above.",
    communityVideosTitle: "Jiangnan map tours from players",
    communityVideosNote: "These are third-party gameplay videos, selected because they add map coverage rather than repeating the official trailer. Load only the view you need.",
    showcaseEyebrow: "Official version showcase · June 23, 2026",
    showcaseLink: "View the official source on Bilibili ↗",
    mapTitle: "Where is the Jiangnan interactive map?",
    mapBody: "Open the official English map, click the current region name above Exploration and select Jiangnan. The link can open on another region. Check for West Lake or Chen Manor before planning a route.",
    mapPoints: [
      "Travel: select Boundary Stone to plan a starting point near your destination.",
      "Exploration: try Treasure Chest or Oddity separately to reduce clutter. Use Hidden Path to look for other ways through.",
    ],
    campaignTitle: "Blood and Silk — which mode should I choose?",
    campaignBody: "This campaign follows young Chen Zixi across six connected areas around West Lake. Choose Guided Mode for clear milestones and more forgiving fights. You can still leave the route for hidden rewards. Pick Trailblazing Mode if you prefer finding your own way. The update overview calls the options Guidance and Exploration.",
    faqTitle: "Jiangnan FAQ",
    faq: [
      ["Is Blood and Silk required to reach Hangzhou?", "The official regional requirements list level 32 and the Qinghe chapter. A View Once Known takes you there. Blood and Silk is a separate campaign."],
      ["Is all of Jiangnan open?", "Hangzhou opened first on Global on December 25, 2026. The publisher plans to expand the region in stages. A marker on a map alone does not establish that an area is accessible."],
      ["Why do some guides say June 26?", "June 26, 2026 was the China server opening. The June showcase covers that release."],
      ["How long is Blood and Silk?", "The developers estimate roughly 15 hours. Optional paths and combat pace can change your time."],
    ],
    related: "Keep exploring",
    sources: "Primary sources and map checks",
    openDiagram: "Open full diagram",
    diagramAlt: "On the Jiangnan map, West Lake lies left of Spring Breeze Lane. The lane is below Hundredfold Fair. Chen Manor sits lower, between the lake and the lane.",
    diagramCaption: "Hangzhou landmark sketch · Not to scale",
    cnLaunchLink: "CN launch announcement ↗",
    regionPreviewLink: "Official region preview ↗",
    communitySourceLink: (author: string) => `Open ${author} source ↗`,
    officialPostLink: "View the original official post ↗",
    patch: "Jiangnan events and patch notes",
    notice: "Official global update",
    mapCheck: "English map checked",
    officialMapLink: "Open official Global map ↗",
    compareMapsLink: "Compare interactive maps →",
    globalNewsLink: "Developer article (story spoilers)",
    relatedHiddenMountain: "Hidden Mountain →",
    relatedQinchuan: "Qinchuan guide (English) →",
    relatedUpdates: "Update tracker →",
    sourcesNote: "The global instructions use the English publisher notes and map. The June videos and announcements cover the China server.",
  },
  vi: {
    language: "vi",
    inLanguage: "vi-VN",
    eyebrow: "Where Winds Meet · Bản quốc tế 2.5.2 · 25/12/2026",
    title: "Cách mở Giang Nam và tìm Hàng Châu trên bản đồ",
    intro: "Để vào Hàng Châu (Hangzhou), hãy kiểm tra tiến độ cốt truyện ở Thanh Hà khi đạt cấp 32. Nhiệm vụ dẫn bạn đến Giang Nam (Jiangnan) là A View Once Known. Tên nhiệm vụ dưới đây theo bản tiếng Anh.",
    statusTitle: "Mở Giang Nam bằng cách nào?",
    statuses: [
      ["1 · Nhân vật", "Đạt cấp 32", "Ngoài cấp nhân vật, bạn còn cần hoàn thành một chương cốt truyện."],
      ["2 · Thanh Hà (Qinghe)", "For Whom Does He Return", "Hoàn thành chương chính này ở Thanh Hà. Nếu chưa thấy phần mở đầu của Giang Nam, hãy kiểm tra lại tiến độ chương này."],
      ["3 · Memories of Jiangnan", "A View Once Known", "Nhận nhiệm vụ mở đầu này và đi theo chỉ dẫn để vào Giang Nam. Hoàn thành nhiệm vụ để nhận phụ kiện Spring’s Bounty."],
    ],
    evidenceTitle: "Đến Hàng Châu rồi nên làm gì?",
    evidence: [
      "Hoàn thành A View Once Known để mở hai nhiệm vụ phụ. Lựa chọn của bạn có thể thay đổi kết cục.",
      "A Case Most Curious — tìm manh mối tại dinh thự của Lord Yushan ở Hàng Châu.",
      "Beneath the Same Moon — đến đầu cầu ở Spring Breeze Lane.",
      "Chen Zixi — sau khi mở Hàng Châu, theo tuyến nhiệm vụ đến Chen Manor để gặp boss thế giới.",
    ],
    showcaseTitle: "Phong sinh thủy khởi: video giới thiệu phiên bản Jiangnan chính thức",
    showcaseNote: "Video ngày 23/06 giới thiệu bản Trung Quốc. Điều kiện mở vùng trên bản quốc tế nằm trong thông báo tháng 12 ở trên.",
    communityVideosTitle: "Video khám phá bản đồ Jiangnan từ người chơi",
    communityVideosNote: "Đây là video gameplay bên thứ ba được chọn vì bổ sung góc nhìn bản đồ, không chỉ đăng lại trailer. Trình phát chỉ tải sau khi bạn nhấn.",
    showcaseEyebrow: "Video giới thiệu phiên bản chính thức · 23/06/2026",
    showcaseLink: "Xem nguồn chính thức trên Bilibili ↗",
    mapTitle: "Bản đồ tương tác Giang Nam ở đâu?",
    mapBody: "Mở bản đồ chính thức bằng tiếng Anh, nhấn tên vùng phía trên mục Exploration rồi chọn Jiangnan. Liên kết có thể mở một vùng khác. Hãy tìm West Lake (Tây Hồ) hoặc Chen Manor để kiểm tra.",
    mapPoints: [
      "Di chuyển: bật Boundary Stone để chọn điểm xuất phát gần nơi muốn đến.",
      "Khám phá: bật từng bộ lọc Treasure Chest hoặc Oddity để dễ nhìn. Dùng Hidden Path để tìm lối đi ẩn.",
    ],
    campaignTitle: "Nên chọn chế độ nào trong Blood and Silk?",
    campaignBody: "Bạn sẽ vào vai Chen Zixi thời trẻ qua sáu khu vực nối liền quanh Tây Hồ. Chọn Guided Mode nếu muốn có chỉ dẫn và các trận đánh dễ hơn. Bạn vẫn có thể đi đường vòng để tìm phần thưởng ẩn. Chọn Trailblazing Mode nếu thích tự tìm đường. Bản tổng quan cập nhật gọi hai chế độ là Guidance và Exploration.",
    faqTitle: "Câu hỏi thường gặp về Giang Nam",
    faq: [
      ["Có cần hoàn thành Blood and Silk để vào Hàng Châu không?", "Điều kiện chính thức để mở vùng là cấp 32 và chương chính ở Thanh Hà. A View Once Known đưa bạn vào vùng mới. Blood and Silk là chiến dịch riêng."],
      ["Giang Nam đã mở toàn bộ chưa?", "Hàng Châu là khu vực đầu tiên mở trên bản quốc tế ngày 25/12/2026. Các khu vực khác sẽ mở dần. Có dấu trên bản đồ chưa chắc đã vào được."],
      ["Vì sao có hướng dẫn ghi ngày 26/6?", "Ngày 26/06/2026 là thời điểm mở trên máy chủ Trung Quốc. Video giới thiệu tháng 6 thuộc đợt ra mắt đó."],
      ["Chơi Blood and Silk mất bao lâu?", "Nhà phát triển ước tính khoảng 15 giờ. Thời lượng thực tế tùy vào nhịp chiến đấu và các lối đi phụ bạn khám phá."],
    ],
    related: "Xem tiếp",
    sources: "Nguồn chính thức và kiểm tra bản đồ",
    openDiagram: "Mở sơ đồ kích thước đầy đủ",
    diagramAlt: "Trên bản đồ Giang Nam, Tây Hồ (West Lake) nằm bên trái Spring Breeze Lane. Con phố này ở dưới Hundredfold Fair. Chen Manor nằm thấp hơn, giữa hồ và phố.",
    diagramCaption: "Sơ đồ Hàng Châu · Không theo tỷ lệ",
    cnLaunchLink: "Thông báo mở CN ↗",
    regionPreviewLink: "Bản xem trước khu vực chính thức ↗",
    communitySourceLink: (author: string) => `Mở nguồn của ${author} ↗`,
    officialPostLink: "Xem bài đăng chính thức gốc ↗",
    patch: "Sự kiện và ghi chú cập nhật Giang Nam",
    notice: "Thông báo bản quốc tế",
    mapCheck: "Ngày kiểm tra bản đồ tiếng Anh",
    officialMapLink: "Mở bản đồ Global chính thức ↗",
    compareMapsLink: "So sánh bản đồ tương tác →",
    globalNewsLink: "Bài viết của đội phát triển (có tiết lộ cốt truyện)",
    relatedHiddenMountain: "Hidden Mountain →",
    relatedQinchuan: "Hướng dẫn Qinchuan (tiếng Anh) →",
    relatedUpdates: "Theo dõi cập nhật →",
    sourcesNote: "Hướng dẫn dựa trên thông báo và bản đồ tiếng Anh của nhà phát hành. Video và tin tháng 6 thuộc máy chủ Trung Quốc.",
  },
  de: {
    language: "de",
    inLanguage: "de-DE",
    eyebrow: "Where Winds Meet · Globale Version 2.5.2 · 25. Dezember 2026",
    title: "Jiangnan freischalten und Hangzhou auf der Karte finden",
    intro: "Prüfe ab Stufe 32 zuerst deinen Fortschritt in Qinghe. Die Quest A View Once Known führt dich nach Hangzhou. Die folgenden Namen entsprechen der englischen Spielversion.",
    statusTitle: "Wie komme ich nach Jiangnan?",
    statuses: [
      ["1 · Charakter", "Stufe 32 erreichen", "Neben der Charakterstufe zählt auch der Fortschritt in der Hauptgeschichte."],
      ["2 · Qinghe", "For Whom Does He Return", "Schließe dieses Hauptkapitel in Qinghe ab. Fehlt der Prolog, prüfe zuerst, ob das Kapitel abgeschlossen ist."],
      ["3 · Memories of Jiangnan", "A View Once Known", "Nimm den Prolog an und folge den Questzielen nach Jiangnan. Zum Abschluss erhältst du das Accessoire Spring’s Bounty."],
    ],
    evidenceTitle: "Was lohnt sich nach der Ankunft in Hangzhou?",
    evidence: [
      "Schließe A View Once Known ab, um zwei Nebenquests freizuschalten. Deine Entscheidungen können den Ausgang verändern.",
      "A Case Most Curious — durchsuche das Anwesen von Lord Yushan in Hangzhou.",
      "Beneath the Same Moon — gehe zum Brückenkopf in der Spring Breeze Lane.",
      "Chen Zixi — folge nach der Freischaltung von Hangzhou der Questreihe zum Chen Manor, um den Weltboss herauszufordern.",
    ],
    showcaseTitle: "Wind und Wasser steigen: offizielle Jiangnan-Versionsschau",
    showcaseNote: "Die Vorschau vom 23. Juni zeigt die chinesische Version. Die Bedingungen für den globalen Start stehen in der Dezember-Ankündigung oben.",
    communityVideosTitle: "Jiangnan-Kartentouren von Spielern",
    communityVideosNote: "Diese Drittanbieter-Gameplayvideos ergänzen die offizielle Vorschau um echte Kartenrundgänge. Der Player lädt erst nach dem Klick.",
    showcaseEyebrow: "Offizielle Versionsschau · 23. Juni 2026",
    showcaseLink: "Offizielle Quelle auf Bilibili ansehen ↗",
    mapTitle: "Wo finde ich die interaktive Jiangnan-Karte?",
    mapBody: "Öffne die offizielle englische Karte. Klicke über Exploration auf den aktuellen Gebietsnamen und wähle Jiangnan. Der Link kann zunächst eine andere Region zeigen. Suche zur Orientierung nach West Lake oder Chen Manor.",
    mapPoints: [
      "Reise: Aktiviere Boundary Stone, um einen Startpunkt nahe deinem Ziel zu finden.",
      "Erkundung: Blende Treasure Chest und Oddity einzeln ein, damit die Karte übersichtlich bleibt. Hidden Path zeigt versteckte Wege.",
    ],
    campaignTitle: "Welcher Modus passt zu mir in Blood and Silk?",
    campaignBody: "Als junger Chen Zixi erkundest du sechs verbundene Gebiete am Westsee. Der Guided Mode bietet Wegpunkte und einfachere Kämpfe. Du kannst jederzeit vom Weg abweichen und versteckte Belohnungen suchen. Im Trailblazing Mode findest du selbst deinen Weg. Die Update-Übersicht nennt die Optionen Guidance und Exploration.",
    faqTitle: "Häufige Fragen zu Jiangnan",
    faq: [
      ["Muss ich vor Hangzhou Blood and Silk spielen?", "Für die Region nennt der Anbieter Stufe 32 und das Hauptkapitel in Qinghe. A View Once Known führt dich dorthin. Blood and Silk ist eine eigene Kampagne."],
      ["Ist ganz Jiangnan zugänglich?", "Hangzhou öffnete weltweit am 25. Dezember 2026 als erstes Teilgebiet. Der Ausbau erfolgt schrittweise. Eine Kartenmarkierung allein garantiert keinen Zugang."],
      ["Warum nennen ältere Guides den 26. Juni?", "Der 26. Juni 2026 gilt für den chinesischen Server. Das Video vom Juni zeigt diesen Stand."],
      ["Wie lange dauert Blood and Silk?", "Das Team schätzt die Spielzeit auf rund 15 Stunden. Abstecher und das Kampftempo beeinflussen die tatsächliche Dauer."],
    ],
    related: "Weiterführende Seiten",
    sources: "Primärquellen und Kartenprüfung",
    openDiagram: "Skizze in voller Größe öffnen",
    diagramAlt: "Auf der Jiangnan-Karte liegt der Westsee (West Lake) links von Spring Breeze Lane. Die Gasse liegt unterhalb von Hundredfold Fair. Chen Manor liegt weiter unten zwischen See und Gasse.",
    diagramCaption: "Hangzhou im Überblick · Nicht maßstabsgetreu",
    cnLaunchLink: "CN-Startankündigung ↗",
    regionPreviewLink: "Offizielle Regionsvorschau ↗",
    communitySourceLink: (author: string) => `Quelle von ${author} öffnen ↗`,
    officialPostLink: "Ursprünglichen offiziellen Beitrag ansehen ↗",
    patch: "Events und Patchnotes für Jiangnan",
    notice: "Offizielle globale Patchnotes",
    mapCheck: "Englische Karte geprüft am",
    officialMapLink: "Offizielle Global-Karte öffnen ↗",
    compareMapsLink: "Interaktivkarten vergleichen →",
    globalNewsLink: "Entwicklerbericht (enthält Spoiler)",
    relatedHiddenMountain: "Hidden Mountain →",
    relatedQinchuan: "Qinchuan-Guide (Englisch) →",
    relatedUpdates: "Update-Tracker →",
    sourcesNote: "Die Anleitung folgt den englischen Mitteilungen und der offiziellen Karte. Die Videos und Meldungen vom Juni betreffen den chinesischen Server.",
  },
} satisfies Record<Locale, GuideCopy>;

export function JiangnanHangzhouGuidePage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const landmarks = `/guides/jiangnan-hangzhou/landmarks${locale === "en" ? "" : "-" + locale}.svg`;
  const localizedPath = (path: string) => buildLocalizedPath(path, locale) ?? path;
  const pageUrl = `${baseUrl}${localizedPath("/guides/jiangnan-hangzhou")}`;
  const siteIdentity = {
    "@type": "Organization",
    "@id": `${baseUrl}/#organization`,
    name: "Where Winds Meet Hub",
    url: baseUrl,
    logo: { "@type": "ImageObject", url: `${baseUrl}/favicon.ico` },
  };
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: t.title,
      datePublished: "2026-08-23",
      dateModified: JIANGNAN_UPDATE_DATE,
      mainEntityOfPage: pageUrl,
      image: [baseUrl + landmarks],
      author: siteIdentity,
      publisher: siteIdentity,
      inLanguage: t.inLanguage,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: t.faq.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
      inLanguage: t.inLanguage,
    },
  ];

  return (
    <article className="min-h-screen space-y-10 bg-ink-wash pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <HomeHubBacklink language={t.language} />

      <header className="overflow-hidden rounded-3xl border border-emerald-400/30 bg-slate-950/85 shadow-2xl shadow-emerald-950/30">
        <div className="bg-gradient-to-br from-emerald-900/40 via-slate-950 to-slate-900">
          <div className="relative p-5 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200">{t.eyebrow}</p>
            <h1 className="mt-3 max-w-5xl text-balance text-3xl font-bold text-white sm:text-5xl">{t.title}</h1>
            <p className="mt-5 max-w-4xl leading-7 text-slate-200">{t.intro}</p>
          </div>
        </div>
        <nav aria-label={t.title} className="flex flex-wrap gap-x-5 gap-y-3 px-5 py-4 text-sm font-semibold text-emerald-200 sm:px-10">
          <a className="underline" href="#unlock">{t.statusTitle}</a>
          <a className="underline" href="#jiangnan-map">{t.mapTitle}</a>
          <a className="underline" href="#blood-and-silk">Blood and Silk</a>
        </nav>
      </header>

      <section id="unlock" className="scroll-mt-24 rounded-3xl border border-amber-400/30 bg-amber-500/10 p-6 sm:p-8">
        <h2 className="text-3xl font-bold text-slate-50">{t.statusTitle}</h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {t.statuses.map(([name, status, detail], index) => (
            <div key={name} className="rounded-2xl border border-slate-700/80 bg-slate-950/75 p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{name}</p>
              <p className={`mt-2 text-xl font-bold ${index === 0 ? "text-emerald-300" : "text-amber-200"}`}>{status}</p>
              <p className="mt-3 text-sm leading-6 text-slate-300">{detail}</p>
            </div>
          ))}
        </div>
        <a href={jiangnanSources.overview} className="mt-5 inline-block text-sm text-emerald-200 underline">
          {t.notice} · 2.5.2 · <time dateTime="2026-12-25">2026-12-25</time> (EN)
        </a>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="rounded-3xl border border-slate-800 bg-slate-950/75 p-6 sm:p-8">
          <h2 className="text-3xl font-bold text-slate-50">{t.evidenceTitle}</h2>
          <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-300">
            {t.evidence.map((item) => <li key={item} className="flex gap-3"><span className="text-emerald-300">◆</span><span>{item}</span></li>)}
          </ul>
          <Link href={localizedPath("/guides/patch-notes") + "#version-2-5-2"} className="mt-5 inline-block font-semibold text-emerald-200 underline">{t.patch} →</Link>
        </div>
        <figure className="min-w-0 overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/75">
          <Image unoptimized loading="eager" src={landmarks} width={760} height={552} alt={t.diagramAlt} className="h-auto w-full" decoding="async" />
          <figcaption className="space-y-2 p-4 text-sm leading-6 text-slate-300">
            <p className="font-semibold text-amber-100">{t.diagramCaption}</p>
            <p aria-hidden="true">{t.diagramAlt}</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-emerald-200">
              <a href={landmarks} className="underline">{t.openDiagram}</a>
              <a href={officialMapUrl} className="underline">{t.officialMapLink}</a>
            </div>
          </figcaption>
        </figure>
      </section>

      <section id="jiangnan-map" className="scroll-mt-24 rounded-3xl border border-violet-400/25 bg-violet-500/10 p-6 sm:p-8">
        <h2 className="text-3xl font-bold text-slate-50">{t.mapTitle}</h2>
        <p className="mt-4 max-w-4xl leading-7 text-slate-300">{t.mapBody}</p>
        <p className="mt-3 text-xs text-slate-300">{t.mapCheck} · <time dateTime="2026-12-30">2026-12-30</time> (UTC+8)</p>
        <ul className="mt-5 grid gap-3 md:grid-cols-2">
          {t.mapPoints.map((item) => <li key={item} className="rounded-2xl border border-violet-300/20 bg-slate-950/65 p-4 text-sm leading-6 text-slate-300">{item}</li>)}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={officialMapUrl} target="_blank" rel="noreferrer" className="rounded-full border border-emerald-400/60 px-4 py-2 text-sm font-semibold text-emerald-100">{t.officialMapLink}</a>
          <Link href={localizedPath("/tools/interactive-map") + "#jiangnan"} className="rounded-full border border-slate-600 px-4 py-2 text-sm font-semibold text-slate-200">{t.compareMapsLink}</Link>
        </div>
      </section>

      <section id="blood-and-silk" className="scroll-mt-24 rounded-3xl border border-slate-800 bg-slate-950/75 p-6 sm:p-8">
        <h2 className="text-3xl font-bold text-slate-50">{t.campaignTitle}</h2>
        <p className="mt-4 max-w-4xl leading-7 text-slate-300">{t.campaignBody}</p>
        <a href={jiangnanSources.campaign} target="_blank" rel="noreferrer" className="mt-5 inline-flex rounded-full border border-sky-400/60 px-4 py-2 text-sm font-semibold text-sky-100">{t.globalNewsLink} · 2026-12-29 (EN)</a>
      </section>

      <section className="rounded-3xl border border-slate-800 bg-slate-950/75 p-6 sm:p-8">
        <h2 className="text-3xl font-bold text-slate-50">{t.faqTitle}</h2>
        <div className="mt-5 space-y-4">
          {t.faq.map(([question, answer], index) => (
            <details key={question} open={index === 0} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
              <summary className="cursor-pointer font-semibold text-slate-100">{question}</summary>
              <p className="mt-3 text-sm leading-6 text-slate-300">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-sky-400/30 bg-sky-500/10 p-5 sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-wide text-sky-200">{t.showcaseEyebrow}</p>
        <h2 className="mt-2 text-2xl font-bold text-slate-50">{t.showcaseTitle}</h2>
        <p className="mt-3 text-sm leading-6 text-slate-300">{t.showcaseNote}</p>
        <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold text-sky-200">
          <a href={showcaseUrl} className="underline">{t.showcaseLink}</a>
          <a href={cnVideoUrl} className="underline">{t.officialPostLink}</a>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-700 bg-slate-950/80 p-5 sm:p-7">
        <h2 className="text-2xl font-bold text-slate-50">{t.communityVideosTitle}</h2>
        <p className="mt-2 text-sm leading-6 text-slate-300">{t.communityVideosNote}</p>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          {communityVideos.map((video) => (
            <div key={video.videoId} className="rounded-2xl border border-slate-800 bg-slate-900/50 p-4">
              <LiteYouTubeEmbed
                videoId={video.videoId}
                title={video.title}
                poster="/background/bg4.webp"
                analytics={{ eventName: "jiangnan_map_video_play", params: { video_id: video.videoId, locale } }}
              />
              <h3 className="mt-4 font-semibold leading-6 text-slate-100">{video.title}</h3>
              <p className="mt-1 text-xs text-slate-400">{video.author}</p>
              <p className="mt-3 text-sm leading-6 text-slate-300">{video.purpose[locale]}</p>
              <a href={`https://www.youtube.com/watch?v=${video.videoId}`} target="_blank" rel="noreferrer" className="mt-3 inline-flex text-xs font-semibold text-sky-200 hover:text-sky-100">{t.communitySourceLink(video.author)}</a>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl border border-slate-800 bg-slate-950/75 p-6">
          <h2 className="text-xl font-bold text-slate-50">{t.related}</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href={localizedPath("/guides/hidden-mountain")} className="text-sm font-semibold text-emerald-200 hover:text-emerald-100">{t.relatedHiddenMountain}</Link>
            <Link href={localizedPath("/guides/qinchuan")} className="text-sm font-semibold text-emerald-200 hover:text-emerald-100">{t.relatedQinchuan}</Link>
            <Link href={localizedPath("/news")} className="text-sm font-semibold text-emerald-200 hover:text-emerald-100">{t.relatedUpdates}</Link>
          </div>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-950/75 p-6">
          <h2 className="text-xl font-bold text-slate-50">{t.sources}</h2>
          <p className="mt-3 text-xs leading-5 text-slate-400">{t.sourcesNote}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={cnLaunchUrl} target="_blank" rel="noreferrer" className="rounded-full border border-emerald-400/60 px-4 py-2 text-sm font-semibold text-emerald-100">{t.cnLaunchLink}</a>
            <a href={cnPreviewUrl} target="_blank" rel="noreferrer" className="rounded-full border border-slate-600 px-4 py-2 text-sm font-semibold text-slate-200">{t.regionPreviewLink}</a>
          </div>
        </div>
      </section>
    </article>
  );
}
