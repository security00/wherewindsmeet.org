import PlatformsGuidePage from "@/components/PlatformsGuidePage";
import type { Metadata } from "next";
import { buildHreflangAlternates } from "@/lib/hreflang";

const baseUrl = "https://wherewindsmeet.org";

export const metadata: Metadata = {
  title: "Where Winds Meet Crossplay, Account Linking & PC Storage",
  description:
    "Check crossplay across PS5, Xbox, PC and mobile. Keep your character when switching devices, avoid a second save and compare Steam storage with the PC launcher.",
  alternates: buildHreflangAlternates("/guides/platforms"),
  openGraph: {
    title: "Where Winds Meet Crossplay, Account Linking & PC Storage",
    description:
      "Check crossplay across PS5, Xbox, PC and mobile. Keep your character when switching devices, avoid a second save and compare Steam storage with the PC launcher.",
    url: `${baseUrl}/guides/platforms`,
  },
  twitter: {
    title: "Where Winds Meet Crossplay, Account Linking & PC Storage",
    description:
      "Check crossplay across PS5, Xbox, PC and mobile. Keep your character when switching devices, avoid a second save and compare Steam storage with the PC launcher.",
  },
};

export default function PlatformsPage() {
  return <PlatformsGuidePage language="en" />;
}
