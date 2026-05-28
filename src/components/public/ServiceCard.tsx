"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, CalendarCheck, Clock } from "lucide-react";
import { formatDuration, formatPrice } from "@/lib/utils";

interface ServiceCardProps {
  service: {
    id: string;
    name: string;
    slug: string;
    category: string;
    shortDescription: string | null;
    basePrice: number;
    durationMin: number;
    thumbnail: string | null;
  };
}

const serviceVisuals: Record<string, { src: string; position: string }> = {
  "chup-anh-cuoi": { src: "/images/photo-studio-hero.png", position: "70% 45%" },
  "chup-anh-ky-yeu": { src: "/images/photo-portfolio.png", position: "center" },
  "chup-anh-ca-nhan": { src: "/images/photo-studio-hero.png", position: "62% 42%" },
  "chup-anh-couple": { src: "/images/photo-portfolio.png", position: "center" },
  "chup-anh-gia-dinh": { src: "/images/photo-studio-hero.png", position: "58% 44%" },
  "chup-anh-san-pham": { src: "/images/photo-portfolio.png", position: "center" },
  "chup-anh-su-kien": { src: "/images/photo-studio-hero.png", position: "68% 45%" },
  "chup-anh-profile-doanh-nghiep": { src: "/images/photo-portfolio.png", position: "center" },
};

export default function ServiceCard({ service }: ServiceCardProps) {
  const visual = serviceVisuals[service.slug] || { src: service.thumbnail || "/images/photo-studio-hero.png", position: "68% 42%" };
  const src = service.thumbnail || visual.src;

  return (
    <motion.article
      whileHover={{ y: -7 }}
      transition={{ duration: 0.22 }}
      className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-[#D6A85C]/22 bg-[#141414] shadow-[0_18px_50px_rgba(0,0,0,0.32)] transition-colors hover:border-[#D6A85C]/45"
    >
      <Link href={`/dich-vu/${service.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-[#1C1C1C] sm:aspect-[1.2/1]">
        <Image
          src={src}
          alt={`Hình ảnh dịch vụ ${service.name}`}
          fill
          sizes="(min-width: 1024px) 17vw, (min-width: 768px) 33vw, 100vw"
          className="object-cover opacity-90"
          style={{ objectPosition: service.thumbnail ? "center" : visual.position }}
        />
        <span className="absolute left-3 top-3 rounded-full border border-[#D6A85C]/22 bg-[#080808]/62 px-3 py-1.5 text-[11px] font-bold text-[#F5C76B] backdrop-blur-xl sm:left-4 sm:top-4 sm:text-xs">
          {service.category}
        </span>
      </Link>

      <div className="relative z-10 -mt-px flex flex-1 flex-col bg-[#141414] p-4">
        <Link href={`/dich-vu/${service.slug}`} className="group/title">
          <h3 className="font-body text-[15px] font-bold text-[#F7F1E8] group-hover/title:text-[#F5C76B]">{service.name}</h3>
          <p className="mt-1 line-clamp-2 min-h-10 text-xs leading-5 text-[#A3A3A3]">
            {service.shortDescription || "Gói chụp ảnh chỉn chu theo concept riêng"}
          </p>
        </Link>

        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-xs text-[#A3A3A3]">Từ</p>
            <p className="text-sm font-black text-[#F5C76B]">{formatPrice(service.basePrice)}</p>
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs text-[#A3A3A3]">
            <Clock className="h-3.5 w-3.5 text-[#F5C76B]" />
            {formatDuration(service.durationMin)}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-[1fr_44px] gap-2 border-t border-[#D6A85C]/10 pt-4">
          <Link href={`/dat-lich?service=${service.slug}`} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#D6A85C] px-3 text-xs font-bold uppercase text-[#080808] transition hover:-translate-y-0.5">
            <CalendarCheck className="h-4 w-4" />
            Đặt lịch
          </Link>
          <Link
            href={`/dich-vu/${service.slug}`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D6A85C]/22 bg-white/[0.04] text-[#F5C76B] transition hover:border-[#D6A85C]/50"
            aria-label={`Xem chi tiết ${service.name}`}
          >
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
