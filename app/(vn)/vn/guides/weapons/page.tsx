import { WeaponPathUpdates } from "@/components/guides/WeaponPathUpdates";
import type { Metadata } from "next";
import CdnImage from "@/components/CdnImage";
import { HomeHubBacklink } from "@/components/HomeHubBacklink";
import Link from "next/link";
import { weapons } from "@/lib/weapons.vi";
import { buildHreflangAlternates } from "@/lib/hreflang";

const baseUrl = "https://wherewindsmeet.org";

export const metadata: Metadata = {
  title: "Hướng dẫn vũ khí Where Winds Meet – Tổng quan & vai trò",
  description:
    "Chọn vũ khí theo lối chơi, tìm song thương ở Khai Phong và xem hai dạng Panlong Staff dự kiến ra mắt ngày 14/01/2027.",
  alternates: buildHreflangAlternates("/guides/weapons", { canonicalLanguage: "vi" }),
  openGraph: {
    title: "Hướng dẫn vũ khí Where Winds Meet – Tổng quan & vai trò",
    description:
      "Chọn vũ khí theo lối chơi, tìm song thương ở Khai Phong và xem hai dạng Panlong Staff dự kiến ra mắt ngày 14/01/2027.",
    url: `${baseUrl}/vn/guides/weapons`,
    locale: "vi_VN",
  },
  twitter: {
    title: "Hướng dẫn vũ khí Where Winds Meet – Tổng quan & vai trò",
    description:
      "Chọn vũ khí theo lối chơi, tìm song thương ở Khai Phong và xem hai dạng Panlong Staff dự kiến ra mắt ngày 14/01/2027.",
  },
};

export default function WeaponsPage() {
  const roleLabelMap: Record<string, string> = {
    Assassin: "Sát thủ",
    Balanced: "Cân bằng",
    Bleed: "Chảy máu",
    Tank: "Chống chịu",
    Support: "Hỗ trợ",
    "Parry/Konter": "Đỡ đòn/Phản công",
    "Mobile Control / Picks": "Khống chế cơ động / Bắt lẻ",
  };

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: metadata.title,
      description: metadata.description,
      url: `${baseUrl}/vn/guides/weapons`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Trang chủ",
          item: `${baseUrl}/vn`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Hướng dẫn",
          item: `${baseUrl}/vn/guides`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Vũ khí",
          item: `${baseUrl}/vn/guides/weapons`,
        },
      ],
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
            src="/background/bg3.webp"
            alt="Nền hướng dẫn vũ khí Where Winds Meet"
            fill
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/30" />
        </div>

        <div className="relative">
          <h1 className="text-balance text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
            Vũ khí Where Winds Meet và cảm giác khi sử dụng.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
            Xem thư viện bên dưới để chọn vũ khí hợp lối chơi. Nếu muốn lấy song thương, hãy xem hai địa điểm ở Khai Phong. Phần giới thiệu Panlong Staff cho biết lịch dự kiến và hai dạng côn.
          </p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm">
            <Link href="/vn/guides/martial-arts-weapons" className="text-emerald-300 underline underline-offset-4">Cách mở võ học</Link>
            <Link href="/vn/guides/builds" className="text-emerald-300 underline underline-offset-4">Phối vũ khí và nối chiêu</Link>
            <Link href="/vn/guides/weapons/tier-list" className="text-emerald-300 underline underline-offset-4">So sánh vũ khí (bản 2.1)</Link>
          </div>
        </div>
      </section>

      <WeaponPathUpdates language="vi" />

      <section className="space-y-6 rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-lg shadow-slate-950/60">
        <h2 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
          Thư viện vũ khí & vai trò nhanh.
        </h2>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {weapons.map((weapon) => (
            <article
              key={weapon.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/80 shadow-sm shadow-slate-950/60 transition hover:border-emerald-400/80 hover:shadow-emerald-500/30"
            >
              <div className="relative aspect-[16/9] w-full bg-slate-900/80">
                <CdnImage
                  src={weapon.officialArt}
                  alt={weapon.name}
                  fill
                  className="object-contain object-center"
                  sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2 p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-50">
                    {weapon.name}
                  </h3>
                  <div className="flex gap-2">
                    <span className="rounded-full bg-slate-900/80 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-emerald-300">
                      {roleLabelMap[weapon.role] ?? weapon.role}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-slate-300">{weapon.description}</p>
                <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
                  <Link
                    href={`/vn/guides/weapons/${weapon.id}`}
                    className="rounded-full bg-slate-900/80 px-3 py-1 text-emerald-300 ring-1 ring-emerald-400/60 hover:bg-emerald-500/10"
                  >
                    Xem chi tiết vũ khí
                  </Link>
                  <Link
                    href="/vn/guides/weapons/tier-list"
                    className="rounded-full bg-slate-900/80 px-3 py-1 text-slate-200 ring-1 ring-slate-700/70 hover:ring-emerald-400/60"
                  >
                    So sánh (bản 2.1)
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </article>
  );
}
