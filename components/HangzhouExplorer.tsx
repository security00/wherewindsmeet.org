"use client";

import Image from "next/image";
import { useState } from "react";

type Locale = "en" | "de" | "vi";

// TH.GL → Central Plain → Hangzhou → Embed this map (2026-12-30).
// The embed takes center/zoom, not the full map's region parameter.
// Keep the visible attribution beneath it. https://www.th.gl/developers
const provider = "https://wherewindsmeet.th.gl";
const markers = ["boundary_stone", "quest,wandering_tale", "bishui_treasures", "hidden_path"] as const;
type Layer = (typeof markers)[number];
const trailer = "usQLGxswDps";

const copy = {
  en: {
    map: "Central%20Plain",
    heading: "Explore Hangzhou",
    guide: "Pick a layer to load the TH.GL map. Drag to move and zoom in to separate nearby pins. Changing layers returns to Hangzhou.",
    labels: ["Travel stones", "Quests", "Bishui treasures", "Hidden paths"],
    privacy: "The selected map or video connects to TH.GL or YouTube only when you open it. The provider may receive your IP address and use cookies.",
    video: "Watch the official Jiangnan trailer",
    sketch: "Back to sketch",
    full: "Open the full Hangzhou map",
    credit: "Community map by The Hidden Gaming Lair",
    openDiagram: "Open full diagram",
    diagramAlt: "On the Jiangnan map, West Lake lies left of Spring Breeze Lane. The lane is below Hundredfold Fair. Chen Manor sits lower, between the lake and the lane.",
    diagramCaption: "Hangzhou landmark sketch · Not to scale",
  },
  de: {
    map: "Zentralebene",
    heading: "Hangzhou erkunden",
    guide: "Wähle eine Ebene, um die TH.GL-Karte zu laden. Ziehe die Karte und zoome für einzelne Marker heran. Beim Wechsel der Ebene springt die Karte zurück nach Hangzhou.",
    labels: ["Reisepunkte", "Quests", "Bishui-Schätze", "Versteckte Wege"],
    privacy: "Erst beim Öffnen stellt die Karte oder das Video eine Verbindung zu TH.GL oder YouTube her. Der Anbieter kann deine IP-Adresse erhalten und Cookies verwenden.",
    video: "Offiziellen Jiangnan-Trailer ansehen",
    sketch: "Zurück zur Skizze",
    full: "Ganze Karte von Hangzhou öffnen",
    credit: "Community-Karte von The Hidden Gaming Lair",
    openDiagram: "Skizze in voller Größe öffnen",
    diagramAlt: "Auf der Jiangnan-Karte liegt der Westsee (West Lake) links von Spring Breeze Lane. Die Gasse liegt unterhalb von Hundredfold Fair. Chen Manor liegt weiter unten zwischen See und Gasse.",
    diagramCaption: "Hangzhou im Überblick · Nicht maßstabsgetreu",
  },
  vi: {
    map: "Trung%20Nguy%C3%AAn",
    heading: "Khám phá Hàng Châu",
    guide: "Chọn một lớp để tải bản đồ TH.GL. Kéo để di chuyển và phóng to để tách các điểm gần nhau. Khi đổi lớp, bản đồ sẽ trở về Hàng Châu.",
    labels: ["Điểm dịch chuyển", "Nhiệm vụ", "Kho báu Bishui", "Lối đi ẩn"],
    privacy: "Chỉ khi bạn mở bản đồ hoặc video, trình duyệt mới kết nối với TH.GL hoặc YouTube. Nhà cung cấp có thể nhận địa chỉ IP và sử dụng cookie.",
    video: "Xem trailer chính thức của Giang Nam",
    sketch: "Quay lại sơ đồ",
    full: "Mở bản đồ đầy đủ của Hàng Châu",
    credit: "Bản đồ cộng đồng của The Hidden Gaming Lair",
    openDiagram: "Mở sơ đồ kích thước đầy đủ",
    diagramAlt: "Trên bản đồ Giang Nam, Tây Hồ (West Lake) nằm bên trái Spring Breeze Lane. Con phố này ở dưới Hundredfold Fair. Chen Manor nằm thấp hơn, giữa hồ và phố.",
    diagramCaption: "Sơ đồ Hàng Châu · Không theo tỷ lệ",
  },
} as const;

export function HangzhouExplorer({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [view, setView] = useState<Layer | "trailer" | "sketch">("sketch");
  const site = provider + (locale === "en" ? "" : "/" + locale);
  const map = "/maps/" + t.map;
  const landmarks = "/guides/jiangnan-hangzhou/landmarks" + (locale === "en" ? "" : "-" + locale) + ".svg";
  const button = "min-h-11 rounded-xl border border-slate-600 bg-slate-900 px-1 sm:px-3 py-2 text-sm font-semibold leading-5 [overflow-wrap:anywhere] text-emerald-100 hover:border-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white aria-pressed:border-emerald-200 aria-pressed:bg-emerald-200 aria-pressed:text-slate-950";

  return (
    <div data-hangzhou={view} className="min-w-0 rounded-3xl border border-emerald-400/30 bg-slate-950/90">
      <div className="grid min-w-0 items-center gap-3 lg:grid-cols-[minmax(18rem,0.8fr)_minmax(0,1.3fr)]">
        <div className="min-w-0 space-y-3 p-4 sm:p-6">
          <h3 className="text-xl font-bold text-slate-50">{t.heading}</h3>
          <p className="text-sm leading-6 text-slate-200">{t.guide}</p>
          <div role="group" aria-label={t.heading} className="grid grid-cols-2 gap-2">
            {markers.map((type, index) => (
              <button key={type} type="button" aria-pressed={view === type} className={button}
                onClick={() => setView(type)}>
                {t.labels[index]}
              </button>
            ))}
          </div>
          <button type="button" aria-pressed={view === "trailer"} className={button + " w-full"}
            onClick={() => setView("trailer")}>
            <span aria-hidden="true">▶ </span>{t.video}
          </button>
          <p className="text-xs leading-5 text-slate-300">{t.privacy}</p>
          {view !== "sketch" && (
            <button type="button" className="min-h-11 text-sm font-semibold text-amber-100 underline" onClick={() => setView("sketch")}>
              {t.sketch}
            </button>
          )}
        </div>

        {view === "sketch" ? (
          <figure className="min-w-0 overflow-hidden rounded-3xl">
            <Image unoptimized loading="eager" src={landmarks} width={760} height={552} alt={t.diagramAlt} className="h-auto w-full" />
            <figcaption className="space-y-1 px-4 py-3 text-sm leading-6 text-slate-300">
              <p className="font-semibold text-amber-100">{t.diagramCaption}</p>
              <p aria-hidden="true">{t.diagramAlt}</p>
              <a href={landmarks} className="inline-block py-1 text-emerald-200 underline">{t.openDiagram}</a>
            </figcaption>
          </figure>
        ) : view === "trailer" ? (
          <iframe
            title={t.video}
            src={"https://www.youtube-nocookie.com/embed/" + trailer + "?playsinline=1&autoplay=1"}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="aspect-video min-h-[200px] w-full rounded-2xl border-0"
          />
        ) : (
          <iframe
            key={view}
            title={t.heading + " · " + t.labels[markers.indexOf(view)] + " · TH.GL"}
            src={site + "/embed" + map + "?center=-5384.48,3788.5&zoom=2.64&types=" + view + ",region_names"}
            sandbox="allow-scripts allow-same-origin allow-popups"
            referrerPolicy="no-referrer"
            allowFullScreen
            className="h-[clamp(340px,60svh,540px)] w-full rounded-2xl border-0"
          />
        )}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 border-t border-slate-700 px-4 py-3 text-sm leading-6 text-slate-300">
        <p>
          <a className="text-emerald-200 underline" href={site + map + "?region=region_100501"} target="_blank" rel="noreferrer">{t.full} ↗</a>
          {" · "}{t.credit} (TH.GL)
        </p>
        <a className="text-emerald-200 underline" href={"https://www.youtube.com/watch?v=" + trailer} target="_blank" rel="noreferrer">
          Where Winds Meet · YouTube ↗
        </a>
      </div>
    </div>
  );
}
