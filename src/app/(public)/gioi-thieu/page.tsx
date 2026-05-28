import Image from "next/image";
import Link from "next/link";
import CompactPageHeader from "@/components/public/CompactPageHeader";
import { ArrowRight, Award, Flower2, Heart, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Giới thiệu | LUNA Photo Studio",
  description:
    "LUNA Photo Studio - studio chụp ảnh chuyên nghiệp tại Việt Nam. Tìm hiểu về đội ngũ nhiếp ảnh gia, triết lý và cam kết của chúng tôi.",
};

const values = [
  { icon: Heart, title: "Tận tâm", desc: "Lắng nghe câu chuyện, dịp chụp và phong cách mong muốn để xây dựng concept riêng cho từng khách hàng." },
  { icon: Award, title: "Chuyên nghiệp", desc: "Quy trình tư vấn, chuẩn bị, chụp và bàn giao rõ ràng, đúng giờ, hạn chế rủi ro trong ngày quan trọng." },
  { icon: ShieldCheck, title: "Chỉn chu", desc: "Ưu tiên ánh sáng, bố cục, màu ảnh và hướng dẫn tạo dáng để khách thoải mái trước ống kính." },
];

const teamMembers = [
  { name: "Linh", role: "Nhiếp ảnh gia", exp: "7 năm kinh nghiệm", specialty: "Ảnh cưới & cinematic" },
  { name: "Khánh", role: "Nhiếp ảnh gia", exp: "5 năm kinh nghiệm", specialty: "Chân dung & kỷ yếu" },
  { name: "Mai", role: "Nhiếp ảnh thương mại", exp: "6 năm kinh nghiệm", specialty: "Sản phẩm & sự kiện" },
];

export default function AboutPage() {
  return (
    <>
      <CompactPageHeader
        eyebrow="Giới thiệu"
        title="LUNA Photo Studio"
        description="LUNA Photo Studio theo đuổi phong cách cinematic, tinh tế và chuyên nghiệp. Chúng tôi giúp bạn lưu giữ ảnh cưới, kỷ yếu, cá nhân, gia đình, sản phẩm và sự kiện bằng hình ảnh chỉn chu."
        actions={[{ label: "Đặt lịch", href: "/dat-lich", primary: true }, { label: "Portfolio", href: "/portfolio" }]}
      />

      <section className="bg-[#080808] py-8 md:py-10">
        <div className="container-custom grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase text-[#D6A85C]">Câu chuyện LUNA</p>
            <h2 className="mt-3 font-heading text-3xl font-medium leading-tight text-[#F7F1E8] md:text-5xl">
              Một bức ảnh đẹp bắt đầu từ cảm xúc thật và ánh sáng đúng
            </h2>
            <div className="mt-6 space-y-4 text-sm leading-8 text-[#A3A3A3]">
              <p>
                LUNA bắt đầu từ niềm tin rằng mỗi khách hàng đều có một câu chuyện riêng. Studio không áp đặt một concept giống nhau cho mọi người, mà chọn ánh sáng, bố cục, địa điểm và cách tạo dáng dựa trên mục đích sử dụng ảnh.
              </p>
              <p>
                Tinh thần của LUNA là sang trọng nhưng gần gũi: tư vấn rõ ràng, đúng lịch, tác phong chuyên nghiệp và chăm chút từng khung hình.
              </p>
            </div>
            <Link href="/dich-vu" className="btn-secondary mt-8 w-fit uppercase">
              Xem dịch vụ
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-[#D6A85C]/18 bg-[#141414] p-2 shadow-[0_28px_90px_rgba(0,0,0,0.4)] md:p-3">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem]">
              <Image
                src="/images/photo-studio-hero.png"
                alt="Không gian studio chụp ảnh cinematic tại LUNA"
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover object-[70%_center]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-[#D6A85C]/20 bg-[#141414]/70 p-5 backdrop-blur-xl">
                <p className="text-sm font-bold uppercase text-[#F5C76B]">LUNA Photo Studio</p>
                <p className="mt-2 text-sm leading-6 text-[#F7F1E8]">
                  Tư vấn concept, nhiếp ảnh gia, địa điểm và xác nhận lịch trong một quy trình nhẹ nhàng, rõ ràng.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#D6A85C]/10 bg-[#141414] py-10">
        <div className="container-custom grid gap-4 md:grid-cols-3">
          {values.map((value) => (
            <article key={value.title} className="rounded-2xl border border-[#D6A85C]/16 bg-[#080808]/55 p-5 md:p-6">
              <value.icon className="h-7 w-7 text-[#F5C76B]" />
              <h2 className="mt-5 font-heading text-3xl font-medium text-[#F7F1E8]">{value.title}</h2>
              <p className="mt-3 text-sm leading-7 text-[#A3A3A3]">{value.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#080808] py-10 md:py-14">
        <div className="container-custom">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-bold uppercase text-[#D6A85C]">Đội ngũ</p>
              <h2 className="mt-2 font-heading text-3xl font-medium leading-tight text-[#F7F1E8] md:text-5xl">
                Nhiếp ảnh gia đồng hành cùng bạn
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-[#A3A3A3]">
              Mỗi nhiếp ảnh gia có thế mạnh riêng nhưng cùng một tiêu chuẩn: ảnh tinh tế, đúng giờ và chăm chút từng chi tiết.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {teamMembers.map((member) => (
              <article key={member.name} className="rounded-2xl border border-[#D6A85C]/18 bg-[#141414] p-5 text-center transition hover:-translate-y-1 hover:border-[#D6A85C]/45 md:p-6">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#D6A85C]/22 bg-[#D6A85C]/10 font-heading text-3xl text-[#F5C76B] md:h-20 md:w-20 md:text-4xl">
                  {member.name.charAt(0)}
                </div>
                <h3 className="mt-5 font-heading text-3xl font-medium text-[#F7F1E8]">{member.name}</h3>
                <p className="mt-1 text-sm font-bold text-[#D6A85C]">{member.role}</p>
                <p className="mt-4 text-sm text-[#A3A3A3]">{member.exp}</p>
                <p className="text-sm text-[#A3A3A3]">{member.specialty}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-[#D6A85C]/10 bg-[#141414] py-10 md:py-14">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(214,168,92,0.14),transparent_28rem)]" />
        <div className="container-custom relative text-center">
          <span className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#D6A85C]/20 bg-white/[0.04] px-4 py-2 text-xs font-bold uppercase text-[#F5C76B]">
            <Flower2 className="h-4 w-4" />
            Sẵn sàng trải nghiệm?
          </span>
          <h2 className="mx-auto mt-5 max-w-3xl font-heading text-3xl font-medium leading-tight text-[#F7F1E8] md:text-6xl">
            Đặt lịch để được LUNA tư vấn concept phù hợp nhất
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#A3A3A3]">
            Studio sẽ gợi ý gói chụp, concept, địa điểm và khung giờ phù hợp với dịp của bạn.
          </p>
          <Link href="/dat-lich" className="btn-primary mt-8 uppercase">
            Đặt lịch ngay
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
