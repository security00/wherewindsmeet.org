import type { Metadata } from "next";
import GrowthOpportunityGuidePage from "@/components/guides/GrowthOpportunityGuidePage";
import { buildHreflangAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: "Where Winds Meet Character Creation Codes & QR Import",
  description: "Import a Where Winds Meet face preset from text or a QR image. Find a gallery of examples, the PC shortcut and fixes for missing import options.",
  alternates: buildHreflangAlternates("/guides/character-creation-codes"),
};
export default function Page() { return <GrowthOpportunityGuidePage language="en" kind="character-codes" />; }
