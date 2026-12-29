import type { Metadata } from "next";
import CdnImage from "@/components/CdnImage";
import { HomeHubBacklink } from "@/components/HomeHubBacklink";
import LiteMp4Embed from "@/components/LiteMp4Embed";
import Link from "next/link";
import { HangzhouDirectoryRoutes } from "@/components/guides/HangzhouDirectoryRoutes";
import { bosses } from "@/lib/bosses.vi";
import { buildLocalizedPath } from "@/i18n/routing.mjs";
import { buildHreflangAlternates } from "@/lib/hreflang";

const baseUrl = "https://wherewindsmeet.org";
const BOSS_PAGE_MODIFIED = "2026-12-30";

const bossHref = (id: string) => {
  const bossPath = `/guides/bosses/${id}`;
  return buildLocalizedPath(bossPath, "vi") ?? bossPath;
};

const versionBossWatch = [
  {
    label: "Ghost Master",
    status: "Sửa lỗi · 29/5",
    detail:
      "Bản sửa lỗi ngày 29/5 xử lý việc một số người chơi xuất hiện ngoài khu chuẩn bị khi gặp Ghost Master trong Skyward Bond. Hãy đối chiếu ngày nếu bạn đọc báo cáo cũ về lỗi này.",
    source: "https://www.wherewindsmeetgame.com/news/official/529update.html",
  },
  {
    label: "Boss trong Hero's Realm",
    status: "Điều chỉnh · 27/5",
    detail:
      "Nếu khó nhìn dấu trên đầu nhân vật, vào Settings → Game → Combat Mark → Overhead Mark Customization trong giao diện tiếng Anh. Bản cập nhật ngày 27/5 bổ sung tùy chọn chỉnh kích thước cho cả Hero's Realm và Sword Trial.",
    source: "https://www.wherewindsmeetgame.com/news/official/527update.html",
  },
  {
    label: "Boss trong Sword Trial",
    status: "Điều chỉnh · 27/5",
    detail:
      "Camera đổi góc khi boss nhảy? Kiểm tra chế độ khóa mục tiêu. Từ bản cập nhật ngày 27/5, Fixed Pitch Angle là thiết lập mặc định khi đánh boss trong Sword Trial và Hero's Realm để giữ góc nhìn ổn định.",
    source: "https://www.wherewindsmeetgame.com/news/official/527update.html",
  },
  {
    label: "Sandstorm Tavern",
    status: "Ra mắt · 15/5",
    detail:
      "Hoàn thành nhiệm vụ mở đầu để vào quán với một thân phận ngẫu nhiên. Theo bản cập nhật ngày 15/5, quán vẫn mở sau sự kiện 15/5–5/6. Hãy kiểm tra phần thưởng hiện tại trước khi dùng Wine Tokens.",
    source: "https://www.wherewindsmeetgame.com/news/official/515update.html",
  },
  {
    label: "Sunken City Lake / Lunar Eidolon",
    status: "Sửa lỗi · 15/5",
    detail:
      "Bản cập nhật ngày 15/5 đã sửa lỗi khiến người chơi không thể hạ Lunar Eidolon trong giai đoạn cuối của Sunken City Lake. Nếu bạn thấy bài viết về lỗi này, hãy kiểm tra ngày đăng.",
    source: "https://www.wherewindsmeetgame.com/news/official/515update.html",
  },
];

export const metadata: Metadata = {
  title: "Danh sách boss Where Winds Meet – Vị trí và thưởng Chen Zixi",
  description:
    "Tìm Chen Zixi tại Chen Manor, phân biệt thưởng lần đầu hạ boss với thưởng Sword Forge, xem video các boss và tra lại những thay đổi trong phụ bản.",
  alternates: buildHreflangAlternates("/guides/bosses", { canonicalLanguage: "vi" }),
};

export default function BossesPage() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: metadata.title,
      description: metadata.description,
      url: `${baseUrl}/vn/guides/bosses`,
      dateModified: BOSS_PAGE_MODIFIED,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Trang chủ", item: `${baseUrl}/vn` },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${baseUrl}/vn/guides` },
        { "@type": "ListItem", position: 3, name: "Bosses", item: `${baseUrl}/vn/guides/bosses` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Where Winds Meet bosses",
      itemListOrder: "Unordered",
      numberOfItems: bosses.length,
      itemListElement: bosses.map((boss, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: boss.name,
        url: `${baseUrl}${bossHref(boss.id)}`,
      })),
    },
  ];

  return (
    <article className="space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HomeHubBacklink language="vi" />
      <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-lg shadow-slate-950/60 sm:p-8">
        <div className="pointer-events-none absolute inset-0">
          <CdnImage
            src="/background/bg4.webp"
            alt="Phông nền boss Where Winds Meet"
            fill
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/30" />
        </div>

        <div className="relative">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-emerald-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Giang Nam · Chen Zixi · Phiên bản 2.5.2
          </div>
          <h1 className="text-balance text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
            Danh sách boss và hướng dẫn chiến đấu trong Where Winds Meet
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
            Để gặp Chen Zixi, hãy xem đường đến Chen Manor và phần thưởng lần đầu hạ boss. Bạn cũng có thể chọn trận đấu trong thư viện hoặc tra các bản sửa lỗi cho Ghost Master và phụ bản.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
            Để chuẩn bị trước trận, xem{" "}
            <Link href="/vn/guides/weapons" className="text-emerald-300 underline underline-offset-4 hover:text-emerald-200">
              hướng dẫn vũ khí
            </Link>{" "}
            và{" "}
            <Link href="/vn/guides/builds" className="text-emerald-300 underline underline-offset-4 hover:text-emerald-200">
              gợi ý phối hợp trang bị
            </Link>
            .
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href="#chen-zixi" className="rounded-full border border-teal-400/60 px-4 py-2 text-xs font-semibold text-teal-100">Chen Zixi</a>
            <a href="#boss-gallery" className="rounded-full border border-teal-400/60 px-4 py-2 text-xs font-semibold text-teal-100">Thư viện boss</a>
            <Link
              href="/vn/guides/bosses#faq"
              className="rounded-full border border-emerald-400/50 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-100 hover:border-emerald-300/70"
            >
              Hỏi đáp về boss
            </Link>
            <Link
              href="/vn/guides/patch-notes"
              className="rounded-full border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-100 hover:border-emerald-300/60"
            >
              Ghi chú cập nhật
            </Link>
            <Link
              href="/guides/tier-list"
              className="rounded-full border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-100 hover:border-emerald-300/60"
            >
              Bảng xếp hạng (EN)
            </Link>
          </div>
          <p className="mt-3 text-xs text-slate-400 sm:text-sm">
            Thông tin boss có thể thay đổi nhanh sau patch live-service. Patch notes chính thức và phần xem trước phần thưởng trong game nên được ưu tiên.
          </p>
        </div>
      </section>

      <HangzhouDirectoryRoutes locale="vi" directory="bosses" />

      <section className="space-y-6 rounded-3xl border border-amber-400/30 bg-amber-500/10 p-6 shadow-lg shadow-amber-950/30">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-amber-200">Lịch sử cập nhật · Tháng 5/2026</p>
          <h2 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
            Ghost Master và boss phụ bản đã thay đổi thế nào?
          </h2>
          <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
            Các ghi chú lưu từ Version 2.1 (2026-08-26) giúp người chơi đối chiếu với hướng dẫn cũ. Xem nguồn chính thức ở từng mục để biết phạm vi cập nhật.
          </p>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {versionBossWatch.map((item) => (
            <article key={item.label} className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-amber-400/15 px-2.5 py-1 text-[11px] font-semibold text-amber-100">
                  {item.status}
                </span>
                <a
                  href={item.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-semibold text-emerald-300 underline underline-offset-4 hover:text-emerald-200"
                >
                  Nguồn chính thức
                </a>
              </div>
              <h3 className="mt-3 text-base font-semibold text-slate-50">{item.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="boss-gallery" className="scroll-mt-24 space-y-6 rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-lg shadow-slate-950/60">
        <h2 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
          Thư viện boss và chủ đề nhanh.
        </h2>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {bosses.map((boss) => (
            <article
              key={boss.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/80 shadow-sm shadow-slate-950/60 transition hover:border-emerald-400/80 hover:shadow-emerald-500/30"
            >
              {boss.backgroundVideo ? <LiteMp4Embed src={boss.backgroundVideo} title={`${boss.name} clip giới thiệu từ nhà phát hành`} poster="/background/bg4.webp" analytics={{ eventName: "boss_gallery_video_play", params: { boss: boss.id, locale: "vi" } }} /> : <div className="relative aspect-video bg-slate-900"><CdnImage src={boss.titleImage} alt={`Ảnh nhận diện chính thức của ${boss.name}`} fill className="object-contain p-4" /></div>}
              <div className="flex flex-1 flex-col gap-2 p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-50">{boss.name}</h3>
                  <span className="rounded-full bg-slate-900/80 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-emerald-300">
                    {boss.encounterType}
                  </span>
                </div>
                <p className="text-xs text-slate-300">{boss.tagline}</p>
                <p className="text-[11px] text-slate-400">Chủ đề: {boss.theme}</p>
                <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
                  <Link
                    href={bossHref(boss.id)}
                    className="rounded-full bg-slate-900/80 px-3 py-1 text-emerald-300 ring-1 ring-emerald-400/60 hover:bg-emerald-500/10"
                  >
                    Xem trận đấu
                  </Link>
                  <Link
                    href="/vn/guides/builds"
                    className="rounded-full bg-slate-900/80 px-3 py-1 text-slate-200 ring-1 ring-slate-700/70 hover:ring-emerald-400/60"
                  >
                    Xem build
                  </Link>
                  {boss.backgroundVideo ? <a href={boss.backgroundVideo} target="_blank" rel="noopener noreferrer" className="rounded-full bg-slate-900/80 px-3 py-1 text-slate-200 ring-1 ring-slate-700/70 hover:ring-emerald-400/60">Mở nguồn CDN của nhà phát hành</a> : <span className="rounded-full bg-slate-900/80 px-3 py-1 text-slate-400 ring-1 ring-slate-700/70">Chưa đăng clip có quyền sử dụng rõ ràng</span>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        id="faq"
        className="space-y-4 rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-lg shadow-slate-900/50"
      >
        <h2 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
          Hỏi đáp nhanh về boss.
        </h2>
        <div className="space-y-3 text-sm leading-relaxed text-slate-200">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <p className="font-semibold text-slate-50">Nên bắt đầu với boss nào?</p>
            <p className="mt-1 text-slate-300">
              Bắt đầu với boss cốt truyện ở khu vực hiện tại. Sau đó thử Hero&apos;s Realm, Sword Trial và Bloodbath khi bạn đã có cặp vũ khí ổn định.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <p className="font-semibold text-slate-50">Làm sao để nhận ảnh đại diện Chen Zixi?</p>
            <p className="mt-1 text-slate-300">
              Mở Trial → Sword Forge và kiểm tra yêu cầu của thử thách. Thông báo chính thức liệt kê ảnh đại diện trong phần thưởng thử thách.
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}
