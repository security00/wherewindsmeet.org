"use client";

import { useState } from "react";
import { localText, type GuideLanguage } from "@/lib/wardrobe";

export function FatesRoom({ language }: {language: GuideLanguage}) {
  const t = localText(language);
  const [size, setSize] = useState(5);
  const seats = Array.from({ length: 15 }, (_, index) => index);
  const outcome = size === 1
    ? t("Choose solo practice with AI to learn the rooms and meeting controls.",
        "Übe allein mit der KI, um Räume und Versammlungen kennenzulernen.",
        "Chọn luyện tập với AI để làm quen các phòng và cách gọi họp.")
    : size < 5
      ? t("A custom room needs at least five. Invite more players or try the companion option.",
          "Für einen eigenen Raum brauchst du mindestens fünf. Lade weitere Spieler ein oder prüfe die Begleiteroption.",
          "Phòng tùy chỉnh cần ít nhất 5 người. Mời thêm bạn hoặc xem tùy chọn đồng hành.")
      : t("Your group fits a custom room. Choose the mic-free option if you want to play without voice.",
          "Eure Gruppe passt in einen eigenen Raum. Wählt bei Bedarf die Option ohne Mikrofon.",
          "Nhóm đủ người để mở phòng tùy chỉnh. Chọn chế độ không cần mic nếu không dùng thoại.");
  return (
    <section className="rounded-3xl border border-emerald-700/60 bg-emerald-950/25 p-5" id="room-size">
      <h2 className="text-xl font-semibold text-white">{t("Which mode fits my group?", "Welcher Modus passt zu uns?", "Nhóm nên chơi chế độ nào?")}</h2>
      <div className="grid items-center gap-4 sm:grid-cols-[minmax(13rem,0.75fr)_1fr]">
        <svg viewBox="0 0 280 224" className="mx-auto w-full max-w-72" role="img"
          aria-label={t("Group size out of 15", "Gruppengröße von 15", "Quy mô nhóm trên 15 người") + " · " + size + "/15"}>
          <ellipse cx="140" cy="112" rx="91" ry="67" fill="#102c2a" stroke="#588777" />
          <ellipse cx="140" cy="112" rx="85" ry="61" stroke="#355b52" fill="none" />
          {seats.map(i => {
            const a = Math.PI * 2 * i / 15;
            return <circle key={i} cx={Math.round(140+111*Math.sin(a))} cy={Math.round(112-86*Math.cos(a))}
              r="9" stroke={i < size ? "#fde68a" : "#94a3b8"} fill={i < size ? "#fcd34d" : "none"} />;
          })}
          <text x="140" y="122" fill="white" fontSize="30" textAnchor="middle">{size} / 15</text>
        </svg>
        <div className="space-y-3">
          <label className="block font-semibold text-amber-100">
            {t("Group size including you", "Personen inklusive dir", "Số người tính cả bạn")}
            <input type="range" min="1" max="15" value={size} onChange={e => setSize(Number(e.target.value))}
              className="block h-11 w-full cursor-pointer accent-amber-300" />
          </label>
          <p aria-live="polite">{outcome}</p>
          <p className="text-sm text-slate-300">{t("Matchmaking has 8- and 13-player modes. Earn event points to unlock 13. Custom rooms support 5–15.",
            "Die Spielersuche bietet Partien für 8 und 13. Schalte 13 mit Eventpunkten frei. Eigene Räume erlauben 5–15.",
            "Ghép trận có chế độ 8 và 13 người. Tích điểm sự kiện để mở trận 13 người. Phòng tùy chỉnh hỗ trợ 5–15 người.")}</p>
        </div>
      </div>
    </section>
  );
}
