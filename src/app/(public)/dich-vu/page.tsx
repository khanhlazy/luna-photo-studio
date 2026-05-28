import ServiceCatalog from "@/components/public/ServiceCatalog";
import CompactPageHeader from "@/components/public/CompactPageHeader";
import { getActiveServices } from "@/lib/public-data";
import type { Metadata } from "next";
import type { Service } from "@prisma/client";

export const metadata: Metadata = {
  title: "Dịch vụ chụp ảnh | LUNA Photo Studio",
  description:
    "Khám phá dịch vụ chụp ảnh cưới, kỷ yếu, cá nhân, couple, gia đình, sản phẩm, sự kiện và profile doanh nghiệp tại LUNA Photo Studio.",
};

export default async function ServicesPage() {
  const services: Service[] = await getActiveServices();

  return (
    <>
      <CompactPageHeader
        eyebrow="Dịch vụ"
        title="Dịch vụ chụp ảnh"
        description="Từ ảnh cưới, kỷ yếu, cá nhân, couple đến gia đình, sản phẩm và sự kiện. Mỗi gói được trình bày rõ giá, thời lượng và concept để bạn đặt lịch tự tin hơn."
        actions={[{ label: "Đặt lịch", href: "/dat-lich", primary: true }, { label: "Bảng giá", href: "/bang-gia" }]}
      />

      <section className="bg-[#080808] py-8 md:py-10">
        <div className="container-custom">
          <ServiceCatalog services={services} />
        </div>
      </section>
    </>
  );
}
