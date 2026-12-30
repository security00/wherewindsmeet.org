import type { Metadata } from "next";
import CodesGuidePage from "@/components/guides/CodesGuidePage";
import { buildHreflangAlternates } from "@/lib/hreflang";

const title = "Where Winds Meet Codes (WWM) | Codes einlösen und Belohnungen abholen";
const description =
  "Hutuo-Code mit offizieller Quelle und datierte Meldungen aus der Community. So löst du WWM-Codes ein, holst Belohnungen ab und prüfst abgelehnte Codes.";
const images = ["https://static.wherewindsmeet.org/background/bg.jpg"];

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, images, type: "article" },
  twitter: { card: "summary_large_image", title, description, images },
  alternates: buildHreflangAlternates("/guides/codes", { canonicalLanguage: "de" }),
};

export default function Page() {
  return <CodesGuidePage language="de" />;
}
