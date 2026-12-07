import type { Metadata } from "next";
import { JiangnanHangzhouGuidePage } from "@/components/guides/JiangnanHangzhouGuidePage";
import { buildHreflangAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: "Where Winds Meet Jiangnan & Hangzhou Map: Global Release Status",
  description: "Where Winds Meet Jiangnan and Hangzhou map guide: June 26 CN release, December 25, 2026 (UTC) Global launch, official images and video, future areas, and interactive map checks.",
  alternates: buildHreflangAlternates("/guides/jiangnan-hangzhou"),
  openGraph: {
    title: "Where Winds Meet Jiangnan & Hangzhou Map Status",
    description: "Jiangnan is live in China with Hangzhou first. The free Global release is scheduled for December 25, 2026 (UTC), starting with Hangzhou. See official footage and map availability.",
    url: "https://wherewindsmeet.org/guides/jiangnan-hangzhou",
    type: "article",
  },
};

export default function Page() {
  return <JiangnanHangzhouGuidePage locale="en" />;
}
