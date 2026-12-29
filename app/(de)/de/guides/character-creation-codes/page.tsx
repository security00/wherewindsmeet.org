import type { Metadata } from "next";
import GrowthOpportunityGuidePage from "@/components/guides/GrowthOpportunityGuidePage";
import { buildHreflangAlternates } from "@/lib/hreflang";

export const metadata: Metadata = { title: "Where Winds Meet Character-Creation-Codes & QR", description: "Gesichter in Where Winds Meet mit Textcodes oder QR-Bildern importieren. Finde Vorlagen mit Bildern, das PC-Tastenkürzel und Hilfe bei fehlenden Optionen.", alternates: buildHreflangAlternates("/guides/character-creation-codes", { canonicalLanguage: "de" }) };
export default function Page() { return <GrowthOpportunityGuidePage language="de" kind="character-codes" />; }
