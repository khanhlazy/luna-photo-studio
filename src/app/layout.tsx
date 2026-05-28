import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Đặt lịch chụp ảnh chuyên nghiệp tại Quảng Ngãi | LUNA Photo Studio",
  description:
    "Dịch vụ chụp ảnh cưới, kỷ yếu, cá nhân, couple, gia đình, sản phẩm và sự kiện. Tư vấn concept miễn phí, đặt lịch nhanh, hỗ trợ studio và ngoại cảnh.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  openGraph: {
    title: "LUNA Photo Studio - Đặt lịch chụp ảnh chuyên nghiệp",
    description:
      "Dịch vụ chụp ảnh cưới, kỷ yếu, cá nhân, couple, gia đình, sản phẩm và sự kiện tại Quảng Ngãi.",
    type: "website",
    locale: "vi_VN",
  },
  twitter: {
    card: "summary_large_image",
    title: "LUNA Photo Studio",
    description: "Dịch vụ chụp ảnh chuyên nghiệp tại Quảng Ngãi",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
