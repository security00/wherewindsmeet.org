import type { ContentLanguage } from "@/lib/contentFreshness";

const accountGuide = "https://www.wherewindsmeetgame.com/news/official/GlobalLaunch/CrossPlatform.html";

const routes = {
  en: {
    route: "Which account do I open?",
    pc: "On the platform with your character, open Settings → Other → User Center → Link Account. For example, link PSN from Steam before playing on PS5.",
    launcher: "Sign in with the account that has your character. On the title screen, open User Center → Link Account.",
    mobile: "Use your existing login on mobile. If you use a separate mobile login, link it first. If you expected your character and land in character creation, stop and check the account and region.",
    xbox: "Sign in to the official Account Center with the account that holds your progress. Link Xbox there before your first Xbox login, then use the linked Xbox account.",
    device: ["Official PC launcher", "Mobile"],
    reference: "Official steps",
    storage: "How much free space does Steam list?",
    labels: ["Minimum", "Recommended"],
    note: "These figures are free disk space requirements. For the download size and installation estimate, check your installer before confirming.",
    modular: "The official PC launcher lets you start after the base assets finish, while remaining packs download in the background. The November letter described Steam support as in development. Check your Steam installer before counting on this option.",
    sources: ["Steam requirements (US)", "Launcher update", "Anniversary letter"],
  },
  de: {
    route: "Wo starte ich die Verknüpfung?",
    pc: "Öffne auf der Plattform mit deinem Charakter Settings → Other → User Center → Link Account. Um etwa von Steam zur PS5 zu wechseln, verknüpfst du das PSN-Konto zuerst in der Steam-Version.",
    launcher: "Melde dich mit dem Konto an, auf dem dein Charakter liegt. Wähle auf dem Titelbildschirm User Center → Link Account.",
    mobile: "Melde dich mit dem bisherigen Konto an. Verknüpfe einen separaten mobilen Login vorher. Erscheint die Charaktererstellung statt deiner Figur, prüfe zuerst Konto und Serverregion.",
    xbox: "Melde dich im offiziellen Account Center mit dem bisherigen Konto an. Verknüpfe dort Xbox vor dem ersten Xbox-Login und verwende dann das verknüpfte Xbox-Konto.",
    device: ["Offizieller PC-Launcher", "Mobilgeräte"],
    reference: "Offizielle Anleitung",
    storage: "Wie viel freien Speicher nennt Steam?",
    labels: ["Mindestens", "Empfohlen"],
    note: "Die Angaben beziehen sich auf freien Speicherplatz. Die tatsächliche Downloadgröße und den Platzbedarf für deine Installation siehst du vor der Bestätigung im Installer.",
    modular: "Mit dem offiziellen PC-Launcher kannst du nach dem Download der Basisdaten starten. Weitere Pakete laden im Hintergrund. Laut Jubiläumsbrief war die Steam-Unterstützung im November noch in Arbeit. Prüfe im Steam-Installer, welche Optionen du hast.",
    sources: ["Steam-Systemanforderungen (USA)", "Launcher-Update", "Jubiläumsbrief"],
  },
  vi: {
    route: "Bắt đầu liên kết ở đâu?",
    pc: "Trên nền tảng đang có nhân vật, mở Settings → Other → User Center → Link Account. Ví dụ, hãy liên kết PSN từ bản Steam trước khi chơi trên PS5.",
    launcher: "Đăng nhập bằng tài khoản đang có nhân vật. Tại màn hình tiêu đề, chọn User Center → Link Account.",
    mobile: "Dùng tài khoản hiện có trên điện thoại. Nếu dùng tài khoản di động riêng, hãy liên kết trước. Nếu game yêu cầu tạo nhân vật khi bạn muốn chơi tiếp, dừng lại để kiểm tra tài khoản và khu vực máy chủ.",
    xbox: "Đăng nhập vào Account Center chính thức bằng tài khoản đang chơi. Liên kết Xbox trước lần đăng nhập đầu tiên trên Xbox, rồi dùng tài khoản Xbox đã liên kết.",
    device: ["Trình khởi chạy PC chính thức", "Điện thoại"],
    reference: "Hướng dẫn chính thức",
    storage: "Steam yêu cầu bao nhiêu dung lượng trống?",
    labels: ["Tối thiểu", "Khuyến nghị"],
    note: "Đây là dung lượng trống cần có trên ổ đĩa. Kiểm tra lượng dữ liệu tải xuống và dung lượng cài đặt ước tính trong trình cài đặt trước khi xác nhận.",
    modular: "Trình khởi chạy PC chính thức cho phép vào game sau khi tải dữ liệu cơ bản. Các gói còn lại tiếp tục tải ngầm. Thư kỷ niệm tháng 11 cho biết tính năng này trên Steam vẫn đang được phát triển vào thời điểm đó. Hãy kiểm tra tùy chọn khi cài qua Steam.",
    sources: ["Yêu cầu trên Steam (Mỹ)", "Cập nhật trình khởi chạy", "Thư kỷ niệm"],
  },
} as const;

const sourceStyle = "inline-flex min-h-11 items-center text-sm text-emerald-300 underline underline-offset-4";

export function AccountRoutes({ language, xboxFaq }: { language: ContentLanguage; xboxFaq: string }) {
  const c = routes[language];
  const choices = [
    ["Steam · Epic Games · PS5", c.pc, accountGuide, "2025-11-10"],
    [c.device[0], c.launcher, accountGuide, "2025-11-10"],
    [c.device[1], c.mobile, "https://www.wherewindsmeetgame.com/news/official/MobileFAQ.html", "2025-12-09"],
    ["Xbox", c.xbox, xboxFaq, "2026-06-08"],
  ];

  return (
    <div className="rounded-3xl border border-slate-700 bg-slate-950/85 p-5">
      <h3 className="text-xl font-bold text-slate-50">{c.route}</h3>
      <div className="mt-4 space-y-2">
        {choices.map(([label, action, href, date]) => (
          <details key={label} className="rounded-xl border border-slate-700 bg-slate-900/80 open:border-emerald-500/70">
            <summary className="cursor-pointer p-3 font-semibold text-slate-100">{label}</summary>
            <p className="px-3 text-sm leading-6 text-slate-200">{action}</p>
            <a className={`${sourceStyle} mx-3`} href={href}>{c.reference} · {date} ↗</a>
          </details>
        ))}
      </div>
    </div>
  );
}

export function SteamSpace({ language, steam }: { language: ContentLanguage; steam: string }) {
  const c = routes[language];

  return (
    <section id="pc-storage" className="scroll-mt-24 rounded-3xl border border-slate-800 bg-slate-950/80 p-5 sm:p-8">
      <h2 className="text-2xl font-bold text-slate-50">{c.storage}</h2>
      <div className="mt-5 grid gap-6 lg:grid-cols-2">
        <figure className="space-y-4">
          {[130, 200].map((gb, i) => (
            <div key={gb}>
              <div className="mb-1 flex flex-wrap justify-between gap-x-2 text-sm text-slate-200">
                <span>{c.labels[i]}</span><strong>{gb} GB</strong>
              </div>
              <div aria-hidden="true" className="h-3 overflow-hidden rounded-full bg-slate-700">
                <div className="h-full rounded-full bg-emerald-400" style={{ width: `${gb / 2}%` }} />
              </div>
            </div>
          ))}
          <figcaption className="text-sm leading-6 text-slate-300">{c.note}</figcaption>
        </figure>
        <div>
          <h3 className="font-semibold text-emerald-200">{c.device[0]} · Modular Download</h3>
          <p className="mt-2 text-sm leading-6 text-slate-200">{c.modular}</p>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-x-5">
        <a className={sourceStyle} href={`${steam}?l=english&cc=us`}>{c.sources[0]} ↗</a>
        <a className={sourceStyle} href="https://www.wherewindsmeetgame.com/news/official/FriendsFromAfarPatchNotes.html">{c.sources[1]} · 2026-10-15 ↗</a>
        <a className={sourceStyle} href="https://www.wherewindsmeetgame.com/news/official/anniversaryletter.html">{c.sources[2]} · 2026-11-14 ↗</a>
      </div>
    </section>
  );
}
