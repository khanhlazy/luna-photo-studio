"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
} from "lucide-react";

const trustItems = [
  "Tư vấn concept miễn phí",
  "Nhiếp ảnh gia chuyên nghiệp",
  "Hỗ trợ studio & ngoại cảnh",
  "Xác nhận lịch rõ ràng",
];

export default function HeroSection() {
  return (
    <section className="relative -mt-20 overflow-hidden bg-[#080808] pb-6 pt-24 sm:pb-10 md:min-h-[calc(100vh+4rem)] md:pt-36">
      <Image
        src="/images/photo-studio-hero.png"
        alt="Không gian chụp ảnh cinematic của LUNA Photo Studio"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[64%_center] md:object-[70%_center]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,8,8,0.98)_0%,rgba(8,8,8,0.92)_42%,rgba(8,8,8,0.48)_100%)] md:bg-[linear-gradient(90deg,rgba(8,8,8,0.97)_0%,rgba(8,8,8,0.86)_30%,rgba(8,8,8,0.38)_62%,rgba(8,8,8,0.22)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_58%_32%,rgba(245,199,107,0.16),transparent_26rem)]" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#080808] to-transparent" />

      <div className="container-custom relative z-10 grid gap-6 md:min-h-[calc(100vh-7rem)] md:items-center md:gap-8 md:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl"
        >
          <div className="mb-3 inline-flex rounded-full border border-[#D6A85C]/28 bg-[#141414]/55 px-4 py-2 text-[11px] font-bold uppercase text-[#D6A85C] backdrop-blur-xl md:mb-6 md:px-5 md:text-sm">
            LUNA Photo Studio
          </div>

          <h1 className="max-w-4xl text-[2.65rem] font-medium uppercase tracking-wider leading-[1.35] drop-shadow-[0_18px_38px_rgba(0,0,0,0.4)] sm:text-7xl sm:leading-[1.2] lg:text-[5.35rem]">
            <span className="bg-[linear-gradient(110deg,#FFFFFF_0%,#F7F1E8_40%,#D6A85C_100%)] bg-clip-text text-transparent py-2">
              Đặt lịch chụp ảnh chuyên nghiệp
            </span>
            <span className="mt-3 block font-heading text-[0.68em] font-normal normal-case italic tracking-normal leading-[1.15] text-[#D6D0C7]">
              cho mọi khoảnh khắc đáng nhớ
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-6 text-[#F7F1E8] md:mt-7 md:text-lg md:leading-8">
            Chụp ảnh cưới, kỷ yếu, cá nhân, gia đình, sản phẩm và sự kiện. Tư vấn concept nhanh, đặt lịch dễ dàng, hình ảnh chỉn chu.
          </p>

          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row md:mt-8 md:gap-3">
            <Link href="/dat-lich" className="btn-primary w-full px-8 py-4 text-base sm:w-auto">
              Đặt lịch ngay <CalendarCheck className="h-5 w-5" />
            </Link>
            <Link href="/bang-gia" className="btn-secondary w-full border-[#F5C76B]/45 px-8 py-4 text-base text-[#F5C76B] sm:w-auto">
              Xem bảng giá <ArrowRight className="h-5 w-5" />
            </Link>
          </div>

          <div className="mt-5 grid max-w-4xl gap-2 text-sm text-[#F7F1E8] sm:grid-cols-2 md:mt-8 lg:grid-cols-4">
            {trustItems.map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-full border border-[#F5C76B]/18 bg-[#141414]/68 px-3 py-2.5 md:px-4 md:py-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#F5C76B]/22 text-[#F5C76B] md:h-9 md:w-9">
                  <CheckCircle2 className="h-4 w-4" />
                </span>
                <span className="text-xs font-semibold md:text-sm">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
