import type { Metadata } from "next";
import { GameOfFatesGuide } from "@/components/guides/GameOfFatesGuide";
import { buildHreflangAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: "Game of Fates – Räume und Rollen in Where Winds Meet",
  description: "Schalte Game of Fates frei, prüfe die Gruppengröße und lerne die Ziele der Fraktionen, Abstimmungen und fortgeschrittenen Rollen kennen.",
  alternates: buildHreflangAlternates("/guides/game-of-fates", { canonicalLanguage: "de" }),
};

export default function Page() {
  return <GameOfFatesGuide language="de" />;
}
