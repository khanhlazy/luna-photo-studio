import PortfolioGallery, { type PortfolioView } from "@/components/public/PortfolioGallery";
import CompactPageHeader from "@/components/public/CompactPageHeader";
import { getVisiblePortfolioItems } from "@/lib/public-data";
import type { Metadata } from "next";
import type { PortfolioItem } from "@prisma/client";

export const metadata: Metadata = {
  title: "Portfolio chụp ảnh | LUNA Photo Studio",
  description:
    "Xem gallery portfolio ảnh cưới, kỷ yếu, chân dung, couple, gia đình, sản phẩm, sự kiện, studio và ngoại cảnh tại LUNA Photo Studio.",
};

function parseGallery(value: string | null): string[] {
  if (!value) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export default async function PortfolioPage() {
  const items: PortfolioItem[] = await getVisiblePortfolioItems();

  const viewItems: PortfolioView[] = items.map((item) => ({
    id: item.id,
    title: item.title,
    style: item.style,
    description: item.description,
    beforeImage: item.beforeImage,
    afterImage: item.afterImage,
    gallery: parseGallery(item.gallery),
  }));

  return (
    <>
      <CompactPageHeader
        eyebrow="Portfolio"
        title="Portfolio nổi bật"
        description="Gallery tập trung vào bộ ảnh thật, ánh sáng, concept và cách kể chuyện bằng hình ảnh. Lọc theo ảnh cưới, kỷ yếu, chân dung, couple, gia đình, sản phẩm hoặc sự kiện."
        actions={[{ label: "Đặt lịch", href: "/dat-lich", primary: true }]}
      />

      <section className="bg-[#080808] py-8 md:py-10">
        <div className="container-custom">
          <PortfolioGallery items={viewItems} />
        </div>
      </section>
    </>
  );
}
