import type { Metadata } from "next";
import CodesGuidePage from "@/components/guides/CodesGuidePage";
import { buildHreflangAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: "Where Winds Meet Codes & mã redeem (tháng 12/2026)",
  description:
    "Where Winds Meet codes và Where Winds Meet mã redeem tháng 12/2026: mã kỷ niệm Hutuo, nguồn chính thức, cách đổi, mã được báo cáo và mã hết hạn.",
  alternates: buildHreflangAlternates("/guides/codes", { canonicalLanguage: "vi" }),
};

export default function Page() {
  return <CodesGuidePage language="vi" />;
}
