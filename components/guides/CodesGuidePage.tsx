import Link from "next/link";
import CdnImage from "@/components/CdnImage";
import { HomeHubBacklink } from "@/components/HomeHubBacklink";
import { buildLocalizedPath } from "@/i18n/routing.mjs";
import { HUTUO_POST } from "@/lib/globalAnnouncements";
import { getContentFreshness } from "@/lib/contentFreshness";

export type CodesGuideLanguage = "en" | "vi" | "de";

const freshness = getContentFreshness("/guides/codes");
const lastChecked = freshness?.lastChecked;
const roadmapDay = HUTUO_POST.published.slice(0, 10);

// A report date belongs to the linked list. It is neither a release date nor an expiry.
const decemberReport = {
  source: "Raid Rig",
  url: "https://raidrig.com/guides/where-winds-meet-codes",
  date: "2026-12-28",
  codes: ["JIANGNAN25", "WWM20261225", "WWM66666", "THANKSGOOSE", "LOCALHOST42", "WWMUTD10", "WWMBEYOND"],
};
const archive = [
  {
    source: "SuperCheats",
    url: "https://www.supercheats.com/where-winds-meet-codes",
    date: "2026-12-17",
    codes: [
      "PALACE0528", "QINCHUAN0430", "LIANGZHOUGO", "LIANGZHOU0402", "MEETINHEXI",
      "HEXI0306", "GOOSENEWS", "DEVLOG2601", "WWMDEVTALK", "WWMGLyoutube",
    ],
  },
  {
    source: "PC Gamer",
    url: "https://www.pcgamer.com/games/action/where-winds-meet-codes/",
    date: "2026-07-24",
    codes: ["PALACEGO"],
  },
];

function CodeReports({ report, status }: { report: typeof decemberReport; status: string }) {
  return (
    <ul className="divide-y divide-slate-800">
      {report.codes.map((code) => (
        <li key={code} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3">
          <code className="w-44 select-all text-lg font-semibold text-emerald-100">{code}</code>
          <span className="min-w-36 flex-1 text-sm text-slate-300">{status}</span>
          <a className="text-sm text-emerald-300 underline underline-offset-4" href={report.url}>
            {report.source} · <time dateTime={report.date}>{report.date}</time>
          </a>
        </li>
      ))}
    </ul>
  );
}

const copy = {
  en: {
    h1Before: "Where Winds Meet ",
    h1Highlight: "Codes",
    anniversaryTitle: "Hutuo anniversary redeem code",
    anniversaryBody: "The anniversary roadmap lists this code. It gives no expiry date. Check the result in your game client, then collect accepted rewards from Mail.",
    roadmapLabel: "Official Hutuo roadmap",
    published: "Roadmap published",
    viewImage: "View the original image",
    reportedTitle: "Codes reported in December 2026",
    reportedHint: "Both public lists include these codes. Dates show when each list was updated. We haven’t tested the codes in game or confirmed their expiry dates.",
    otherSource: "Steam community discussion",
    statusReported: "Unverified in game",
    archiveTitle: "Older code reports",
    archiveHint: "The linked guides list these codes as expired. Reports can disagree, and we have no confirmed end dates for these codes.",
    archiveStatus: "Archived · reported expired",
    mayNote: "The publisher reopened the WWMQC1–WWMQC30 codes after disabling them. Their redemption window ended on May 31, 2026 at 23:59 (UTC+8).",
    maySource: "Official notice",
    sourceChecked: "Official sources last checked",
    typeEyebrow: "Related guides",
    typeTitle: "Redeem codes, outfit codes, or character appearance codes?",
    typeBody:
      "Use Exchange Code for account rewards. Import face presets in the character editor. For clothes you can unlock through play, see the free outfits guide.",
    redeemReward: "How to redeem WWM codes",
    importCharacter: "Import character creation codes",
    freeOutfits: "Free outfits and cosmetics",
    appearance: "Appearance and customization",
    howPath: "Settings → Other → Exchange Code",
    redeemTitle: "How to Redeem",
    pcMobile: "PC & Mobile (in-game exchange)",
    steps: [
      ["Open ", "Settings", " from the system menu."],
      ["Choose ", "Other", "."],
      ["Select ", "Exchange Code", "."],
      ["Enter the code exactly, submit, then claim the reward from your ", "mailbox", "."],
    ] as [string, string, string][],
    ps5: "PlayStation 5",
    ps5BodyBefore: "If Exchange Code appears under Settings → Other, enter the code there. For a PlayStation pack, follow the instructions in the ",
    ps5Store: "PlayStation Store",
    ps5BodyAfter: ".",
    tip: "After a successful exchange, open Mail in the game to collect the reward.",
    faqTitle: "Redeem FAQ",
    faqs: [
      {
        q: "Why was my code rejected?",
        a: " Check the spelling, any region restrictions and whether you have already claimed the reward. A rejection alone does not tell you when a code expired.",
      },
      {
        q: "Does capitalization matter?",
        a: " Copy each code exactly, including lowercase letters. Check for extra spaces before submitting.",
      },
      {
        q: "Can I import a character preset here?",
        a: " Open the character editor for text or QR presets. Exchange Code only handles rewards.",
      },
    ],
    bgAlt: "Where Winds Meet codes background art",
  },
  de: {
    h1Before: "Where Winds Meet ",
    h1Highlight: "Codes",
    anniversaryTitle: "Jubiläumscode für Hutuo",
    anniversaryBody: "Die Jubiläums-Roadmap nennt diesen Code ohne Ablaufdatum. Prüfe das Ergebnis beim Einlösen im Spiel und hole die Belohnung im Postfach ab.",
    roadmapLabel: "Offizielle Hutuo-Roadmap",
    published: "Roadmap veröffentlicht",
    viewImage: "Originalbild ansehen",
    reportedTitle: "Im Dezember 2026 gemeldete Codes",
    reportedHint: "Diese Codes stehen in beiden verlinkten Listen. Das Datum bezieht sich auf die Aktualisierung der Liste. Es sagt nichts über Beginn oder Ende der Gültigkeit aus. Wir haben die Codes nicht im Spiel getestet.",
    otherSource: "Diskussion in der Steam-Community",
    statusReported: "Im Spiel ungeprüft",
    archiveTitle: "Ältere Codes",
    archiveHint: "Die verlinkten Ratgeber führen diese Codes als abgelaufen. Die Angaben können voneinander abweichen. Ein offizielles Ablaufdatum liegt uns für diese Codes nicht vor.",
    archiveStatus: "Als abgelaufen gemeldet",
    mayNote: "Nach einer Sperre gab der Anbieter WWMQC1 bis WWMQC30 wieder frei. Die Frist endete am 31. Mai 2026 um 23:59 Uhr (UTC+8).",
    maySource: "Offizielle Ankündigung",
    sourceChecked: "Offizielle Quellen zuletzt geprüft am",
    typeEyebrow: "Weitere Anleitungen",
    typeTitle: "Belohnung einlösen, Aussehen importieren oder ein Outfit freischalten?",
    typeBody:
      "Bei Exchange Code löst du Belohnungen für dein Konto ein. Gesichtsvorlagen importierst du im Charaktereditor. Im Guide für Gratis-Outfits findest du Kleidung, die du erspielen kannst.",
    redeemReward: "So löst du WWM-Codes ein",
    importCharacter: "Gesichtsvorlage importieren",
    freeOutfits: "Kostenlose Outfits",
    appearance: "Aussehen anpassen",
    howPath: "Settings → Other → Exchange Code",
    redeemTitle: "Codes einlösen",
    pcMobile: "PC und Mobilgeräte",
    steps: [
      ["Öffne ", "Settings", " im Systemmenü."],
      ["Wähle ", "Other", "."],
      ["Wähle ", "Exchange Code", "."],
      ["Code exakt eingeben, absenden, Belohnung im ", "Postfach", " abholen."],
    ] as [string, string, string][],
    ps5: "PlayStation 5",
    ps5BodyBefore: "Wenn du unter Settings → Other die Option Exchange Code siehst, gib den Code dort ein. Bei PlayStation-Paketen gelten die Hinweise im ",
    ps5Store: "PlayStation Store",
    ps5BodyAfter: ".",
    tip: "Öffne nach erfolgreichem Einlösen dein Postfach im Spiel und hole die Belohnung ab.",
    faqTitle: "Fragen zum Einlösen",
    faqs: [
      {
        q: "Warum wurde mein Code abgelehnt?",
        a: " Prüfe die Schreibweise, mögliche regionale Beschränkungen und ob du die Belohnung bereits erhalten hast. Eine Ablehnung allein belegt keinen Ablauf.",
      },
      {
        q: "Muss ich die Schreibweise beachten?",
        a: " Kopiere den Code mit allen Groß- und Kleinbuchstaben und ohne zusätzliche Leerzeichen.",
      },
      {
        q: "Wo gebe ich Vorlagen für meinen Charakter ein?",
        a: " Importiere Text- oder QR-Vorlagen im Charaktereditor. Exchange Code ist für Belohnungen gedacht.",
      },
    ],
    bgAlt: "Where Winds Meet Codes Hintergrundkunst",
  },
  vi: {
    h1Before: "Code ",
    h1Highlight: "Where Winds Meet",
    anniversaryTitle: "Mã đổi quà kỷ niệm Hutuo",
    anniversaryBody: "Mã này xuất hiện trên lộ trình kỷ niệm. Nhà phát hành không ghi ngày hết hạn trên ảnh. Hãy kiểm tra kết quả trong game và nhận quà qua thư sau khi đổi thành công.",
    roadmapLabel: "Lộ trình Hutuo chính thức",
    published: "Ngày công bố lộ trình",
    viewImage: "Xem ảnh gốc",
    reportedTitle: "Mã được cộng đồng chia sẻ trong tháng 12/2026",
    reportedHint: "Các mã dưới đây có trong cả hai danh sách được dẫn nguồn. Ngày ghi bên cạnh là ngày cập nhật danh sách, không phải ngày phát hành hay hết hạn của mã. Chúng tôi chưa thử đổi các mã này trong game.",
    otherSource: "Thảo luận trên cộng đồng Steam",
    statusReported: "Chưa xác minh trong game",
    archiveTitle: "Các mã cũ",
    archiveHint: "Các trang được trích dẫn xếp những mã này vào danh sách hết hạn. Thông tin giữa các nguồn có thể khác nhau. Chưa có ngày hết hạn chính thức cho từng mã.",
    archiveStatus: "Nguồn ghi nhận đã hết hạn",
    mayNote: "Nhà phát hành từng vô hiệu hóa rồi mở lại các mã từ WWMQC1 đến WWMQC30. Hạn đổi là 23:59 ngày 31/05/2026 (UTC+8).",
    maySource: "Thông báo chính thức",
    sourceChecked: "Lần gần nhất kiểm tra nguồn chính thức",
    typeEyebrow: "Hướng dẫn liên quan",
    typeTitle: "Bạn muốn nhận quà, nhập mã tạo nhân vật hay tìm trang phục?",
    typeBody:
      "Nhập mã nhận quà tại mục Exchange Code. Để dùng mã khuôn mặt, hãy mở phần chỉnh sửa ngoại hình nhân vật. Bạn cũng có thể xem hướng dẫn nhận trang phục miễn phí khi chơi.",
    redeemReward: "Cách nhập code WWM",
    importCharacter: "Nhập mã tạo nhân vật hoặc quét mã QR",
    freeOutfits: "Cách nhận trang phục miễn phí",
    appearance: "Tùy chỉnh ngoại hình",
    howPath: "Settings → Other → Exchange Code",
    redeemTitle: "Cách nhập code WWM và nhận quà",
    pcMobile: "Máy tính và điện thoại",
    steps: [
      ["Mở ", "Settings", " từ menu hệ thống."],
      ["Chọn ", "Other", "."],
      ["Chọn ", "Exchange Code", "."],
      ["Nhập mã, xác nhận và nhận quà trong ", "hộp thư", "."],
    ] as [string, string, string][],
    ps5: "PlayStation 5",
    ps5BodyBefore: "Nếu có mục Exchange Code trong phần Settings → Other, hãy nhập mã tại đó. Với gói quà của PlayStation, hãy kiểm tra hướng dẫn nhận quà trên ",
    ps5Store: "PlayStation Store",
    ps5BodyAfter: ".",
    tip: "Sau khi đổi mã thành công, hãy mở hộp thư trong game để nhận quà.",
    faqTitle: "Câu hỏi thường gặp khi đổi mã",
    faqs: [
      {
        q: "Tại sao mã bị từ chối?",
        a: " Kiểm tra cách viết mã, điều kiện khu vực và xem tài khoản đã nhận quà chưa. Không thể kết luận mã đã hết hạn chỉ vì một lần đổi không thành công.",
      },
      {
        q: "Có cần giữ nguyên chữ hoa và chữ thường không?",
        a: " Hãy sao chép đúng từng ký tự và bỏ khoảng trắng thừa trước khi xác nhận.",
      },
      {
        q: "Nhập mã tạo nhân vật ở đâu?",
        a: " Nhập mã chữ hoặc quét mã QR trong phần chỉnh sửa ngoại hình. Mục Exchange Code chỉ dùng để đổi quà.",
      },
    ],
    bgAlt: "Ảnh nền mã Where Winds Meet",
  },
} as const;

export default function CodesGuidePage({ language }: { language: CodesGuideLanguage }) {
  const t = copy[language];
  const localizedPath = (path: string) => buildLocalizedPath(path, language) ?? path;

  return (
    <article className="space-y-10 bg-ink-wash min-h-screen">
      <HomeHubBacklink language={language} />
      <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/80 p-8 shadow-2xl shadow-black/50">
        <div className="pointer-events-none absolute inset-0">
          <CdnImage
            src="/background/bg5.webp"
            alt={t.bgAlt}
            fill
            className="object-cover opacity-30 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/40" />
        </div>

        <div className="relative z-10 space-y-6">
          <h1 className="text-balance text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            {t.h1Before}
            <span className="text-ink-gold">{t.h1Highlight}</span>
          </h1>
          <div className="max-w-3xl space-y-4 text-slate-300 leading-relaxed">
            <section id="anniversary-code" className="space-y-2">
              <h2 className="font-semibold text-slate-100">{t.anniversaryTitle}</h2>
              <code className="select-all text-2xl font-bold tracking-wide text-emerald-200">1113HUTUOGO</code>
              <p className="text-sm font-medium text-slate-100">{t.howPath}</p>
              <p>{t.anniversaryBody}</p>
              <p className="text-xs leading-5 text-slate-300">
                {t.published} <time dateTime={roadmapDay}>{roadmapDay}</time>
                {lastChecked && <> · {t.sourceChecked} <time dateTime={lastChecked}>{lastChecked}</time></>}
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-emerald-300">
                <a className="underline" href={HUTUO_POST.url}>{t.roadmapLabel}</a>
                <a className="underline" href="/guides/hutuo/roadmap.webp">{t.viewImage}</a>
                <a className="underline" href="#reported-codes">{t.reportedTitle}</a>
                <a className="underline" href="#how-to-redeem">{t.redeemReward}</a>
              </div>
            </section>
          </div>
        </div>
      </section>

      <section id="reported-codes" className="card-wuxia space-y-4 rounded-3xl p-5 sm:p-8">
        <h2 className="text-2xl font-bold text-slate-100">{t.reportedTitle}</h2>
        <p className="text-sm leading-6 text-slate-300">{t.reportedHint}</p>
        <a href="https://steamcommunity.com/app/3564740/discussions/0/737035830380551023/" className="inline-block text-sm text-emerald-300 underline">
          {t.otherSource} · <time dateTime="2026-12-21">2026-12-21</time>
        </a>
        <CodeReports report={decemberReport} status={t.statusReported} />
        <details className="rounded-2xl border border-slate-700 bg-slate-950/50 p-4">
          <summary className="cursor-pointer font-semibold text-slate-100">{t.archiveTitle}</summary>
          <p className="my-3 text-sm text-slate-300">{t.archiveHint}</p>
          {archive.map((report) => (
            <CodeReports key={report.url} report={report} status={t.archiveStatus} />
          ))}
          <p className="mt-3 text-sm leading-6 text-slate-300">
            {t.mayNote}{" "}
            <a href="https://www.wherewindsmeetgame.com/news/official/20260503/42815_1298976.html" className="text-emerald-300 underline">
              {t.maySource} · <time dateTime="2026-05-03">2026-05-03</time>
            </a>
          </p>
        </details>
      </section>

      <section id="how-to-redeem" className="card-wuxia scroll-mt-4 rounded-3xl p-8 space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-brush inline-block pb-2">{t.redeemTitle}</h2>
        <div className="grid gap-8 md:grid-cols-2">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-ink-spirit">{t.pcMobile}</h3>
            <ol className="space-y-3 text-sm text-slate-300">
              {t.steps.map(([before, strong, after]) => (
                <li key={`${before}${strong}${after}`} className="step-manual">
                  {before}
                  <span className="text-slate-100 font-medium">{strong}</span>
                  {after}
                </li>
              ))}
            </ol>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-ink-spirit">{t.ps5}</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {t.ps5BodyBefore}
              <span className="text-slate-100 font-medium">{t.ps5Store}</span>
              {t.ps5BodyAfter}
            </p>
            <div className="rounded bg-slate-950/50 p-3 text-xs text-slate-400 border border-slate-800">
              {t.tip}
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-700 bg-slate-950/50 p-5 space-y-3">
          <h3 className="text-lg font-semibold text-slate-100">{t.faqTitle}</h3>
          <ul className="space-y-2 text-sm leading-6 text-slate-300">
            {t.faqs.map((faq) => (
              <li key={faq.q}>
                <strong className="text-slate-100">{faq.q}</strong>
                {faq.a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rounded-3xl border border-cyan-400/30 bg-cyan-500/10 p-6 shadow-lg shadow-cyan-950/30">
        <p className="text-xs font-semibold uppercase tracking-wide text-cyan-200">{t.typeEyebrow}</p>
        <h2 className="mt-2 text-2xl font-bold text-slate-50">{t.typeTitle}</h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-200">{t.typeBody}</p>
        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          <Link href="#how-to-redeem" className="rounded-full border border-cyan-300/60 px-4 py-2 font-semibold text-cyan-100 hover:border-cyan-200">
            {t.redeemReward}
          </Link>
          <Link
            href={localizedPath("/guides/character-creation-codes")}
            className="rounded-full border border-emerald-300/60 px-4 py-2 font-semibold text-emerald-100 hover:border-emerald-200"
          >
            {t.importCharacter}
          </Link>
          <Link
            href={localizedPath("/guides/free-outfits")}
            className="rounded-full border border-amber-300/60 px-4 py-2 font-semibold text-amber-100 hover:border-amber-200"
          >
            {t.freeOutfits}
          </Link>
          <Link
            href={localizedPath("/guides/cosmetics")}
            className="rounded-full border border-rose-300/60 px-4 py-2 font-semibold text-rose-100 hover:border-rose-200"
          >
            {t.appearance}
          </Link>
        </div>
      </section>
    </article>
  );
}
