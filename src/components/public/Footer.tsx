import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, Phone } from "lucide-react";
import type { ContactSettings } from "@/lib/contact-settings";

const quickLinks = [
  { href: "/dich-vu", label: "Dịch vụ chụp ảnh" },
  { href: "/bang-gia", label: "Bảng giá" },
  { href: "/dat-lich", label: "Đặt lịch" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/blog", label: "Blog chụp ảnh" },
];

const services = [
  "Chụp ảnh cưới",
  "Chụp ảnh kỷ yếu",
  "Chụp ảnh cá nhân",
  "Chụp ảnh sản phẩm",
  "Chụp ảnh sự kiện",
];

export default function Footer({ contactSettings }: { contactSettings: ContactSettings }) {
  return (
    <footer className="relative overflow-hidden border-t border-[#D6A85C]/12 bg-[#080808]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D6A85C]/45 to-transparent" />
      <div className="container-custom py-10 md:py-14">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
          <div>
            <Link href="/" className="mb-6 block w-fit">
              <Image
                src="/images/logo_photo_transparent_v2.png"
                alt={contactSettings.studioName}
                width={500}
                height={125}
                className="h-[72px] w-auto md:h-[96px]"
              />
            </Link>
            <p className="max-w-sm text-sm leading-7 text-[#A3A3A3]">
              Studio chụp ảnh chuyên nghiệp cho ảnh cưới, kỷ yếu, cá nhân, gia đình, sản phẩm và sự kiện. Tư vấn concept rõ ràng, lịch hẹn chỉn chu.
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-bold text-[#F7F1E8] md:mb-4">Liên kết nhanh</h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 md:block md:space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-[#A3A3A3] transition-colors hover:text-[#D6A85C]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-bold text-[#F7F1E8] md:mb-4">Dịch vụ</h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 md:block md:space-y-3">
              {services.map((service) => (
                <li key={service} className="text-sm text-[#A3A3A3]">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold text-[#F7F1E8]">Liên hệ</h4>
            <div className="space-y-3.5">
              <div className="flex items-start gap-3 text-sm leading-6 text-[#A3A3A3]">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#D6A85C]/18 bg-[#D6A85C]/8 text-[#D6A85C]">
                  <MapPin className="h-4 w-4" strokeWidth={2.2} />
                </span>
                <span>{contactSettings.address}</span>
              </div>
              <a href={contactSettings.telHref} className="flex items-center gap-3 text-sm leading-6 text-[#A3A3A3] transition-colors hover:text-[#D6A85C]">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#D6A85C]/18 bg-[#D6A85C]/8 text-[#D6A85C]">
                  <Phone className="h-4 w-4" strokeWidth={2.2} />
                </span>
                <span>{contactSettings.phone}</span>
              </a>
              <div className="flex items-center gap-3 text-sm leading-6 text-[#A3A3A3]">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#D6A85C]/18 bg-[#D6A85C]/8 text-[#D6A85C]">
                  <Clock className="h-4 w-4" strokeWidth={2.2} />
                </span>
                <span>{contactSettings.openingHours}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-[#D6A85C]/10 pt-5 text-xs text-[#8A8A8A] sm:flex-row sm:items-center sm:justify-between md:mt-12 md:pt-6">
          <p>© {new Date().getFullYear()} {contactSettings.studioName}. Bảo lưu mọi quyền.</p>
          <div className="flex gap-4">
            {contactSettings.facebookUrl && (
              <a href={contactSettings.facebookUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#D6A85C]">
                Facebook
              </a>
            )}
            {contactSettings.tiktokUrl && (
              <a href={contactSettings.tiktokUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#D6A85C]">
                TikTok
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
