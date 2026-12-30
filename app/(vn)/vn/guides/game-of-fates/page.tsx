import type { Metadata } from "next";
import { GameOfFatesGuide } from "@/components/guides/GameOfFatesGuide";
import { buildHreflangAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: "Game of Fates – Cách mở và chọn phòng Where Winds Meet",
  description: "Mở Game of Fates, chọn phòng theo số người, xem mục tiêu từng phe, cách gọi họp và mở vai trò nâng cao.",
  alternates: buildHreflangAlternates("/guides/game-of-fates", { canonicalLanguage: "vi" }),
};

export default function Page() {
  return <GameOfFatesGuide language="vi" />;
}
