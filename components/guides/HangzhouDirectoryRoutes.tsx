import Image from "next/image";
import Link from "next/link";
import { buildLocalizedPath } from "@/i18n/routing.mjs";
import { jiangnanSources } from "@/lib/jiangnan-update";

const publisherPreview = "https://news.xbox.com/en-us/2026/12/04/where-winds-meets-biggest-expansion-jiangnan-arrives-december-25/";

const copy = {
  en: {
    npcTitle: "Who are you looking for in Hangzhou?",
    npcLead: "These are quest and combat leads from the December update. The June Old Friends list has no confirmed friendship or AI Chat entries for them.",
    case: "After A View Once Known, search Lord Yushan’s residence for A Case Most Curious. Follow the clues about Chen Shen and the Guanyin Needle. Your choices can change the ending.",
    bridge: "Looking for Knotted Hearts, Words of Love or Qiantang Banquet? They belong to Beneath the Same Moon. After the prologue, start at the bridgehead on Spring Breeze Lane.",
    choose: "For the fight, follow the quest to Chen Manor. To play as the younger Chen Zixi, choose Blood and Silk.",
    bossLink: "Chen Zixi fight and rewards",
    bossTitle: "Where to find Chen Zixi in Hangzhou",
    bossLead: "The fan-wielding world boss is at Chen Manor. In Blood and Silk you play as a younger Chen Zixi.",
    steps: [
      "Reach level 32 and finish For Whom Does He Return in Qinghe.",
      "Start the Jiangnan prologue A View Once Known to enter Hangzhou.",
      "Follow the questline to Chen Manor. Look for Chen Zixi in the Journal under world bosses. The landmark alone doesn’t tell you whether the encounter is ready.",
    ],
    first: "First victory at Chen Manor",
    trial: "Want the Chen Zixi avatar?",
    challenge: "Open Trial → Sword Forge and check the challenge requirements for the avatar and Spring’s Bounty badge. The first victory has its own rewards.",
    npcLink: "Hangzhou characters and side quests",
    campaign: "Blood and Silk modes",
    map: "Explore the Hangzhou map",
    alt: "Chen Manor below West Lake and Spring Breeze Lane on the Hangzhou map. The lane is below Hundredfold Fair.",
    caption: "Original sketch based on the official map. Landmarks only, not to scale.",
    sources: "Global update",
  },
  de: {
    npcTitle: "Wen suchst du in Hangzhou?",
    npcLead: "Diese Figuren und Orte gehören zu Quests und Kämpfen aus dem Dezember-Update. Die Old-Friends-Liste vom Juni bestätigt für sie weder Freundschaft noch KI-Chat.",
    case: "Durchsuche nach A View Once Known das Anwesen von Lord Yushan für A Case Most Curious. Folge den Hinweisen zu Chen Shen und der Guanyin Needle. Deine Entscheidungen können das Ende verändern.",
    bridge: "Suchst du Knotted Hearts, Words of Love oder Qiantang Banquet? Sie gehören zu Beneath the Same Moon. Starte nach dem Prolog am Brückenkopf der Spring Breeze Lane.",
    choose: "Folge für den Kampf der Quest zum Chen Manor. In Blood and Silk spielst du den jungen Chen Zixi.",
    bossLink: "Kampf gegen Chen Zixi und Belohnungen",
    bossTitle: "Wo findest du Chen Zixi in Hangzhou?",
    bossLead: "Im Chen Manor triffst du den Weltboss mit dem Fächer. In Blood and Silk spielst du selbst den jungen Chen Zixi.",
    steps: [
      "Erreiche Stufe 32 und schließe in Qinghe For Whom Does He Return ab.",
      "Starte den Jiangnan-Prolog A View Once Known, um nach Hangzhou zu gelangen.",
      "Folge der Questreihe zum Chen Manor. Sieh im Journal nach dem Weltboss Chen Zixi. Die Markierung des Anwesens allein zeigt dir nicht, ob der Kampf schon verfügbar ist.",
    ],
    first: "Erster Sieg im Chen Manor",
    trial: "Du möchtest den Avatar von Chen Zixi?",
    challenge: "Öffne Trial → Sword Forge und prüfe die Bedingungen für den Avatar und das Abzeichen Spring’s Bounty. Für den ersten Sieg gibt es eigene Belohnungen.",
    npcLink: "Figuren und Nebenquests in Hangzhou",
    campaign: "Spielmodi von Blood and Silk",
    map: "Karte von Hangzhou erkunden",
    alt: "Chen Manor liegt auf der Karte unterhalb von West Lake und Spring Breeze Lane. Die Gasse liegt unterhalb von Hundredfold Fair.",
    caption: "Eigene Skizze nach der offiziellen Karte. Nur Orientierungspunkte, nicht maßstabsgetreu.",
    sources: "Globales Update",
  },
  vi: {
    npcTitle: "Bạn đang tìm ai ở Hàng Châu?",
    npcLead: "Các nhân vật dưới đây liên quan đến nhiệm vụ và trận đánh trong bản cập nhật tháng 12. Danh sách Old Friends tháng 6 chưa xác nhận bạn có thể kết bạn hay dùng AI Chat với họ.",
    case: "Sau khi hoàn thành A View Once Known, đến dinh thự của Lord Yushan để điều tra trong A Case Most Curious. Tìm manh mối về Chen Shen và Guanyin Needle. Lựa chọn của bạn có thể thay đổi kết cục.",
    bridge: "Bạn đang tìm Knotted Hearts, Words of Love hay Qiantang Banquet? Cả ba đều thuộc Beneath the Same Moon. Sau phần mở đầu, đến đầu cầu ở Spring Breeze Lane để bắt đầu.",
    choose: "Để đánh boss, theo nhiệm vụ đến Chen Manor. Muốn vào vai Chen Zixi thời trẻ, hãy chọn Blood and Silk.",
    bossLink: "Cách gặp Chen Zixi và nhận thưởng",
    bossTitle: "Tìm Chen Zixi ở đâu tại Hàng Châu?",
    bossLead: "Bạn gặp boss thế giới dùng quạt tại Chen Manor. Trong Blood and Silk, chính bạn sẽ vào vai Chen Zixi thời trẻ.",
    steps: [
      "Đạt cấp 32 và hoàn thành For Whom Does He Return ở Thanh Hà (Qinghe).",
      "Nhận nhiệm vụ mở đầu Giang Nam A View Once Known để vào Hàng Châu.",
      "Theo tuyến nhiệm vụ đến Chen Manor. Mở Journal và tìm thông tin về boss thế giới Chen Zixi. Dấu địa danh trên bản đồ chưa cho biết khi nào bạn có thể vào trận.",
    ],
    first: "Thưởng lần đầu thắng tại Chen Manor",
    trial: "Bạn muốn lấy ảnh đại diện Chen Zixi?",
    challenge: "Vào Trial → Sword Forge để xem điều kiện nhận ảnh đại diện và huy hiệu Spring’s Bounty. Lần đầu hạ boss có phần thưởng riêng.",
    npcLink: "Nhân vật và nhiệm vụ phụ ở Hàng Châu",
    campaign: "Chế độ chơi Blood and Silk",
    map: "Khám phá bản đồ Hàng Châu",
    alt: "Trên bản đồ Hàng Châu, Chen Manor nằm bên dưới Tây Hồ và Spring Breeze Lane. Con phố này nằm dưới Hundredfold Fair.",
    caption: "Sơ đồ do trang tự vẽ theo bản đồ chính thức, chỉ thể hiện các địa danh và không theo tỷ lệ.",
    sources: "Bản cập nhật quốc tế",
  },
};

type Props = { locale: keyof typeof copy; directory: "bosses" | "npc-list" };

export function HangzhouDirectoryRoutes({ locale, directory }: Props) {
  const t = copy[locale];
  const boss = directory === "bosses";
  const guide = buildLocalizedPath("/guides/jiangnan-hangzhou", locale);
  const related = buildLocalizedPath(boss ? "/guides/npc-list" : "/guides/bosses", locale);
  const diagram = "/guides/jiangnan-hangzhou/landmarks" + (locale === "en" ? "" : "-" + locale) + ".svg";
  const destinations = [
    ["Chen Shen · Lord Yushan", t.case],
    ["Spring Breeze Lane", t.bridge],
    ["Chen Zixi", t.choose],
  ];

  return (
    <section id={boss ? "chen-zixi" : "hangzhou-characters"} className="scroll-mt-24 space-y-5 rounded-3xl border border-teal-400/30 bg-slate-950/80 p-4 text-sm leading-relaxed text-slate-200 sm:p-6">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-teal-200">Jiangnan · 2.5.2 · 2026-12-25</p>
        <h2 className="text-2xl font-bold text-white">{boss ? t.bossTitle : t.npcTitle}</h2>
        <p>{boss ? t.bossLead : t.npcLead}</p>
      </header>
      <div className="grid gap-5 lg:grid-cols-[1fr_minmax(320px,42%)]">
        {boss ? (
          <ol className="space-y-4">
            {t.steps.map((step, i) => (
              <li key={step} className="flex items-start gap-3">
                <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-full bg-teal-300 text-sm font-bold text-slate-950">{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        ) : (
          <dl className="space-y-4">
            {destinations.map(([label, hint]) => (
              <div key={label}>
                <dt className="font-semibold text-amber-200">{label}</dt>
                <dd>{hint}</dd>
              </div>
            ))}
          </dl>
        )}
        <figure className="mx-auto max-w-lg">
          <Link href={guide + "#jiangnan-map"} className="block text-emerald-200 underline underline-offset-4">
            <Image unoptimized loading="lazy" src={diagram} alt={t.alt} width={760} height={552} className="h-auto w-full rounded-xl" />
            <span className="inline-block py-2 font-semibold">{t.map} →</span>
          </Link>
          <figcaption className="text-xs leading-relaxed text-slate-300">{t.caption}</figcaption>
        </figure>
      </div>
      {boss && (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-amber-300/30 bg-amber-300/5 p-4">
            <h3 className="font-semibold text-amber-200">{t.first}</h3>
            <ul lang="en" className="mt-2 list-disc pl-5">
              <li>Decoration · Crane’s Trace</li>
              <li>Medicinal Rumors ×3</li>
              <li>Inner Way Note: Custom Chest ×5</li>
              <li>Echo Jade ×20</li>
            </ul>
          </div>
          <div className="rounded-xl border border-sky-300/30 bg-sky-300/5 p-4">
            <h3 className="font-semibold text-sky-200">{t.trial}</h3>
            <p className="mt-2">{t.challenge}</p>
          </div>
        </div>
      )}
      <div className="flex flex-wrap gap-x-5 gap-y-3 font-semibold text-emerald-200 underline underline-offset-4">
        <Link href={related + (boss ? "#hangzhou-characters" : "#chen-zixi")}>{boss ? t.npcLink : t.bossLink}</Link>
        <Link href={guide + "#blood-and-silk"}>{t.campaign}</Link>
      </div>
      <p className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-300">
        <a className="underline" href={jiangnanSources.overview}>{t.sources} · 2026-12-25 (EN)</a>
        <a className="underline" href={publisherPreview}>Xbox Wire · 2026-12-04 (EN)</a>
      </p>
    </section>
  );
}
