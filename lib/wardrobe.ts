// Dates without an explicit publisher offset must never pass through Date.parse.
const official = "https://www.wherewindsmeetgame.com/news/official/";
const overview = "Jiangnan1225";
export type GuideLanguage = "en" | "de" | "vi";
export function localText(language: GuideLanguage) {
  return (en: string, de: string, vi: string) => ({ en, de, vi })[language];
}

export function wardrobe(language: GuideLanguage) {
  const t = localText(language);
  const gate = t("Level 10 + Another New Wing", "Stufe 10 + Another New Wing", "Cấp 10 + Another New Wing");
  const events = [
    {
      name: "Windtail Express", kind: "play", source: "AcrossAutumnWaters", end: "2027-01-14 04:59:59",
      route: [t("Log in", "Einloggen", "Đăng nhập"), t("Preview all 12", "12 Vorschauen", "Xem 12 bộ"), t("Pick one", "Eins auswählen", "Chọn một bộ")],
      note: t("One anniversary outfit per selection. Check Flicker of Faces against the other options before confirming. The choice is final.",
        "Zum Jubiläum gibt es ein Outfit zur Wahl. Vergleiche Flicker of Faces vor dem Bestätigen mit den anderen Sets. Die Wahl ist endgültig.",
        "Quà kỷ niệm cho chọn một bộ. Hãy so sánh Flicker of Faces với các bộ khác trước khi xác nhận vì không thể đổi lại."),
    },
    {
      name: "Dragon’s Vigil", kind: "draw", source: "1225appearance", end: "2027-01-25 (UTC+8)",
      route: ["Echoes of New Year", "Felicitous Melody", t("Chance draw", "Zufallsziehung", "Quay ngẫu nhiên")],
      note: t("A draw can also yield Springtide Bell. Check Echo Shop for Dragon’s Vigil or Spring’s Harbinger before the event ends. Unused bells convert to Echo Jade.",
        "Ziehungen können auch Springtide Bell bringen. Prüfe im Echo Shop vor Ablauf Dragon’s Vigil und Spring’s Harbinger. Übrige Glocken werden zu Echo Jade.",
        "Khi quay có thể nhận Springtide Bell. Xem Dragon’s Vigil hoặc Spring’s Harbinger trong Echo Shop trước hạn. Chuông còn lại sẽ đổi thành Echo Jade."),
    },
    {
      name: "Steps of Spring", kind: "play", source: overview, end: "2027-01-29 04:59:59",
      route: ["Beyond the Bounds", "Azure Cloud Leaves", "Boundless Bazaar"],
      note: gate + ". " + t("Play Body Shaping, Martial Practice or Mind Game. Check the set price in the bazaar before spending leaves on individual pieces.",
        "Spiele Body Shaping, Martial Practice oder Mind Game. Prüfe zuerst den Setpreis im Basar, bevor du Blätter für Einzelteile ausgibst.",
        "Chơi Body Shaping, Martial Practice hoặc Mind Game để tích lá. Xem giá cả bộ trong chợ trước khi dùng lá đổi từng món."),
    },
    {
      name: "Twilight Gaze", kind: "play", source: overview, end: "2027-01-29 04:59:59",
      route: ["Your Legend Resounds", "Martial Harmony", "Chorus Corner"],
      note: gate + ". " + t("Earn Martial Harmony in this event and exchange it for earrings. Forest Ape is a separate dynamic accessory in the same shop.",
        "Tausche die im Event verdiente Martial Harmony gegen Ohrringe. Forest Ape ist ein separates dynamisches Accessoire im selben Laden.",
        "Tích Martial Harmony trong sự kiện và đổi khuyên tai. Forest Ape là phụ kiện động riêng trong cùng cửa hàng."),
    },
    {
      name: "Whisper of Spring", kind: "shop", source: "1218appearance", end: "2027-03-18 04:59 (UTC+8)", instant: "2027-03-18T04:59:00+08:00",
      route: ["Draw Shop", t("Hairstyle", "Frisur", "Kiểu tóc")],
      note: t("This listing is for the hair. The Galloping Fortune outfit has its own listing. Check the shop currency before exchanging.",
        "Diese Frist gilt für die Frisur. Galloping Fortune ist ein eigenes Outfit. Prüfe die Währung vor dem Tausch.",
        "Mốc này áp dụng cho tóc. Bộ Galloping Fortune được bán riêng. Kiểm tra loại tiền trong cửa hàng trước khi đổi."),
    },
    {
      name: "Spring’s Bounty", kind: "play", source: overview,
      route: [t("Level 32", "Stufe 32", "Cấp 32"), "For Whom Does He Return", "A View Once Known"],
      note: t("Finish the Qinghe chapter, then complete the Jiangnan prologue for this accessory. Steps of Spring is a different reward.",
        "Schließe das Qinghe-Kapitel und dann den Jiangnan-Prolog für dieses Accessoire ab. Steps of Spring ist eine andere Belohnung.",
        "Hoàn thành chương Thanh Hà rồi kết thúc mở đầu Giang Nam để lấy phụ kiện này. Steps of Spring là phần thưởng khác."),
    },
    {
      name: "Stalwart Virtue", kind: "tier", source: "1218appearance",
      route: ["Echoes of New Year", t("Advanced tier", "Erweiterte Stufe", "Bậc nâng cao")],
      note: t("The publisher requires the advanced tier. Check its cost in the event. The notice gives a start but no end time for this reward.",
        "Erfordert die erweiterte Stufe. Prüfe den Preis im Event. Die Ankündigung nennt für diese Belohnung nur den Start.",
        "Cần mở bậc nâng cao. Xem chi phí trong sự kiện. Thông báo chỉ nêu thời điểm bắt đầu cho phần thưởng này."),
    },
    {
      name: "Persimmon Bliss", kind: "tier", source: "1210appearance", end: "2027-01-07",
      route: ["Battle Pass", t("Outfit set", "Outfit-Set", "Bộ trang phục")],
      note: t("Check the pass reward track and required level first. The notice does not promise this set on the free track.",
        "Prüfe Belohnungsstufe und benötigtes Level. Die Meldung verspricht dieses Set nicht auf der kostenlosen Stufe.",
        "Xem nhánh thưởng và cấp yêu cầu. Thông báo không xác nhận bộ này nằm ở nhánh miễn phí."),
    },
    {
      name: "Gilded Orchid", kind: "shop", source: "1210appearance", end: "2027-01-11",
      route: ["Jiangnan", t("Commemorative set", "Sonderset", "Bộ kỷ niệm")],
      note: t("Check the set preview for included pieces. The publisher lists Frostmoon Cascade hair separately.",
        "Prüfe die Teile in der Setvorschau. Die Frisur Frostmoon Cascade wird separat aufgeführt.",
        "Xem từng món trong bộ. Thông báo liệt kê riêng tóc Frostmoon Cascade."),
    },
    {
      name: "Ebon Scales", kind: "draw", source: "1126appearance", end: "2027-02-24 04:59:59 (UTC+8)", instant: "2027-02-24T04:59:59+08:00",
      route: [t("Draw set", "Ziehungsset", "Bộ quay thưởng"), t("Check odds", "Chancen prüfen", "Xem xác suất")],
      note: t("Use the Ebon Scales banner details for odds and currency. Its deadline differs from Dragon’s Vigil.",
        "Prüfe Chancen und Währung direkt bei Ebon Scales. Für Dragon’s Vigil gilt eine andere Frist.",
        "Xem xác suất và tiền tệ ở mục Ebon Scales. Hạn của bộ này khác Dragon’s Vigil."),
    },
  ] as const;
  return events.map(item => ({...item, href: official + item.source + ".html"}));
}

export function eventDates(language: GuideLanguage) {
  const t = localText(language);
  return [
    { name: "Shared Horizons", end: "2027-01-01 (UTC+8)", href: official + "BlossomsinBloomPatchNotes.html",
      note: t("Switch to calendar-month resets. This applies to Shared Horizons only.", "Umstellung auf Kalendermonate. Gilt nur für Shared Horizons.", "Chuyển sang đặt lại theo tháng dương lịch, chỉ áp dụng cho Shared Horizons.") },
    { name: "Lord Yushan’s Gifts", end: "2027-01-13 04:59:59", href: official + overview + ".html",
      note: t("Level 10 and Another New Wing. Collect celebration coins in Hangzhou for event rewards.", "Stufe 10 und Another New Wing. Sammle Festmünzen in Hangzhou für Eventbelohnungen.", "Cấp 10 và Another New Wing. Nhặt xu mừng lễ ở Hàng Châu để nhận thưởng sự kiện.") },
    { name: "Astral Array: Orion Shift", end: "2027-01-07 04:59:59 (UTC+8)", instant: "2027-01-07T04:59:59+08:00", href: official + "1126appearance.html",
      note: t("Spear skin discount ends. The listing runs until May 25, 2027, 04:59:59 UTC+8.", "Ende des Rabatts für den Speer-Skin. Er bleibt bis 25. Mai 2027 um 04:59:59 UTC+8 erhältlich.", "Hết giảm giá ngoại hình thương. Vẫn được bán đến 04:59:59 ngày 25/05/2027 (UTC+8).") },
    ...wardrobe(language).filter(item => "end" in item),
    { name: "Game of Fates", end: "2027-01-29 04:59:59", href: official + overview + ".html",
      note: t("Play matches to unlock the 13-player mode through points.", "Schalte mit Punkten aus Partien den Modus für 13 Personen frei.", "Tích điểm qua các trận để mở chế độ 13 người.") },
  ].sort((a,b) => a.end < b.end ? -1 : a.end > b.end ? 1 : 0);
}

// Only explicit instants are portable between zones. Preserve publisher precision.
export function localDeadline(instant: string, language: GuideLanguage, timeZone: string) {
  if (!/(?:Z|[+-]\d\d:\d\d)$/.test(instant)) return;
  return new Intl.DateTimeFormat(language, {
    dateStyle: "medium", timeStyle: instant.endsWith(":00+08:00") ? "short" : "medium", timeZone,
  }).format(new Date(instant));
}
