import { localText, type GuideLanguage } from "@/lib/wardrobe";

export function CampaignHints({ language }: { language: GuideLanguage }) {
  const t = localText(language);
  return (
    <details className="mt-5 rounded-2xl border border-amber-500/30 bg-slate-900/70 p-4 leading-6 text-slate-200">
      <summary className="cursor-pointer font-semibold text-amber-100">{t("Stuck near the valley? Reveal route and puzzle hints (spoilers)",
        "Im Tal festgefahren? Wege und Rätselhinweise anzeigen (Spoiler)",
        "Bị kẹt gần thung lũng? Xem gợi ý đường đi và cơ chế (có tiết lộ)")}</summary>
      <figure className="mt-4 space-y-3">
        <figcaption>{t("Two clues to the descent. This diagram shows landmarks to recognise, without directions or scale.",
          "Zwei Hinweise für den Abstieg. Das Schema zeigt Erkennungsmerkmale ohne Richtungs- oder Maßstabsangaben.",
          "Hai dấu hiệu nhận biết đường xuống. Sơ đồ không thể hiện hướng hay tỉ lệ.")}</figcaption>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-cyan-950/50 p-3"><strong className="text-cyan-200">A</strong> · {t("Ruined hamlets and thick mist", "Verfallene Dörfer und dichter Nebel", "Làng hoang và sương dày")}</div>
          <div className="rounded-xl bg-violet-950/50 p-3"><strong className="text-violet-200">B</strong> · {t("High pavilions on the estate", "Hoch gelegene Pavillons des Anwesens", "Lầu các trên cao trong trang viên")}</div>
        </div>
        <div className="rounded-xl border border-slate-600 p-4">
          <p>{t("Chrysalis still suspended? Sever all three ritual tethers. Use these marks to count as you go.",
            "Der Kokon hängt noch? Durchtrenne alle drei Ritualfesseln. Zähle mit den Kästchen mit.",
            "Kén vẫn treo? Cắt đủ ba dây nghi lễ. Đánh dấu từng dây đã cắt bên dưới.")}</p>
          <div className="my-3 flex gap-2">{[1,2,3].map(n => <label key={n} className="flex min-h-12 flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-slate-800 has-checked:bg-emerald-900">
            <input type="checkbox" className="size-5 accent-emerald-300" /><span className="sr-only">{t("Tether", "Fessel", "Dây")}</span>{n}
          </label>)}</div>
          <p className="text-sm text-slate-300">{t("Temporary counter. Reload to clear.", "Temporärer Zähler. Zum Löschen neu laden.", "Bộ đếm tạm thời. Tải lại trang để xóa.")}</p>
        </div>
      </figure>
    </details>
  );
}
