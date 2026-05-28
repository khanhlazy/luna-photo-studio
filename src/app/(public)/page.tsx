import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { getContactSettings } from "@/lib/contact-settings";
import { getHomeData } from "@/lib/public-data";
import HeroSection from "@/components/public/HeroSection";
import ServiceCard from "@/components/public/ServiceCard";
import {
  ArrowRight,
  Phone,
  Check,
  Clock,
  Flower2,
  Gem,
  HeartHandshake,
  Home,
  MapPin,
  ShieldCheck,
  Star,
} from "lucide-react";
import type { BlogPost, PortfolioItem, Review, Service } from "@prisma/client";

const whyItems = [
  { icon: Gem, title: "Ánh sáng chuyên nghiệp", desc: "Studio lighting chỉn chu" },
  { icon: Home, title: "Studio & ngoại cảnh", desc: "Linh hoạt theo concept" },
  { icon: Flower2, title: "Concept đa dạng", desc: "Cinematic, Hàn Quốc, tối giản" },
  { icon: Clock, title: "Đúng giờ", desc: "Timeline rõ ràng" },
  { icon: HeartHandshake, title: "Tư vấn tận tâm", desc: "Hỗ trợ tạo dáng tự nhiên" },
  { icon: ShieldCheck, title: "Bàn giao rõ ràng", desc: "Ảnh chỉnh màu và retouch" },
];

const pricingFallback = [
  { name: "Chụp ảnh cá nhân", price: "800.000đ", slug: "chup-anh-ca-nhan" },
  { name: "Chụp ảnh cưới", price: "3.500.000đ", slug: "chup-anh-cuoi", featured: true },
  { name: "Chụp ảnh kỷ yếu", price: "1.200.000đ", slug: "chup-anh-ky-yeu" },
  { name: "Chụp ảnh sản phẩm", price: "1.000.000đ", slug: "chup-anh-san-pham" },
  { name: "Chụp ảnh sự kiện", price: "2.500.000đ", slug: "chup-anh-su-kien" },
];

export default async function HomePage() {
  const { services, reviews, settings, blogPosts, portfolio } = await getHomeData();
  const contactSettings = getContactSettings(settings);
  const pricingServices = services.slice(0, 5);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService", "Organization"],
    name: "LUNA Photo Studio",
    description:
      "Website đặt lịch chụp ảnh chuyên nghiệp cho ảnh cưới, kỷ yếu, cá nhân, couple, gia đình, sản phẩm và sự kiện tại Quảng Ngãi.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
    telephone: contactSettings.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: contactSettings.address,
      addressLocality: "Quảng Ngãi",
      addressCountry: "VN",
    },
    priceRange: "800.000đ - 3.500.000đ+",
  };

  return (
    <main className="bg-[#080808] text-[#F7F1E8]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HeroSection />

      <section className="relative -mt-8 border-b border-[#D6A85C]/10 bg-[#080808] pb-5 pt-5 md:-mt-24 md:pb-12 md:pt-6">
        <div className="container-custom">
          <div className="mb-4 flex flex-col gap-3 md:mb-7 md:flex-row md:items-end md:justify-between md:gap-4">
            <div>
              <p className="text-xs font-bold uppercase text-[#D6A85C]">Dịch vụ chụp ảnh nổi bật</p>
              <h2 className="mt-2 font-heading text-3xl font-medium leading-tight text-[#F7F1E8] md:text-5xl">
                Gói chụp được khách chọn nhiều
              </h2>
            </div>
            <Link href="/dich-vu" className="btn-secondary w-full border-[#D6A85C]/30 px-5 text-xs uppercase text-[#F5C76B] sm:w-fit">
              Xem tất cả dịch vụ <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-6">
            {services.map((service: Service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[linear-gradient(90deg,#080808,#1C1C1C_52%,#080808)] pb-4 pt-5 md:py-12">
        <div className="container-custom grid gap-4 lg:grid-cols-[330px_1fr] lg:items-center lg:gap-8">
          <div>
            <p className="text-xs font-bold uppercase text-[#D6A85C]">Vì sao chọn chúng tôi</p>
            <h2 className="mt-2 font-heading text-3xl font-medium leading-[1.05] text-[#F7F1E8] md:text-5xl">
              Vì sao chọn LUNA Photo Studio
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#A3A3A3] md:mt-4 md:leading-7">
              Chúng tôi kết hợp tư vấn concept, ánh sáng, góc máy và hướng dẫn tạo dáng để mỗi buổi chụp diễn ra nhẹ nhàng, rõ ràng.
            </p>
            <Link href="/gioi-thieu" className="btn-secondary mt-5 border-[#D6A85C]/30 px-5 text-xs uppercase text-[#F5C76B] md:mt-6">
              Tìm hiểu thêm <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-2.5 md:gap-4 xl:grid-cols-3">
            {whyItems.map((item) => (
              <div key={item.title} className="rounded-xl border border-[#D6A85C]/16 bg-[#1C1C1C]/72 p-3 shadow-[0_18px_45px_rgba(0,0,0,0.25)] md:rounded-2xl md:p-5">
                <div className="flex min-h-[82px] flex-col justify-between gap-2 md:min-h-0 md:flex-row md:items-center md:justify-start md:gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#D6A85C]/12 text-[#F5C76B] md:h-12 md:w-12 md:rounded-2xl">
                    <item.icon className="h-4 w-4 md:h-5 md:w-5" />
                  </span>
                  <div>
                    <h3 className="text-[11px] font-bold leading-4 text-[#F7F1E8] md:text-sm md:leading-5">{item.title}</h3>
                    <p className="mt-1 line-clamp-1 text-[10px] leading-3 text-[#A3A3A3] md:text-xs md:leading-4">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#D6A85C]/10 bg-[#080808] pb-7 pt-5 md:py-12">
        <div className="container-custom">
          <SectionBar eyebrow="Quy trình đặt lịch" title="Từ ý tưởng đến buổi chụp chỉ trong vài bước" />
          <div className="grid grid-cols-2 gap-2.5 md:grid-cols-3 md:gap-4 lg:grid-cols-6">
            {[
              ["01", "Chọn gói chụp"],
              ["02", "Chọn nhiếp ảnh gia"],
              ["03", "Chọn ngày giờ"],
              ["04", "Chọn địa điểm"],
              ["05", "Gửi thông tin"],
              ["06", "Xác nhận lịch"],
            ].map(([step, title]) => (
              <div key={step} className="min-h-[76px] rounded-xl border border-[#D6A85C]/16 bg-[#141414] p-3 md:rounded-2xl md:p-5">
                <p className="text-[10px] font-bold text-[#D6A85C] md:text-xs">{step}</p>
                <h3 className="mt-2 text-[11px] font-bold leading-4 text-[#F7F1E8] md:mt-3 md:text-sm md:leading-5">{title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#D6A85C]/10 bg-[#080808] py-7 md:py-12">
        <div className="container-custom">
          <SectionBar eyebrow="Portfolio nổi bật" title="Những bộ ảnh đã hoàn thiện" href="/portfolio" cta="Xem tất cả" />
          <div className="grid gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-4">
            {(portfolio.length ? portfolio : Array.from({ length: 4 })).map((item, index) => {
              const p = item as PortfolioItem | undefined;
              return <BeforeAfterCard key={p?.id || index} item={p} index={index} />;
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-[#D6A85C]/10 bg-[#141414] py-7 md:py-12">
        <div className="container-custom">
          <SectionBar eyebrow="Bảng giá gói chụp" title="Chi phí rõ ràng theo nhu cầu" href="/bang-gia" cta="Xem bảng giá đầy đủ" />
          <div className="grid gap-3 md:grid-cols-2 md:gap-5 lg:grid-cols-5">
            {(pricingServices.length ? pricingServices : pricingFallback).map((item) => {
              const service = item as Service;
              const fallback = item as (typeof pricingFallback)[number];
              const title = "basePrice" in item ? service.name : fallback.name;
              const price = "basePrice" in item ? formatPrice(service.basePrice) : fallback.price;
              const slug = "slug" in item ? item.slug : fallback.slug;
              const featured = "featured" in item ? Boolean(item.featured) : Boolean(fallback.featured);
              return (
                <div
                  key={slug}
                  className={`relative rounded-xl border bg-[#141414] p-4 shadow-[0_20px_60px_rgba(0,0,0,0.24)] md:rounded-2xl md:p-6 ${
                    featured ? "border-[#ffb5a6] shadow-[0_0_36px_rgba(214,168,92,0.22)]" : "border-[#D6A85C]/16"
                  }`}
                >
                  {featured && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#D6A85C] px-4 py-1 text-[11px] font-bold text-[#080808]">
                      Được chọn nhiều
                    </span>
                  )}
                  <h3 className="text-base font-bold text-[#F5C76B] md:text-lg">{title}</h3>
                  <p className="mt-2 text-xl font-black text-[#F5C76B] md:mt-3 md:text-2xl">{price}</p>
                  <ul className="mt-4 space-y-2 text-xs text-[#D6D0C7] md:mt-5 md:space-y-3">
                    {["Tư vấn concept", "Hỗ trợ tạo dáng", "Ảnh chỉnh màu", "Lịch chụp rõ ràng"].map((line) => (
                      <li key={line} className="flex gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F5C76B]" />
                        {line}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/dat-lich?service=${slug}`} className="btn-primary mt-4 w-full min-h-10 rounded-lg py-3 text-[11px] uppercase md:mt-6">
                    Đặt lịch ngay
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-[#D6A85C]/10 bg-[#080808] py-7 md:py-12">
        <div className="container-custom">
          <SectionBar eyebrow="Đánh giá khách hàng" title="Khách hàng nói gì về chúng tôi" />
          <div className="grid gap-3 md:grid-cols-2 md:gap-5 lg:grid-cols-4">
            {(reviews.length ? reviews : []).map((review: Review) => (
              <article key={review.id} className="rounded-xl border border-[#D6A85C]/16 bg-[#1C1C1C] p-4 md:rounded-2xl md:p-5">
                <div className="mb-3 flex items-center gap-3 md:mb-4">
                  <div className="relative h-10 w-10 overflow-hidden rounded-full bg-[#2a1b21] md:h-12 md:w-12">
                    <Image src="/images/photo-portfolio.png" alt={`Ảnh đại diện ${review.name}`} fill sizes="48px" className="object-cover" />
                  </div>
                  <div>
                    <div className="flex text-[#F5C76B]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <p className="mt-1 text-xs font-bold text-[#F7F1E8]">{review.name}</p>
                  </div>
                </div>
                <p className="line-clamp-3 text-xs leading-5 text-[#D6D0C7] md:line-clamp-4 md:leading-6">{review.comment}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#D6A85C]/10 bg-[#141414] py-7 md:py-12">
        <div className="container-custom grid gap-4 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-6">
          <div>
            <p className="text-xs font-bold uppercase text-[#D6A85C]">AI tư vấn concept</p>
            <h2 className="mt-2 font-heading text-3xl font-medium leading-tight text-[#F7F1E8] md:text-5xl">
              Chưa biết nên chụp concept nào?
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#A3A3A3] md:mt-4 md:leading-7">
              Trợ lý AI của LUNA có thể gợi ý gói chụp, phong cách, địa điểm, thời lượng và những điều cần chuẩn bị trước buổi chụp.
            </p>
          </div>
          <div className="rounded-xl border border-[#D6A85C]/18 bg-[#080808]/65 p-4 md:rounded-2xl md:p-5">
            <div className="rounded-xl border border-[#D6A85C]/12 bg-[#141414] p-3 text-sm leading-6 text-[#D6D0C7] md:rounded-2xl md:p-4 md:leading-7">
              “Anh/chị muốn chụp ảnh cho dịp nào ạ? Em có thể gợi ý gói chụp cưới, kỷ yếu, cá nhân, couple, gia đình, sản phẩm hoặc sự kiện.”
            </div>
            <Link href="/dat-lich" className="btn-primary mt-4 w-full text-xs uppercase md:mt-5">
              Đặt lịch tư vấn concept
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-[#D6A85C]/10 bg-[#141414] py-7 md:py-12">
        <div className="container-custom grid gap-6 lg:grid-cols-[1fr_1fr] lg:gap-8">
          <div>
            <SectionBar eyebrow="Blog kinh nghiệm chụp ảnh" title="Chuẩn bị tốt hơn trước buổi chụp" href="/blog" cta="Xem tất cả bài viết" />
            <div className="grid gap-3 md:grid-cols-3 md:gap-4">
              {blogPosts.map((post: BlogPost, index) => (
                <Link key={post.id} href={`/blog/${post.slug}`} className="overflow-hidden rounded-2xl border border-[#D6A85C]/16 bg-[#1C1C1C]">
                  <div className="relative aspect-[16/10] bg-[#1C1C1C] md:aspect-[4/3]">
                    <Image
                      src={post.thumbnail?.startsWith("/") ? post.thumbnail : (index % 2 ? "/images/photo-studio-hero.png" : "/images/photo-portfolio.png")}
                      alt={`Ảnh bài viết ${post.title}`}
                      fill
                      sizes="(min-width: 1024px) 16vw, 33vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/70 to-transparent" />
                  </div>
                  <div className="p-3 md:p-4">
                    <h3 className="line-clamp-2 text-sm font-bold leading-5 text-[#F7F1E8]">{post.title}</h3>
                    <p className="mt-2 text-xs text-[#A3A3A3] md:mt-3">
                      {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString("vi-VN") : "Mới cập nhật"}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase text-[#D6A85C]">Liên hệ & địa chỉ</p>
            <h2 className="mt-2 font-heading text-3xl font-medium text-[#F7F1E8] md:text-4xl">Luôn sẵn sàng hỗ trợ bạn</h2>
            <div className="mt-4 grid gap-4 md:mt-5 md:grid-cols-[0.8fr_1.2fr] md:gap-5">
              <div className="space-y-3 text-sm leading-6 text-[#D6D0C7]">
                <p className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D6A85C]/18 bg-[#D6A85C]/8 text-[#F5C76B]">
                    <MapPin className="h-4.5 w-4.5" strokeWidth={2.2} />
                  </span>
                  <span>{contactSettings.address}</span>
                </p>
                <p className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D6A85C]/18 bg-[#D6A85C]/8 text-[#F5C76B]">
                    <Phone className="h-4.5 w-4.5" strokeWidth={2.2} />
                  </span>
                  <span>{contactSettings.phone}</span>
                </p>
                <p className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D6A85C]/18 bg-[#D6A85C]/8 text-[#F5C76B]">
                    <Clock className="h-4.5 w-4.5" strokeWidth={2.2} />
                  </span>
                  <span>{contactSettings.openingHours}</span>
                </p>
              </div>
              <div className="overflow-hidden rounded-2xl border border-[#D6A85C]/16 bg-[#1C1C1C] p-2">
                {contactSettings.googleMapEmbedUrl ? (
                  <iframe
                    src={contactSettings.googleMapEmbedUrl}
                    width="100%"
                    height="180"
                    className="h-[180px] rounded-xl md:h-[220px]"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Bản đồ LUNA Photo Studio"
                  />
                ) : (
                  <div className="flex h-[180px] items-center justify-center rounded-xl bg-[#1C1C1C] text-sm text-[#A3A3A3] md:h-[220px]">Bản đồ studio</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#D6A85C]/10 bg-[#080808] py-8 text-center md:py-14">
        <div className="container-custom">
          <h2 className="mx-auto max-w-3xl font-heading text-3xl font-medium leading-tight text-[#F7F1E8] md:text-5xl">
            Sẵn sàng lưu giữ khoảnh khắc của bạn?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-[#A3A3A3] md:mt-4 md:leading-7">
            Gửi lịch chụp để LUNA tư vấn concept, nhiếp ảnh gia, địa điểm và khung giờ phù hợp.
          </p>
          <Link href="/dat-lich" className="btn-primary mt-5 uppercase md:mt-7">
            Đặt lịch ngay <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}

function SectionBar({
  eyebrow,
  title,
  href,
  cta,
}: {
  eyebrow: string;
  title: string;
  href?: string;
  cta?: string;
}) {
  return (
    <div className="mb-4 flex flex-col gap-3 md:mb-7 md:flex-row md:items-end md:justify-between md:gap-4">
      <div>
        <p className="text-xs font-bold uppercase text-[#D6A85C]">{eyebrow}</p>
        <h2 className="mt-2 font-heading text-2xl font-medium leading-tight text-[#F7F1E8] md:text-4xl">{title}</h2>
      </div>
      {href && (
        <Link href={href} className="btn-secondary w-full border-[#D6A85C]/30 px-5 text-xs uppercase text-[#F5C76B] sm:w-fit">
          {cta} <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}

function parsePortfolioGallery(value?: string | null): string[] {
  if (!value) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.filter((entry) => typeof entry === "string" && entry.length > 0) : [];
  } catch {
    return [];
  }
}

function BeforeAfterCard({ item, index }: { item?: PortfolioItem; index: number }) {
  const title = item?.title || "Bộ ảnh LUNA";
  const gallery = parsePortfolioGallery(item?.gallery);
  const fallbackImg = index % 2 === 0 ? "/images/photo-studio-hero.png" : "/images/photo-portfolio.png";
  const beforeImg = item?.beforeImage || gallery[0] || null;
  const afterImg = item?.afterImage || gallery[1] || gallery[0] || null;
  const primaryImg = afterImg || beforeImg || fallbackImg;
  const hasComparison = Boolean(beforeImg && afterImg && beforeImg !== afterImg);

  return (
    <Link href="/portfolio" className="group block overflow-hidden rounded-2xl border border-[#D6A85C]/18 bg-[#141414]">
      <div className={`relative aspect-[2.7/1] overflow-hidden ${hasComparison ? "grid grid-cols-2" : ""}`}>
        {hasComparison ? (
          <>
        <div className="relative">
          <Image src={beforeImg as string} alt={`Ảnh hậu trường ${title}`} fill sizes="25vw" className="object-cover grayscale-[0.15]" />
        </div>
        <div className="relative">
          <Image src={afterImg as string} alt={`Ảnh hoàn thiện ${title}`} fill sizes="25vw" className="object-cover object-center" />
        </div>
          </>
        ) : (
          <Image src={primaryImg} alt={`Portfolio ${title}`} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover object-center transition duration-500 group-hover:scale-105" />
        )}
        <span className="absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#F5C76B] text-[#080808]">
          +
        </span>
      </div>
    </Link>
  );
}
