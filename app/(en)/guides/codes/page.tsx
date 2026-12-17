import type { Metadata } from "next";
import CodesGuidePage from "@/components/guides/CodesGuidePage";
import { buildHreflangAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: "Where Winds Meet Codes & Redeem Codes (December 2026)",
  description:
    "Where Winds Meet codes and Where Winds Meet redeem codes for December 2026: the Hutuo anniversary code, its official source, how to redeem it, plus reported and expired codes.",
  alternates: buildHreflangAlternates("/guides/codes"),
};

export default function Page() {
  return <CodesGuidePage language="en" />;
}
