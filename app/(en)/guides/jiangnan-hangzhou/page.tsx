import type { Metadata } from "next";
import { JiangnanHangzhouGuidePage } from "@/components/guides/JiangnanHangzhouGuidePage";
import { buildHreflangAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: "Where Winds Meet Jiangnan Map & Hangzhou Unlock Guide",
  description: "Reach Hangzhou through A View Once Known, find Jiangnan on the official interactive map, and choose a Blood and Silk mode. Includes two side quest starting points.",
  alternates: buildHreflangAlternates("/guides/jiangnan-hangzhou"),
  openGraph: {
    title: "Where Winds Meet Jiangnan Map & Hangzhou Unlock Guide",
    description: "Reach Hangzhou through A View Once Known, find Jiangnan on the official interactive map, and choose a Blood and Silk mode. Includes two side quest starting points.",
    url: "https://wherewindsmeet.org/guides/jiangnan-hangzhou",
    type: "article",
  },
};

export default function Page() {
  return <JiangnanHangzhouGuidePage locale="en" />;
}
