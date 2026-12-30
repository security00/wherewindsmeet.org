import Link from "next/link";

const updates = {
  en: {
    base: "/guides",
    now: "Looking for a weapon added after launch?",
    fist: "Gauntlets at Mohist Hill",
    drunk: "Drunken Fist and Riven Twinblades",
    bolt: "Dual Spears · Kaifeng unlocks",
    drum: "Waist Drum and Willowbend Fan (EN)",
    plan: "Planned for January 14, 2027",
    intro: "The Panlong Staff preview shows charged strikes and two forms. Into the Green is a separate bamboo forest campaign planned for the same day. The announcement gives no unlock requirement connecting the two.",
    solid: "Rigid staff",
    flail: "Chained flail",
    alt: "Concept sketch. The short section lines up with the long shaft or swings out on a chain.",
    caption: "How the sections connect · schematic, not in-game art",
    tip: "Should you change your physique?",
    answer: "Keep your preferred look for now. The developers show broad spinning strikes on a sturdy frame and agile vaults on a toned frame. They say you can switch styles after unlocking them. The preview gives no steps for doing so.",
    source: "Developer letter",
    area: "Jiangnan map and Hangzhou entry",
  },
  de: {
    base: "/de/guides",
    now: "Welche später erschienene Waffe suchst du?",
    fist: "Kampfhandschuhe auf dem Mohist Hill",
    drunk: "Drunken Fist und Riven Twinblades",
    bolt: "Doppelspeere in Kaifeng freischalten",
    drum: "Hüfttrommel und Willowbend Fan (EN)",
    plan: "Für den 14. Januar 2027 geplant",
    intro: "Die Vorschau zeigt aufgeladene Schläge und zwei Formen des Panlong-Stabs. Für denselben Tag ist die eigenständige Kampagne Into the Green im Bambuswald geplant. Ob man sie zum Freischalten des Stabs benötigt, geht aus der Ankündigung nicht hervor.",
    solid: "Starrer Stab",
    flail: "Kettenflegel",
    alt: "Skizze. Das kurze Stück bildet mit dem langen Stab eine Linie oder schwingt an einer Kette aus.",
    caption: "Verbindung der Stabteile · schematische Darstellung",
    tip: "Solltest du deinen Körperbau ändern?",
    answer: "Bleib erst einmal bei deinem bevorzugten Aussehen. Die Entwickler zeigen weite Drehschläge bei kräftigem Körperbau und Sprünge am Stab bei athletischer Statur. Nach der Freischaltung sollen die Stile austauschbar sein. Die genauen Schritte bleiben offen.",
    source: "Entwicklerbrief",
    area: "Karte von Jiangnan und Zugang zu Hangzhou",
  },
  vi: {
    base: "/vn/guides",
    now: "Bạn đang tìm vũ khí bổ sung sau ngày ra mắt?",
    fist: "Mua Gauntlets ở Mohist Hill",
    drunk: "Drunken Fist và Riven Twinblades",
    bolt: "Mở song thương ở Khai Phong",
    drum: "Trống đeo hông và Willowbend Fan (tiếng Anh)",
    plan: "Dự kiến ngày 14/01/2027",
    intro: "Bản giới thiệu Panlong Staff cho thấy đòn tích lực và hai dạng vũ khí. Chiến dịch Into the Green trong rừng trúc cũng dự kiến ra mắt cùng ngày. Thông báo chưa cho biết có cần hoàn thành chiến dịch để mở côn hay không.",
    solid: "Côn thẳng",
    flail: "Côn nối xích",
    alt: "Sơ đồ hai dạng côn. Đoạn ngắn nằm thẳng hàng với thân côn hoặc vung ra nhờ dây xích.",
    caption: "Sơ đồ cách nối hai đoạn côn, không phải ảnh trong game",
    tip: "Có nên thay đổi vóc dáng nhân vật?",
    answer: "Bạn cứ giữ vóc dáng mình thích. Nhà phát triển minh họa đòn xoay quét rộng với thân hình lực lưỡng và động tác chống côn bật nhảy với thân hình săn chắc. Bạn có thể đổi lối đánh sau khi mở khóa. Bản giới thiệu chưa nêu cách mở.",
    source: "Thư nhà phát triển",
    area: "Bản đồ Giang Nam và cách vào Hàng Châu",
  },
};

const link = "text-emerald-300 underline underline-offset-4 hover:text-emerald-100";

export function WeaponPathUpdates({ language }: { language: keyof typeof updates }) {
  const t = updates[language];
  return (
    <section className="space-y-5 rounded-3xl border border-slate-700 bg-slate-950/90 p-5 text-sm leading-6 text-slate-200 sm:p-7">
      <h2 className="text-xl font-semibold text-slate-50">{t.now}</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        <Link className={link} href={t.base + "/martial-arts-weapons#dual-spears-announced"}>{t.bolt}</Link>
        <Link className={link} href="/guides/martial-arts-weapons#silkbind-wings-faq">{t.drum}</Link>
        <Link className={link} href={t.base + "/gauntlets"}>{t.fist}</Link>
        <Link className={link} href={t.base + "/drunken-fist"}>{t.drunk}</Link>
      </div>
      <div id="panlong-staff" className="grid scroll-mt-24 items-center gap-5 border-t border-slate-700 pt-5 lg:grid-cols-2">
        <div className="space-y-2">
          <p className="font-semibold text-amber-200">{t.plan}</p>
          <h3 className="text-lg font-semibold text-slate-50">Panlong Staff · Into the Green</h3>
          <p>{t.intro}</p>
        </div>
        <figure className="rounded-2xl bg-slate-900 p-3">
          <svg role="img" aria-label={t.alt} viewBox="0 0 320 82" className="mx-auto w-full max-w-md">
            <g fill="none" strokeLinecap="round">
              <path d="M160 6v70" stroke="#475569" strokeWidth="2" />
              <path d="M14 60L108 26M176 60L259 30" stroke="#6ee7b7" strokeWidth="8" />
              <path d="M115 23L144 13M282 41L300 66" stroke="#fbbf24" strokeWidth="8" />
              <path d="M108 26L115 23M259 30Q272 24 282 41" stroke="#e2e8f0" strokeWidth="4" strokeDasharray="1 5" />
            </g>
          </svg>
          <div className="grid grid-cols-2 gap-2 text-center font-semibold"><span>{t.solid}</span><span>{t.flail}</span></div>
          <figcaption className="mt-2 text-center text-xs leading-5 text-slate-400">{t.caption}</figcaption>
        </figure>
      </div>
      <details className="rounded-xl border border-slate-700 p-4">
        <summary className="cursor-pointer font-semibold text-emerald-200">{t.tip}</summary>
        <p className="mt-2">{t.answer}</p>
      </details>
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        <Link className={link} href={t.base + "/jiangnan-hangzhou"}>{t.area}</Link>
        <a className={link} href="https://www.wherewindsmeetgame.com/news/official/1216devletter.html">{t.source} (EN, 2026-12-16)</a>
        <a className={link} href="https://news.xbox.com/en-us/2026/12/04/where-winds-meets-biggest-expansion-jiangnan-arrives-december-25/">Xbox Wire (EN, 2026-12-04)</a>
      </div>
    </section>
  );
}
