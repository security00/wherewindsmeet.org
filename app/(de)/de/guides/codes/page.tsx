import type { Metadata } from "next";
import CodesGuidePage from "@/components/guides/CodesGuidePage";
import { buildHreflangAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: "Where Winds Meet Codes & Redeem-Codes (Dezember 2026)",
  description:
    "Where Winds Meet Codes und Where Winds Meet Redeem-Codes für Dezember 2026: der Hutuo-Jubiläumscode, die offizielle Quelle, die Einlöseanleitung, plus gemeldete und abgelaufene Codes.",
  alternates: buildHreflangAlternates("/guides/codes", { canonicalLanguage: "de" }),
};

export default function Page() {
  return <CodesGuidePage language="de" />;
}
