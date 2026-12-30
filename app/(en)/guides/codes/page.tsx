import type { Metadata } from "next";
import CodesGuidePage from "@/components/guides/CodesGuidePage";
import { buildHreflangAlternates } from "@/lib/hreflang";

const title = "Where Winds Meet Codes (WWM) | How to Redeem Rewards";
const description =
  "Check the official Hutuo code and dated community reports. Learn how to redeem WWM codes, collect rewards from Mail and troubleshoot a rejected code.";
const images = ["https://static.wherewindsmeet.org/background/bg.jpg"];

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, images, type: "article" },
  twitter: { card: "summary_large_image", title, description, images },
  alternates: buildHreflangAlternates("/guides/codes"),
};

export default function Page() {
  return <CodesGuidePage language="en" />;
}
