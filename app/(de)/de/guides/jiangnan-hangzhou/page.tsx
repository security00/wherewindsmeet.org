import type { Metadata } from "next";
import { JiangnanHangzhouGuidePage } from "@/components/guides/JiangnanHangzhouGuidePage";
import { buildHreflangAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: "Where Winds Meet | Jiangnan freischalten und Hangzhou-Karte",
  description: "So erreichst du Hangzhou ab Stufe 32, öffnest Jiangnan auf der offiziellen Karte und startest zwei Nebenquests. Mit Moduswahl für Blood and Silk.",
  alternates: buildHreflangAlternates("/guides/jiangnan-hangzhou", { canonicalLanguage: "de" }),
};

export default function Page() {
  return <JiangnanHangzhouGuidePage locale="de" />;
}
