import type { Metadata } from "next";
import WeaponTierListGuidePage from "@/components/guides/WeaponTierListGuidePage";
import { buildHreflangAlternates } from "@/lib/hreflang";

const baseUrl = "https://wherewindsmeet.org";

const title = "Where Winds Meet Weapon Tier List | PvE & PvP Picks (2.4)";
const description =
  "Compare a Nameless Sword and Spear boss combo, Inkwell Fan for ranged PvE, and Sword or Mo Blade for Arena. See what changed in the 2.4 balance patch.";

export const metadata: Metadata = {
  title,
  description,
  alternates: buildHreflangAlternates("/guides/weapons/tier-list"),
  openGraph: { title, description, url: `${baseUrl}/guides/weapons/tier-list` },
};

export default function Page() {
  return <WeaponTierListGuidePage language="en" />;
}
