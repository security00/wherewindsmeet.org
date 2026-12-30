import Link from "next/link";
import { buildLocalizedPath } from "@/i18n/routing.mjs";
import { jiangnanSources } from "@/lib/jiangnan-update";

const copy = {
  en: {
    news: "Jiangnan is open. Where should you start?",
    patch: "What changed on December 25?",
    entry: "Hangzhou is the first stop in Jiangnan. At level 32, finish For Whom Does He Return in Qinghe and follow A View Once Known to enter the region.",
    guide: "Unlock Hangzhou and find it on the map",
    campaign: "Blood and Silk is a separate campaign. For more direction, pick Guided Mode. You can still leave the main route to look for hidden rewards.",
    modes: "Compare campaign modes",
    events: "Game of Fates and event deadlines",
    game: "Open Event → Game of Fates after reaching level 10, completing Another New Wing in Qinghe and finishing The Mystery on the Board tutorial. Practice solo against AI or join a group. The published end date is January 29, 2027. Check the client for the local cutoff.",
    fixes: "Shared Horizons switches to a calendar-month reset on January 1, 2027 (UTC+8). The December 25 notice also reported room creation problems in Whispering Lounge. Check in game for the current status.",
    draw: "Dragon’s Vigil is a chance-based draw in Echoes of New Year. The publisher lists January 25, 2027 (UTC+8) as the end date. Check the event timer before spending Felicitous Melody.",
    sources: "Official English sources",
    overview: "Update overview",
    letter: "Campaign design (spoilers)",
    changes: "Fixes",
    looks: "Draw schedule",
    more: "See events and fixes",
    back: "Read the campaign news",
  },
  vi: {
    news: "Giang Nam đã mở, nên bắt đầu từ đâu?",
    patch: "Bản cập nhật ngày 25/12 có gì mới?",
    entry: "Hàng Châu là điểm đến đầu tiên ở Giang Nam. Khi đạt cấp 32, hãy hoàn thành For Whom Does He Return ở Thanh Hà rồi theo nhiệm vụ A View Once Known để vào vùng mới.",
    guide: "Cách mở Hàng Châu và tìm trên bản đồ",
    campaign: "Blood and Silk là chiến dịch riêng. Chọn Guided Mode nếu bạn cần chỉ đường. Bạn vẫn có thể rời tuyến chính để tìm phần thưởng ẩn.",
    modes: "So sánh hai chế độ chiến dịch",
    events: "Game of Fates và thời hạn sự kiện",
    game: "Đạt cấp 10, hoàn thành Another New Wing ở Thanh Hà và phần hướng dẫn The Mystery on the Board rồi vào Event → Game of Fates. Bạn có thể tập một mình với máy hoặc chơi theo nhóm. Ngày kết thúc được công bố là 29/01/2027. Hãy kiểm tra giờ cụ thể trong game.",
    fixes: "Từ ngày 01/01/2027 (UTC+8), Shared Horizons sẽ làm mới theo tháng dương lịch. Thông báo ngày 25/12 cũng ghi nhận lỗi tạo phòng Whispering Lounge. Hãy kiểm tra tình trạng hiện tại trong game.",
    draw: "Dragon’s Vigil là trang phục có thể nhận qua quay thưởng trong Echoes of New Year. Nhà phát hành ghi ngày kết thúc là 25/01/2027 (UTC+8). Hãy xem đồng hồ sự kiện trước khi dùng Felicitous Melody.",
    sources: "Nguồn chính thức bằng tiếng Anh",
    overview: "Tổng quan bản cập nhật",
    letter: "Thiết kế chiến dịch (có tiết lộ nội dung)",
    changes: "Sửa lỗi",
    looks: "Lịch quay thưởng",
    more: "Xem sự kiện và bản sửa lỗi",
    back: "Đọc tin về chiến dịch",
  },
  de: {
    news: "Jiangnan ist offen. Wo geht es los?",
    patch: "Was hat sich am 25. Dezember geändert?",
    entry: "Hangzhou ist die erste Station in Jiangnan. Schließe ab Stufe 32 in Qinghe For Whom Does He Return ab und folge dann A View Once Known in die neue Region.",
    guide: "Hangzhou freischalten und auf der Karte finden",
    campaign: "Blood and Silk ist eine eigene Kampagne. Der Guided Mode gibt dir Wegpunkte. Du kannst trotzdem vom Hauptweg abweichen und versteckte Belohnungen suchen.",
    modes: "Kampagnenmodi vergleichen",
    events: "Game of Fates und Eventfristen",
    game: "Erreiche Stufe 10, schließe Another New Wing in Qinghe und das Tutorial The Mystery on the Board ab. Öffne dann Event → Game of Fates. Du kannst allein gegen die KI üben oder in einer Gruppe spielen. Als Enddatum ist der 29. Januar 2027 angegeben. Die genaue Ortszeit findest du im Spiel.",
    fixes: "Ab dem 1. Januar 2027 (UTC+8) wird Shared Horizons nach Kalendermonaten zurückgesetzt. Am 25. Dezember meldete das Team auch Probleme beim Erstellen von Räumen in der Whispering Lounge. Prüfe den aktuellen Stand im Spiel.",
    draw: "Bei Echoes of New Year kannst du Dragon’s Vigil per Zufallsziehung erhalten. Als Enddatum nennt der Anbieter den 25. Januar 2027 (UTC+8). Prüfe den Countdown, bevor du Felicitous Melody ausgibst.",
    sources: "Offizielle Quellen auf Englisch",
    overview: "Update-Übersicht",
    letter: "Kampagnendesign (Spoiler)",
    changes: "Fehlerbehebungen",
    looks: "Zeitraum der Ziehung",
    more: "Events und Fehlerbehebungen ansehen",
    back: "Neuigkeiten zur Kampagne lesen",
  },
};

export function JiangnanUpdate({ locale, patch = false }: { locale: keyof typeof copy; patch?: boolean }) {
  const t = copy[locale];
  const guide = buildLocalizedPath("/guides/jiangnan-hangzhou", locale);
  const other = buildLocalizedPath(patch ? "/news" : "/guides/patch-notes", locale);
  const links = patch
    ? [[t.overview, "2026-12-25", jiangnanSources.overview], [t.changes, "2026-12-25", jiangnanSources.fixes], [t.looks, "2026-12-23", jiangnanSources.draws]]
    : [[t.overview, "2026-12-25", jiangnanSources.overview], [t.letter, "2026-12-29", jiangnanSources.campaign]];

  return (
    <section id="version-2-5-2" className="scroll-mt-24 space-y-4 rounded-3xl border border-emerald-400/30 bg-slate-950/90 p-5 text-sm leading-6 text-slate-200 sm:p-8">
      <p className="text-xs font-semibold tracking-wider text-emerald-200">Global · 2.5.2 · Blossoms in Bloom · <time dateTime="2026-12-25">2026-12-25</time></p>
      <h2 className="text-balance text-2xl font-semibold text-white">{patch ? t.patch : t.news}</h2>
      <p>{t.entry}</p>
      <Link className="inline-block font-semibold text-emerald-200 underline" href={`${guide}#unlock`}>{t.guide}</Link>
      {patch ? (
        <>
          <h3 id="game-of-fates" className="scroll-mt-24 text-lg font-semibold text-white">{t.events}</h3>
          <p>{t.game}</p>
          <Link className="inline-block text-emerald-200 underline" href={buildLocalizedPath("/guides/game-of-fates", locale)!}>
            {locale === "de" ? "Raumgröße und Rollen prüfen" : locale === "vi" ? "Chọn phòng và xem vai trò" : "Check room size and roles"}
          </Link>
          <p>{t.draw}</p>
          <p>{t.fixes}</p>
        </>
      ) : (
        <>
          <p>{t.campaign}</p>
          <Link className="inline-block text-emerald-200 underline" href={`${guide}#blood-and-silk`}>{t.modes}</Link>
        </>
      )}
      <p><Link className="text-amber-200 underline" href={`${other}#version-2-5-2`}>{patch ? t.back : t.more}</Link></p>
      <div className="space-y-1 border-t border-slate-700 pt-3 text-xs leading-5">
        <p>{t.sources}</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sky-200">
          {links.map(([label, day, url]) => <li key={url}><a className="underline" href={url}>{label} · <time dateTime={day}>{day}</time></a></li>)}
        </ul>
      </div>
    </section>
  );
}
