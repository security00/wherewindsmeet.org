import Link from "next/link";
import { jiangnanSources } from "@/lib/jiangnan-update";
import { buildLocalizedPath } from "@/i18n/routing.mjs";
import { localText, type GuideLanguage } from "@/lib/wardrobe";
import { FatesRoom } from "./FatesRoom";

export function GameOfFatesGuide({language}: { language: GuideLanguage }) {
  const t = localText(language);
  const roles = [
    ["The Court", t("Complete investigation tasks together or identify all Assassins.", "Erledigt gemeinsam die Ermittlungsaufgaben oder enttarnt alle Assassins.", "Cùng hoàn thành nhiệm vụ điều tra hoặc tìm ra toàn bộ Assassins."),
      t("Report the last place and time you saw a player. Separate what you saw from what others said.",
        "Nenne Ort und Zeitpunkt deiner letzten Sichtung. Trenne Beobachtungen von Aussagen anderer.",
        "Nêu nơi và lúc cuối nhìn thấy người chơi. Tách điều tự thấy khỏi lời kể.")],
    ["Assassins", t("Use sabotage, secret passages and eliminations to disrupt the investigation.",
        "Stört die Ermittlungen mit Sabotage, Geheimgängen und gezielten Ausschaltungen.",
        "Dùng phá hoại, lối bí mật và loại đối thủ để cản trở điều tra."),
      t("Learn the exits in solo practice before relying on a shortcut.",
        "Teste Ausgänge im Solotraining, bevor du auf eine Abkürzung vertraust.",
        "Luyện solo để nhớ các lối ra trước khi dùng đường tắt.")],
    ["Wanderers", t("Your assigned role has its own solo victory condition.",
        "Deine Rolle hat eine eigene Siegbedingung für dich allein.",
        "Vai trò của bạn có điều kiện thắng cá nhân riêng."),
      t("Recheck your own objective before following a majority vote.",
        "Prüfe dein Ziel, bevor du mit der Mehrheit abstimmst.",
        "Đọc lại mục tiêu của mình trước khi bỏ phiếu theo số đông.")],
  ];
  const steps = [
    t("Reach level 10. Finish Another New Wing in Qinghe.", "Erreiche Stufe 10 und beende Another New Wing in Qinghe.", "Đạt cấp 10 và hoàn thành Another New Wing tại Thanh Hà."),
    t("Complete the tutorial The Mystery on the Board.", "Schließe das Tutorial The Mystery on the Board ab.", "Hoàn thành hướng dẫn The Mystery on the Board."),
    "Event → Game of Fates → Cloudborn Inn",
  ];
  return (
    <article className="mx-auto max-w-5xl space-y-8 leading-7 text-slate-200">
      <header className="space-y-4">
        <p className="text-sm uppercase tracking-wide text-amber-200">Global · 2.5.2 · 2026-12-25 → 2027-01-29 04:59:59</p>
        <h1 className="text-3xl font-bold text-white sm:text-4xl">{t("Game of Fates – unlock, rooms and factions", "Game of Fates – Freischaltung, Räume und Fraktionen", "Game of Fates – Cách mở, chọn phòng và phe")}</h1>
        <p>{t("Can’t enter? Check both quests first. Use the event timer for the local cutoff. The overview omits the time zone.",
          "Kein Zugang? Prüfe beide Quests. Die Übersicht nennt keine Zeitzone. Für die lokale Frist gilt der Timer im Spiel.",
          "Chưa vào được? Kiểm tra cả hai nhiệm vụ. Thông báo không ghi múi giờ nên hãy xem thời hạn trong game.")}</p>
        <ol className="grid gap-3 sm:grid-cols-3">{steps.map((step, i) =>
          <li key={step} className="rounded-2xl border border-slate-700 bg-slate-900 p-4"><b className="block font-mono text-amber-200">0{i+1}</b>{step}</li>
        )}</ol>
      </header>
      <FatesRoom language={language} />
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white">{t("23 identities, three factions", "23 Identitäten, drei Fraktionen", "23 vai trò, ba phe")}</h2>
        <div className="grid gap-3 md:grid-cols-3">
          {roles.map(([name, goal, advice]) => (
            <div key={name} className="space-y-3 rounded-2xl border border-slate-700 bg-slate-900 p-4">
              <h3 className="font-bold text-amber-100">{name}</h3><p>{goal}</p>
              <p className="border-t border-slate-700 pt-3 text-sm text-emerald-200"><b>{t("Tip", "Tipp", "Mẹo")} · </b>{advice}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-white">{t("How do I call a meeting?", "Wie rufe ich eine Versammlung ein?", "Làm sao để gọi họp?")}</h2>
        <p>{t("Discover a victim or strike the drum in the main hall. At the meeting, compare sightings and vote on exile. A useful first question is who saw the same player next.",
          "Entdecke ein Opfer oder schlage die Trommel in der Haupthalle. Vergleicht Beobachtungen und stimmt über die Verbannung ab. Frage zuerst, wer die Person als Nächstes gesehen hat.",
          "Tìm thấy nạn nhân hoặc đánh trống ở sảnh chính để gọi họp. Đối chiếu lời kể rồi bỏ phiếu trục xuất. Thử hỏi ai nhìn thấy người đó tiếp theo.")}</p>
        <h2 className="text-2xl font-bold text-white">{t("Still missing an advanced role?", "Fehlt noch eine fortgeschrittene Rolle?", "Chưa mở được vai trò nâng cao?")}</h2>
        <p>{t("Play matches and check your Game of Fates Points milestones for the six advanced roles.",
          "Spiele Partien und prüfe bei Game of Fates Points die Meilensteine für die sechs fortgeschrittenen Rollen.",
          "Chơi các trận và xem mốc Game of Fates Points để mở sáu vai trò nâng cao.")}</p>
        <ul className="flex flex-wrap gap-2">{["Purifier","Constable","Hunter","Mole","Broker","Whisperer"].map(role =>
          <li key={role} className="rounded-full bg-slate-800 px-3 text-sm leading-8">{role}</li>
        )}</ul>
      </section>
      <footer className="flex flex-wrap gap-4 border-t border-slate-700 pt-5 text-sm text-emerald-200 [&_a]:underline">
        <Link href={buildLocalizedPath("/guides/patch-notes#game-of-fates",language)!}>2.5.2</Link>
        <Link href={buildLocalizedPath("/tools/reset-timer#event-calendar",language)!}>{t("Event dates","Eventfristen","Lịch sự kiện")}</Link>
        <a href={jiangnanSources.preview}>23 · {t("Developer letter","Entwicklerbrief","Thư nhà phát triển")} · 2026-12-16 (EN)</a>
        <a href={jiangnanSources.overview}>{t("Official rules","Offizielle Regeln","Luật chính thức")} · 2026-12-25 (EN)</a>
      </footer>
    </article>
  );
}
