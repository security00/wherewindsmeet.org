import PlatformsGuidePage from "@/components/PlatformsGuidePage";
import type { Metadata } from "next";
import { buildHreflangAlternates } from "@/lib/hreflang";

const baseUrl = "https://wherewindsmeet.org";

export const metadata: Metadata = {
  title: "Where Winds Meet • Chơi chéo, liên kết tài khoản và dung lượng PC",
  description:
    "Chơi chéo giữa PC, PS5, Xbox và điện thoại. Cách giữ nhân vật khi đổi thiết bị, tránh tạo nhân vật thứ hai và kiểm tra dung lượng Steam.",
  alternates: buildHreflangAlternates("/guides/platforms", { canonicalLanguage: "vi" }),
  openGraph: {
    title: "Where Winds Meet • Chơi chéo, liên kết tài khoản và dung lượng PC",
    description:
      "Chơi chéo giữa PC, PS5, Xbox và điện thoại. Cách giữ nhân vật khi đổi thiết bị, tránh tạo nhân vật thứ hai và kiểm tra dung lượng Steam.",
    url: `${baseUrl}/vn/guides/platforms`,
  },
  twitter: {
    title: "Where Winds Meet • Chơi chéo, liên kết tài khoản và dung lượng PC",
    description:
      "Chơi chéo giữa PC, PS5, Xbox và điện thoại. Cách giữ nhân vật khi đổi thiết bị, tránh tạo nhân vật thứ hai và kiểm tra dung lượng Steam.",
  },
};

export default function PlatformsPage() {
  return <PlatformsGuidePage language="vi" />;
}
