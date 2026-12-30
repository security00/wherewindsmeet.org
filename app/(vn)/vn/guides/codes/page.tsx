import type { Metadata } from "next";
import CodesGuidePage from "@/components/guides/CodesGuidePage";
import { buildHreflangAlternates } from "@/lib/hreflang";

const title = "Code Where Winds Meet (WWM) | Cách nhập mã và nhận quà";
const description =
  "Xem mã Hutuo từ nguồn chính thức và các mã cộng đồng chia sẻ kèm ngày cập nhật. Hướng dẫn nhập code WWM, nhận quà qua thư và xử lý khi mã bị từ chối.";
const images = ["https://static.wherewindsmeet.org/background/bg.jpg"];

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, images, type: "article" },
  twitter: { card: "summary_large_image", title, description, images },
  alternates: buildHreflangAlternates("/guides/codes", { canonicalLanguage: "vi" }),
};

export default function Page() {
  return <CodesGuidePage language="vi" />;
}
