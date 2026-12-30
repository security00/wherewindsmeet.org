import type { Metadata } from "next";
import GrowthOpportunityGuidePage from "@/components/guides/GrowthOpportunityGuidePage";
import { buildHreflangAlternates } from "@/lib/hreflang";

export const metadata: Metadata = { title: "Mã tạo nhân vật Where Winds Meet • Mã chữ và ảnh QR", description: "Cách nhập mã tạo khuôn mặt Where Winds Meet bằng chữ hoặc ảnh QR, xem mẫu kèm hình và xử lý khi không thấy nút nhập mã trên PC.", alternates: buildHreflangAlternates("/guides/character-creation-codes", { canonicalLanguage: "vi" }) };
export default function Page() { return <GrowthOpportunityGuidePage language="vi" kind="character-codes" />; }
