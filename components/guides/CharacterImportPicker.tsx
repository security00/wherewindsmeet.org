import type { ContentLanguage } from "@/lib/contentFreshness";
import Link from "next/link";

const choices = {
  en: {
    heading: "What did the creator share?",
    text: ["Text preset", "Copy the complete string from the creator. Paste it into the editor’s code field and compare the preview.", "Import steps"],
    image: ["QR image", "Save the original picture with all four corners intact. Choose the image option in the editor if available.", "Find Appearance"],
    gift: ["Reward code", "For a gift sent by in-game mail, use the redemption menu. The face editor only changes your look.", "Redeem rewards"],
    examples: "Need a face preset first?",
    gallery: "Browse 10 examples with pictures at PC Gamer",
    note: "Published November 21, 2025. Check the picture against the creator credit. Individual presets have not been retested on the current client.",
  },
  de: {
    heading: "Was hast du bekommen?",
    text: ["Textcode", "Kopiere den vollständigen Code des Erstellers. Füge ihn im Charaktereditor ein und prüfe die Vorschau.", "Schritte zum Import"],
    image: ["QR-Bild", "Speichere das Originalbild mit allen vier Ecken. Wähle im Editor den Bildimport, falls er angeboten wird.", "Appearance finden"],
    gift: ["Geschenkcode", "Für Belohnungen per Post im Spiel öffnest du das Einlösemenü. Im Gesichtseditor änderst du dein Aussehen.", "Code einlösen"],
    examples: "Du suchst noch eine Gesichtsvorlage?",
    gallery: "10 Beispiele mit Bildern bei PC Gamer ansehen",
    note: "Veröffentlicht am 21. November 2025. Vergleiche Bild und Erstellerangabe. Die Vorlagen wurden im aktuellen Client nicht erneut getestet.",
  },
  vi: {
    heading: "Bạn đang có loại mã nào?",
    text: ["Mã chữ tạo khuôn mặt", "Sao chép nguyên chuỗi ký tự của người tạo. Dán vào ô nhập mã trong trình chỉnh nhân vật và xem trước kết quả.", "Các bước nhập mã"],
    image: ["Ảnh QR", "Lưu ảnh gốc có đủ bốn góc. Chọn nhập ảnh trong trình chỉnh nhân vật nếu có tùy chọn này.", "Tìm mục Appearance"],
    gift: ["Mã đổi thưởng", "Để nhận quà qua thư trong game, hãy vào mục đổi thưởng. Trình chỉnh khuôn mặt chỉ thay đổi ngoại hình.", "Đổi mã nhận quà"],
    examples: "Bạn đang tìm mẫu khuôn mặt?",
    gallery: "Xem 10 mẫu kèm hình ảnh trên PC Gamer",
    note: "Đăng ngày 21/11/2025. Đối chiếu ảnh và tên người tạo. Các mẫu này chưa được thử lại trên phiên bản hiện tại.",
  },
} as const;

// Format symbols only. No sample strings, scannable QR codes or invented game controls.
const symbols = [
  <path key="text" d="M9 5H5v16h14V5h-4M9 3h6v4H9zM9 12h6m-6 4h4" />,
  <path key="image" d="M3 4h18v16H3zM3 17l5-5 4 4 3-3 6 6M17 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0" />,
  <path key="gift" d="M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8C12 1 4 1 6 6q1 2 6 2C12 1 20 1 18 6q-1 2-6 2" />,
];

export function CharacterImportPicker({ language, redeemHref }: { language: ContentLanguage; redeemHref: string }) {
  const c = choices[language];
  const links = ["#import-steps", "#appearance-navigation", redeemHref];

  return (
    <section className="space-y-4" aria-labelledby="format-title">
      <h2 id="format-title" className="text-2xl font-semibold text-slate-50">{c.heading}</h2>
      <ul className="grid gap-3 lg:grid-cols-3">
        {[c.text, c.image, c.gift].map(([title, action, label], index) => (
          <li key={title} className="flex flex-col rounded-2xl border border-slate-700 bg-slate-950/80 p-4">
            <h3 className="flex items-center gap-3 font-semibold text-slate-50">
              <svg width="32" height="32" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0 text-emerald-300" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
                {symbols[index]}
              </svg>
              {title}
            </h3>
            <p className="mt-3 flex-1 text-sm leading-6 text-slate-200">{action}</p>
            <Link className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-emerald-300 underline underline-offset-4" href={links[index]}>
              {label} →
            </Link>
          </li>
        ))}
      </ul>
      <aside className="rounded-xl border-l-4 border-amber-400 bg-amber-950/30 p-4">
        <h3 className="font-semibold text-slate-100">{c.examples}</h3>
        <a className="inline-flex min-h-11 items-center text-amber-200 underline underline-offset-4" href="https://www.pcgamer.com/games/rpg/where-winds-meet-customization-codes/#best-character-codes-for-where-winds-meet-3">
          {c.gallery} ↗
        </a>
        <p className="text-sm leading-6 text-slate-300">{c.note}</p>
      </aside>
    </section>
  );
}
