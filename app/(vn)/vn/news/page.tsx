import type { Metadata } from "next";
import { JiangnanUpdate } from "@/components/JiangnanUpdate";
import { JIANGNAN_UPDATE_DATE } from "@/lib/jiangnan-update";
import CdnImage from "@/components/CdnImage";
import { HomeHubBacklink } from "@/components/HomeHubBacklink";
import Link from "next/link";
import type { NewsType } from "@/lib/news";
import { newsItems } from "@/lib/news.vi";
import { OfficialNewsCard } from "@/components/news/OfficialNewsCard";
import { buildHreflangAlternates } from "@/lib/hreflang";

const baseUrl = "https://wherewindsmeet.org";

const title = "Tin tức Where Winds Meet | Jiangnan và Blood and Silk";
const description =
  "Đọc chia sẻ ngày 29/12 của đội ngũ phát triển về Blood and Silk, thời điểm mở Jiangnan trên máy chủ quốc tế và các thông báo trước đó.";

export const metadata: Metadata = {
  title,
  description,
  alternates: buildHreflangAlternates("/news", { canonicalLanguage: "vi" }),
  openGraph: {
    title,
    description,
    url: `${baseUrl}/vn/news`,
    locale: "vi_VN",
  },
  twitter: { title, description },
};

const relatedGuides = [
  {
    title: "Xem trước lượt quay và phần thưởng sắp tới",
    action:
      "Trước khi quay, hãy kiểm tra thời hạn và loại tiền cần dùng trong thông báo chính thức.",
    href: "/vn/guides/cosmetics",
    cta: "Xem vật phẩm ngoại hình",
  },
  {
    title: "Xếp hạng Đấu trường và kiểm tra tier list",
    action:
      "So sánh các trận đấu cùng bậc xếp hạng. Kiểm tra cặp vũ khí của đối thủ và độ trễ mạng trước khi đổi build.",
    href: "/guides/pvp-tier-list#arena-rank-checklist",
    cta: "Đánh giá kết quả Đấu trường (tiếng Anh)",
  },
  {
    title: "Theo dõi cân bằng và các đợt giảm sức mạnh sắp tới",
    action:
      "Trước khi đổi vũ khí, hãy xem ghi chú chính thức có đề cập đến thay đổi kỹ năng của bạn hay không.",
    href: "/vn/guides/patch-notes#upcoming-nerfs",
    cta: "Theo dõi cân bằng",
  },
  {
    title: "Tên gọi Mistveil / Mist-Shrouded Prison",
    action:
      "Theo lộ trình tìm rương trong ngục và chú ý các dấu mốc để tránh đi vòng.",
    href: "/vn/guides/mist-shrouded-prison#mistveil-prison",
    cta: "Lộ trình nhà ngục",
  },
];

export default function NewsPage() {
  const typeLabel: Record<NewsType, string> = {
    announcement: "Thông báo",
    event: "Sự kiện",
    guide: "Hướng dẫn",
    beta: "Beta",
  };

  const formatDateVi = (iso: string) => {
    const parts = iso.split("-");
    if (parts.length !== 3) return iso;
    const [year, month, day] = parts;
    if (!year || !month || !day) return iso;
    return `${day}/${month}/${year}`;
  };

  const sortedNews = newsItems;

  const lastUpdatedLabel = `Cập nhật: ${formatDateVi(JIANGNAN_UPDATE_DATE)}`;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: metadata.title,
      description: metadata.description,
      url: `${baseUrl}/vn/news`,
      dateModified: JIANGNAN_UPDATE_DATE,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Trang chủ", item: `${baseUrl}/vn` },
        { "@type": "ListItem", position: 2, name: "Tin tức", item: `${baseUrl}/vn/news` },
      ],
    },
  ];

  return (
    <article className="space-y-12 bg-ink-wash min-h-screen pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HomeHubBacklink language="vi" />
      <section className="relative overflow-hidden rounded-3xl border border-slate-800/60 bg-slate-950/40 p-4 sm:p-8 shadow-2xl backdrop-blur-md bg-texture-noise">
        <div className="pointer-events-none absolute inset-0">
          <CdnImage
            src="/background/6.webp"
            alt="Nền tin tức Where Winds Meet"
            fill
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/60 to-slate-950/20" />
        </div>

        <div className="absolute right-8 top-8 hidden text-vertical text-3xl font-bold text-slate-50/10 lg:block font-serif select-none">
          江湖风云
        </div>

        <div className="relative space-y-6 z-10 max-w-3xl">
          <h1 className="text-balance text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl font-serif">
            Tin tức <span className="text-ink-gold">Where Winds Meet</span> về Jiangnan
          </h1>
          <p className="text-base leading-relaxed text-slate-200">
            Thư của nhà phát triển ngày 29/12 kể về chiến dịch đầu tiên ở Jiangnan. Để xem các thay đổi trong trò chơi, đọc{" "}
            <Link href="/vn/guides/patch-notes#version-2-5-2" className="text-emerald-300 underline underline-offset-4">
              ghi chú cập nhật phiên bản 2.5.2
            </Link>.
          </p>
          <p className="text-xs font-semibold text-emerald-200">{lastUpdatedLabel}</p>
          <div id="next-update">
            <JiangnanUpdate locale="vi" />
          </div>

          <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-50 shadow-inner shadow-emerald-900/40">
            <h2 className="font-semibold">Lịch sử cập nhật từ phiên bản 2.1 đến 2.4 · 2026</h2>
            <p className="mt-2 text-emerald-100/90">
              Hutuo mở ngày 13/11 trong phiên bản 2.4 [Across Autumn Waters].
            </p>
            <p className="mt-2 text-emerald-100/90">
              Tháng 9/2026 ·{' '}
              <a href="https://store.steampowered.com/news/app/3564740/view/1843481262704696" target="_blank" rel="noopener noreferrer" className="underline">patch notes Version 2.2 ngày 16/09</a>
              {' '}(cải tiến Bang hội, sửa lỗi và thông báo tạm đóng lối vào Reflection Temple lúc đó, giữ nguyên tiến độ) và{' '}
              <a href="https://store.steampowered.com/news/app/3564740/view/1843481262704691" target="_blank" rel="noopener noreferrer" className="underline">tổng quan Version 2.2 [Perilous Eminence]</a>
              {' '}với chương chính Hidden Mountain Bringer of Embers và chế độ extraction Transdust Ruins từ 23/09.
              Version 2.1 với{' '}
              <a href="https://www.wherewindsmeetgame.com/news/official/CloudedRevelationPatchNotes.html" target="_blank" rel="noopener noreferrer" className="underline">patch notes 05/09</a>
              {' '}và{' '}
              <a href="https://www.wherewindsmeetgame.com/news/official/903update.html" target="_blank" rel="noopener noreferrer" className="underline">tổng quan 03/09</a>
              {' '}cùng các phiên bản cũ hơn được lưu theo ngày ở bên dưới.
            </p>
            <p className="mt-2 text-emerald-100/90">
              Lịch sử Version 2.3:{' '}
              <a href="https://store.steampowered.com/news/app/3564740/view/1846651706675921" target="_blank" rel="noopener noreferrer" className="underline">tổng quan 15/10</a>
              {', '}
              <a href="https://www.wherewindsmeetgame.com/news/official/FriendsFromAfarPatchNotes.html" target="_blank" rel="noopener noreferrer" className="underline">patch notes 15/10</a>
              {' '}(Transdust Ruins mở cả ngày, phát hiện AFK, Kho đồ từ Lv. 20),{' '}
              <a href="https://www.wherewindsmeetgame.com/news/official/1016patchnotes.html" target="_blank" rel="noopener noreferrer" className="underline">patch notes 16/10</a>
              {' '}(25 bản sửa lỗi) và{' '}
              <a href="https://www.wherewindsmeetgame.com/news/official/1015appearance.html" target="_blank" rel="noopener noreferrer" className="underline">tổng quan trang phục mới</a>
              {' '}(Aureate Dominion đến 09/11, Path of Youth từ 18/10).
            </p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              <Link
                href="/guides/tier-list"
                className="rounded-full border border-emerald-400/60 px-3 py-1 font-semibold text-emerald-50 hover:border-emerald-300/80"
              >
                Bảng xếp hạng (tiếng Anh)
              </Link>
              <Link
                href="/vn/guides/bosses"
                className="rounded-full border border-emerald-400/60 px-3 py-1 font-semibold text-emerald-50 hover:border-emerald-300/80"
              >
                Thay đổi boss
              </Link>
              <Link
                href="/vn/guides/codes"
                className="rounded-full border border-emerald-400/60 px-3 py-1 font-semibold text-emerald-50 hover:border-emerald-300/80"
              >
                Code WWM
              </Link>
            </div>
          </div>

          <section id="roadmap" className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 text-sm text-slate-100">
            <h2 className="font-semibold">Lộ trình cập nhật Where Winds Meet</h2>
            <p className="mt-2 leading-relaxed text-slate-300">
              Xem ngày phát hành và thời gian bảo trì của bản cập nhật tiếp theo trong{" "}
              <a href="https://www.wherewindsmeetgame.com/news/" className="text-emerald-300 underline underline-offset-4">
                thông báo chính thức (tiếng Anh)
              </a>
              . Để kiểm tra những thay đổi đã áp dụng, xem{" "}
              <Link href="/vn/guides/patch-notes" className="text-emerald-300 underline underline-offset-4">
                ghi chú cập nhật bằng tiếng Việt
              </Link>.
            </p>
          </section>

          <div
            id="organic-search-watch"
            className="rounded-2xl border border-blue-400/30 bg-blue-500/10 p-4 text-sm text-blue-50 shadow-inner shadow-blue-950/40"
          >
            <h2 className="font-semibold">Hướng dẫn liên quan đến bản cập nhật</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {relatedGuides.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-xl border border-blue-300/30 bg-slate-950/70 p-3 transition hover:border-blue-200/70"
                >
                  <p className="mt-1 text-sm font-semibold text-slate-50">{item.title}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-300">{item.action}</p>
                  <p className="mt-2 text-xs font-semibold text-emerald-300">{item.cta}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <h2 className="text-xl font-semibold text-slate-50">Kho thông báo chính thức bằng tiếng Anh</h2>
            {sortedNews.map((item) => (
              <OfficialNewsCard
                key={item.id}
                item={{ ...item, date: formatDateVi(item.date) }}
                typeLabel={typeLabel[item.type] ?? item.type}
                titleNote="Tiêu đề tiếng Anh chính thức"
                officialCta="Đọc nguồn"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-800/60 bg-slate-950/40 p-8 shadow-lg backdrop-blur-sm bg-texture-noise">
        <h2 className="text-balance text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl font-serif border-brush inline-block pb-2 mb-4">
          Nguồn tin và bản dịch
        </h2>
        <div className="space-y-4 text-slate-300 font-sans leading-relaxed">
          <p>
            Mục tiêu của trang là giúp bạn tìm đúng thông báo chính thức theo ngày và loại tin. Mỗi thẻ giữ nguyên tiêu đề tiếng Anh để tránh biến một bản diễn giải ngắn thành bản dịch không được kiểm chứng.
          </p>
          <p>
            Phần mô tả cho biết bài gốc dùng tiếng Anh và dẫn thẳng tới nguồn. Nội dung, phạm vi thay đổi và điều kiện sự kiện phải được kiểm tra trên trang chính thức.
          </p>
          <p>
            Khi xem một sự kiện cũ, hãy đối chiếu thời hạn trong thông báo gốc với lịch trong trò chơi.
          </p>
        </div>
      </section>
    </article>
  );
}
