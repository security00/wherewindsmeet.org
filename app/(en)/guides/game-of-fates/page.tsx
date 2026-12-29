import type { Metadata } from "next";
import { GameOfFatesGuide } from "@/components/guides/GameOfFatesGuide";
import { buildHreflangAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: "Game of Fates – Where Winds Meet Rooms & Roles",
  description: "Unlock Game of Fates, check your group size for custom rooms and learn how factions, meetings and advanced roles work.",
  alternates: buildHreflangAlternates("/guides/game-of-fates", { canonicalLanguage: "en" }),
};

export default function Page() {
  return <GameOfFatesGuide language="en" />;
}
