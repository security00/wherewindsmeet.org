import type { Metadata } from "next";
import { JiangnanHangzhouGuidePage } from "@/components/guides/JiangnanHangzhouGuidePage";
import { buildHreflangAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: "Where Winds Meet | Cách mở Giang Nam và bản đồ Hàng Châu",
  description: "Điều kiện cấp 32, nhiệm vụ ở Thanh Hà và cách vào Hàng Châu. Tìm Jiangnan trên bản đồ chính thức, mở nhiệm vụ phụ và chọn chế độ Blood and Silk.",
  alternates: buildHreflangAlternates("/guides/jiangnan-hangzhou", { canonicalLanguage: "vi" }),
};

export default function Page() {
  return <JiangnanHangzhouGuidePage locale="vi" />;
}
