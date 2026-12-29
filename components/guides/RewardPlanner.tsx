"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { eventDates, localDeadline, localText, wardrobe, type GuideLanguage } from "@/lib/wardrobe";

const link = "font-semibold text-emerald-300 underline underline-offset-4";
const frame = "scroll-mt-24 space-y-4 rounded-3xl border border-slate-700 bg-slate-950/90 p-4 text-sm leading-relaxed text-slate-200 sm:p-6";
const prefix = (lang: GuideLanguage) => ({en: "", de: "/de", vi: "/vn"})[lang];
const key = "wwm-guide-marks-v1";
const changed = "wwm-guide-marks";
const empty = () => "";
function subscribe(refresh: () => void) {
  window.addEventListener("storage", refresh);
  window.addEventListener(changed, refresh);
  return () => {
    window.removeEventListener("storage", refresh);
    window.removeEventListener(changed, refresh);
  };
}
function read() {
  try { return localStorage.getItem(key) || ""; } catch { return ""; }
}

function useMarks() {
  const stored = useSyncExternalStore(subscribe, read, empty);
  const [temporary, setTemporary] = useState<string>();
  const marks = new Set((temporary ?? stored).split("|").filter(Boolean));
  function toggle(id: string) {
    const next = new Set(marks);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    const value = [...next].join("|");
    try {
      localStorage.setItem(key, value);
      window.dispatchEvent(new Event(changed));
      setTemporary(undefined);
    } catch { setTemporary(value); }
  }
  return { marks, toggle, temporary: temporary !== undefined };
}

function storageNote(language: GuideLanguage, temporary: boolean) {
  const t = localText(language);
  return temporary
    ? t("Storage unavailable. Checks last until you leave.", "Speicher gesperrt. Häkchen gelten nur bis zum Verlassen der Seite.", "Không thể lưu. Dấu chọn sẽ mất khi rời trang.")
    : t("Checks stay in this browser until cleared.", "Häkchen bleiben bis zum Löschen in diesem Browser.", "Dấu chọn được lưu trong trình duyệt này cho đến khi xóa.");
}

function zoneNote(language: GuideLanguage) {
  return localText(language)("Times without a zone are printed as published. Check the in-game timer for your cutoff.",
    "Uhrzeiten ohne Zeitzone stehen wie veröffentlicht. Prüfe die Frist im Spiel.",
    "Mốc không ghi múi giờ được giữ nguyên theo thông báo. Xem đồng hồ trong game để biết hạn thực tế.");
}

// A key for the two shops. These original line symbols identify currencies,
// not reproductions of the in-game artwork.
function ExchangeKey({language}: { language: GuideLanguage }) {
  const t = localText(language);
  return (
    <figure className="rounded-2xl bg-gradient-to-br from-emerald-950/80 to-slate-900 p-4">
      <figcaption className="font-semibold text-emerald-100">
        {t("Which shop takes my currency?", "Welcher Laden nimmt meine Währung?", "Đổi tiền sự kiện ở đâu?")}
      </figcaption>
      {[
        ["Azure Cloud Leaves", "Boundless Bazaar", "Steps of Spring"],
        ["Martial Harmony", "Chorus Corner", "Twilight Gaze"],
      ].map(([money, shop, item], i) => (
        <div key={money} className="mt-3 grid grid-cols-[2.25rem_minmax(0,1fr)] items-center gap-2 border-t border-slate-600/60 pt-3 sm:grid-cols-[2.5rem_1fr_1fr_1fr]">
          <svg viewBox="0 0 48 48" className={i ? "text-amber-200" : "text-emerald-300"} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            {i ? <><circle cx="24" cy="24" r="18" /><path d="M12 34 32 14l4-1-1 4-20 20m-1-23 20 20M11 29l8 8m10 0 8-8M12 13l4 1-2 3z" /></>
              : <path d="M10 38Q1 14 40 6Q41 44 10 38ZM5 43 33 14M17 31l-1-10m7 4 9 1" />}
          </svg>
          <b>{money}</b>
          <span className="col-start-2 sm:col-start-auto"><span aria-hidden>→ </span>{shop}</span>
          <span className="col-start-2 text-amber-100 sm:col-start-auto"><span aria-hidden>→ </span>{item}</span>
        </div>
      ))}
    </figure>
  );
}

export function WardrobeGuide({ language, free = false }: { language: GuideLanguage; free?: boolean }) {
  const t = localText(language);
  const [filter, setFilter] = useState("all");
  const { marks, toggle, temporary } = useMarks();
  const labels = {
    all: t("All", "Alle", "Tất cả"), play: t("Earn in game", "Erspielbar", "Qua trò chơi"),
    tier: t("Pass / tier", "Pass / Stufe", "Thẻ / bậc"), draw: t("Chance", "Zufall", "Ngẫu nhiên"),
    shop: t("Shop / listing", "Shop / Angebot", "Cửa hàng / niêm yết"), saved: t("Saved", "Gemerkt", "Đã lưu"),
  };
  const base = prefix(language);
  const items = wardrobe(language).filter(item => free
    ? item.kind === "play" && (language !== "en" || item.name !== "Windtail Express")
    : filter === "all" || filter === item.kind || (filter === "saved" && marks.has(item.name)));
  return (
    <section id="reward-paths" className={frame}>
      <h2 className="text-xl font-semibold text-white">{free
        ? t("A set, earrings or a quest accessory?", "Set, Ohrringe oder Quest-Accessoire?", "Chọn bộ đồ, khuyên tai hay phụ kiện nhiệm vụ?")
        : t("Outfits and accessories by unlock method", "Outfits und Accessoires nach Freischaltung", "Trang phục và phụ kiện theo cách nhận")}</h2>
      <p>{zoneNote(language)} {storageNote(language, temporary)}</p>
      {free && <ExchangeKey language={language} />}
      {!free && <div className="flex flex-wrap gap-2">
        {Object.entries(labels).map(([id, label]) => (
          <button type="button" key={id} aria-pressed={filter === id} onClick={() => setFilter(id)}
            className="min-h-11 rounded-full border border-slate-600 px-3 aria-pressed:border-emerald-300 aria-pressed:bg-emerald-300 aria-pressed:text-slate-950">
            {label}
          </button>
        ))}
      </div>}
      <div className="grid gap-3 lg:grid-cols-2">
        {items.map(item => (
          <article key={item.name} className="flex min-w-0 flex-col gap-3 rounded-2xl border border-slate-700 bg-slate-900/80 p-4">
            <div className="flex flex-wrap items-start justify-between gap-1">
              <h3 className="text-lg font-bold text-white">{item.name}</h3>
              <span className={item.kind === "play" ? "text-emerald-300" : "text-amber-200"}>{labels[item.kind]}</span>
            </div>
            <ol className="grid gap-1 sm:grid-flow-col sm:auto-cols-fr sm:items-stretch">
              {item.route.map((step, i) => (
                <li key={step} className="flex items-center gap-2 rounded-lg bg-slate-800 p-2 [overflow-wrap:anywhere]">
                  <span aria-hidden className="grid size-6 shrink-0 place-items-center rounded-full bg-emerald-950 font-mono text-emerald-200 ring-1 ring-emerald-500/60">{i+1}</span>
                  {step}
                </li>
              ))}
            </ol>
            <p>{item.note}</p>
            {"end" in item && <p className="text-amber-200">{t("Until", "Bis", "Đến")} {item.end}</p>}
            <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
              <a href={item.href} className={link} hrefLang="en">{t("Official notice", "Offizielle Meldung", "Thông báo chính thức")} (EN) ↗</a>
              <label className="flex min-h-11 cursor-pointer items-center gap-2">
                <input className="size-5 accent-emerald-400" type="checkbox" checked={marks.has(item.name)} onChange={() => toggle(item.name)} />
                {t("Save", "Merken", "Lưu")}<span className="sr-only"> {item.name}</span>
              </label>
            </div>
          </article>
        ))}
      </div>
      {!items.length && <p role="status">{t("Select All to save a look.", "Unter Alle kannst du Looks merken.", "Chọn Tất cả rồi lưu món bạn thích.")}</p>}
      <nav className="flex flex-wrap gap-4">
        <Link className={link} href={base + (free ? "/guides/cosmetics#reward-paths" : "/guides/free-outfits#free-sets")}>
          {free ? t("Compare all sources", "Alle Quellen vergleichen", "So sánh cách nhận") : t("Quest sets", "Quest-Sets", "Bộ từ nhiệm vụ")}
        </Link>
        <Link className={link} href={base + "/guides/jiangnan-hangzhou#unlock"}>{t("Jiangnan unlock", "Jiangnan freischalten", "Mở khóa Giang Nam")}</Link>
        <Link className={link} href={base + "/tools/reset-timer#event-calendar"}>{t("Event calendar", "Eventkalender", "Lịch sự kiện")}</Link>
      </nav>
    </section>
  );
}

export function EventCalendar({ language, zone }: {language: GuideLanguage; zone: string}) {
  const t = localText(language);
  return (
    <section id="event-calendar" className={frame}>
      <h2 className="text-xl font-semibold text-white">{t("Global event calendar", "Globaler Eventkalender", "Lịch sự kiện bản quốc tế")} · 2027</h2>
      <p>{zoneNote(language)} {t("Only precise deadlines are converted to", "Nur genaue Fristen werden umgerechnet für", "Chỉ đổi giờ khi có đủ dữ liệu sang múi giờ")} <b className="break-all">{zone}</b>.</p>
      <ol className="ml-2 border-l border-emerald-500/60">
        {eventDates(language).map(item => (
          <li key={item.name} className="relative grid gap-1 pb-5 pl-5 md:grid-cols-[15rem_1fr]">
            <span className="absolute -left-1.5 top-1.5 size-3 rounded-full bg-emerald-300 ring-4 ring-emerald-900" />
            <div>
              <div className="text-amber-200">{item.end}</div>
              {"instant" in item && typeof item.instant === "string" && <time dateTime={item.instant}>→ {localDeadline(item.instant, language, zone)}</time>}
            </div>
            <div><a href={item.href} hrefLang="en" className={link}>{item.name} (EN) ↗</a><p>{item.note}</p></div>
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap gap-4">
        <Link className={link} href={prefix(language) + "/guides/game-of-fates"}>Game of Fates · 5–15</Link>
        <Link className={link} href={prefix(language) + "/tools/checklist#jiangnan-checklist"}>{t("Jiangnan checklist", "Jiangnan-Checkliste", "Danh sách Giang Nam")}</Link>
        <Link className={link} href={prefix(language) + "/guides/cosmetics#reward-paths"}>{t("Compare outfits and save picks", "Outfits vergleichen und merken", "So sánh và lưu trang phục")}</Link>
      </div>
    </section>
  );
}

export function JiangnanChecklist({language}: {language: GuideLanguage}) {
  const { marks, toggle, temporary } = useMarks();
  const t = localText(language);
  const rows = [
    ["qinghe", t("Reach level 32 and finish For Whom Does He Return in Qinghe.", "Erreiche Stufe 32 und beende For Whom Does He Return in Qinghe.", "Đạt cấp 32 và hoàn thành For Whom Does He Return tại Thanh Hà.")],
    ["prologue", t("Complete A View Once Known and check for Spring’s Bounty.", "Schließe A View Once Known ab und prüfe, ob du Spring’s Bounty erhalten hast.", "Hoàn thành A View Once Known và kiểm tra phụ kiện Spring’s Bounty.")],
    ["journal", t("Open Journal in Jiangnan to check A Sprig of Spring.", "Öffne das Journal in Jiangnan für A Sprig of Spring.", "Mở Journal tại Giang Nam để xem A Sprig of Spring.")],
    ["lantern", t("Investigate the unlit Sky Lantern by the Ascending Leap stage for Drifting Lanterns.", "Untersuche für Drifting Lanterns die unbeleuchtete Himmelslaterne an der Bühne von Ascending Leap.", "Tìm manh mối Drifting Lanterns bên đèn trời chưa thắp gần sân khấu Ascending Leap.")],
  ];
  const count = rows.filter(([id]) => marks.has(id)).length;
  return (
    <section className={frame}>
      <h2 className="text-xl font-semibold text-white">{t("Exploration progress", "Erkundungsfortschritt", "Tiến độ khám phá")} · {count}/{rows.length}</h2>
      <p>{t("Separate from daily and weekly resets.", "Unabhängig vom Tages- und Wochenreset.", "Không bị đặt lại hàng ngày hoặc hàng tuần.")} {storageNote(language, temporary)}</p>
      <div className="flex gap-1" aria-hidden>{rows.map(([id]) => <span key={id} className={"h-2 flex-1 rounded-full " + (marks.has(id) ? "bg-emerald-400" : "bg-slate-700")} />)}</div>
      {rows.map(([id, text]) => <label key={id} className="flex min-h-11 cursor-pointer items-center gap-3">
        <input className="size-5 shrink-0 accent-emerald-400" type="checkbox" checked={marks.has(id)} onChange={() => toggle(id)} />{text}
      </label>)}
      <div className="flex flex-wrap gap-4">
        <Link className={link} href={prefix(language)+"/guides/jiangnan-hangzhou#jiangnan-map"}>{t("Open map", "Zur Karte", "Xem bản đồ")}</Link>
        <a className={link} href="https://www.wherewindsmeetgame.com/news/official/Jiangnan1225.html">{t("Official guide", "Offizieller Guide", "Hướng dẫn chính thức")} · 2026-12-25 (EN) ↗</a>
      </div>
    </section>
  );
}
