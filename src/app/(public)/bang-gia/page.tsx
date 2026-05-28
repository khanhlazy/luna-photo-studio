import Link from "next/link";
import CompactPageHeader from "@/components/public/CompactPageHeader";
import { formatDuration, formatPrice } from "@/lib/utils";
import { getActiveServices } from "@/lib/public-data";
import { ArrowRight, Check, Clock, Palette, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import type { Service } from "@prisma/client";

export const metadata: Metadata = {
  title: "Bảng giá chụp ảnh | LUNA Photo Studio",
  description:
    "Bảng giá dịch vụ chụp ảnh cưới, kỷ yếu, cá nhân, couple, gia đình, sản phẩm, sự kiện và profile doanh nghiệp tại LUNA Photo Studio.",
};

function parseList(value: string | null): string[] {
  if (!value) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : [];
  } catch {
    return [];
  }
}

function bestFor(service: Service) {
  const category = service.category.toLowerCase();
  if (category.includes("cưới")) return "Phù hợp album cưới, pre-wedding, concept lãng mạn";
  if (category.includes("couple")) return "Phù hợp kỷ niệm tình yêu, anniversary";
  if (category.includes("kỷ yếu")) return "Phù hợp áo dài, chụp nhóm, concept trường";
  if (category.includes("cá nhân")) return "Phù hợp profile, sinh nhật, beauty portrait";
  if (category.includes("gia đình")) return "Phù hợp lưu giữ khoảnh khắc thân thương";
  if (category.includes("sản phẩm")) return "Phù hợp shop online, thương mại điện tử";
  if (category.includes("sự kiện")) return "Phù hợp hội nghị, sân khấu, lễ trao giải";
  if (category.includes("doanh nghiệp")) return "Phù hợp CV, LinkedIn, nhân sự công ty";
  return "Phù hợp lịch chụp riêng theo concept";
}

export default async function PricingPage() {
  const services: Service[] = await getActiveServices();

  return (
    <>
      <CompactPageHeader
        eyebrow="Bảng giá"
        title="Bảng giá chụp ảnh"
        description="Mỗi gói chụp đều có giá, thời lượng và phần bao gồm. Với lịch ngoại cảnh hoặc địa điểm xa, studio sẽ xác nhận phụ phí trước khi giữ lịch."
        actions={[{ label: "Đặt lịch", href: "/dat-lich", primary: true }, { label: "Dịch vụ", href: "/dich-vu" }]}
      />

      <section className="bg-[#080808] py-8 md:py-10">
        <div className="container-custom">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => {
              const includes = parseList(service.benefits);
              const fallbackIncludes = [
                "Tư vấn concept trước lịch",
                "Hỗ trợ tạo dáng khi chụp",
                "Ảnh chỉnh màu theo gói",
                "Link album online",
              ];
              const featured = service.featured || service.category.toLowerCase().includes("cưới");

              return (
                <article
                  key={service.id}
                  className={[
                    "relative flex h-full flex-col rounded-2xl border p-5 transition duration-300 hover:-translate-y-1 md:p-6",
                    featured
                      ? "border-[#D6A85C]/55 bg-[linear-gradient(145deg,rgba(214,168,92,0.18),rgba(24,15,20,0.96))] shadow-[0_0_45px_rgba(214,168,92,0.16)]"
                      : "border-[#D6A85C]/18 bg-[#141414]",
                  ].join(" ")}
                >
                  {featured && (
                    <span className="absolute -top-3 left-6 rounded-full bg-[#D6A85C] px-4 py-1.5 text-xs font-bold text-[#080808]">
                      Được chọn nhiều
                    </span>
                  )}
                  <p className="text-xs font-bold uppercase text-[#D6A85C]">{service.category}</p>
                  <h3 className="mt-3 font-heading text-2xl font-medium leading-tight text-[#F7F1E8] md:text-3xl">{service.name}</h3>
                  <p className="mt-2 min-h-10 text-sm leading-6 text-[#A3A3A3]">{bestFor(service)}</p>

                  <div className="mt-6 flex items-end gap-3">
                    <p className="text-3xl font-bold text-[#F5C76B] md:text-4xl">{formatPrice(service.basePrice)}</p>
                    <p className="pb-1 text-sm text-[#A3A3A3]">{formatDuration(service.durationMin)}</p>
                  </div>

                  <ul className="mt-6 flex-1 space-y-3 border-t border-[#D6A85C]/12 pt-6">
                    {(includes.length ? includes : fallbackIncludes).slice(0, 5).map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-6 text-[#F7F1E8]">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[#F5C76B]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <Link href={`/dat-lich?service=${service.slug}`} className="btn-primary mt-7 w-full text-xs uppercase">
                    Đặt lịch gói này
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-[#D6A85C]/10 bg-[#141414] py-10">
        <div className="container-custom grid gap-4 md:grid-cols-3">
          {[
            { icon: ShieldCheck, title: "Không phụ thu ẩn", desc: "Mọi khoản phát sinh như di chuyển xa hoặc lịch đặc biệt sẽ được báo trước." },
            { icon: Clock, title: "Thời lượng rõ ràng", desc: "Mỗi gói có thời gian dự kiến để bạn sắp xếp trang phục, địa điểm và lịch cá nhân." },
            { icon: Palette, title: "Tư vấn miễn phí", desc: "Chưa chắc chọn gói nào? LUNA sẽ gợi ý theo dịp chụp, concept và ngân sách." },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-[#D6A85C]/16 bg-[#080808]/55 p-5 md:p-6">
              <item.icon className="h-6 w-6 text-[#F5C76B]" />
              <h2 className="mt-4 font-heading text-2xl font-medium text-[#F7F1E8]">{item.title}</h2>
              <p className="mt-2 text-sm leading-7 text-[#A3A3A3]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
