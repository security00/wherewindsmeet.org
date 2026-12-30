import PlatformsGuidePage from "@/components/PlatformsGuidePage";
import type { Metadata } from "next";
import { buildHreflangAlternates } from "@/lib/hreflang";

const baseUrl = "https://wherewindsmeet.org";

export const metadata: Metadata = {
  title: "Where Winds Meet • Crossplay, Kontoverknüpfung & PC-Speicher",
  description:
    "Spiele auf PC, PS5, Xbox oder Mobilgeräten. So behältst du beim Wechsel deinen Charakter und prüfst vor dem Steam-Download den freien Speicherplatz.",
  alternates: buildHreflangAlternates("/guides/platforms", { canonicalLanguage: "de" }),
  openGraph: {
    title: "Where Winds Meet • Crossplay, Kontoverknüpfung & PC-Speicher",
    description:
      "Spiele auf PC, PS5, Xbox oder Mobilgeräten. So behältst du beim Wechsel deinen Charakter und prüfst vor dem Steam-Download den freien Speicherplatz.",
    url: `${baseUrl}/de/guides/platforms`,
  },
  twitter: {
    title: "Where Winds Meet • Crossplay, Kontoverknüpfung & PC-Speicher",
    description:
      "Spiele auf PC, PS5, Xbox oder Mobilgeräten. So behältst du beim Wechsel deinen Charakter und prüfst vor dem Steam-Download den freien Speicherplatz.",
  },
};

export default function PlatformsPage() {
  return <PlatformsGuidePage language="de" />;
}
