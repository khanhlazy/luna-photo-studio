import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import bcrypt from "bcryptjs";
import path from "path";
import crypto from "crypto";

const adapter = new PrismaBetterSqlite3({
  url: `file:${path.join(__dirname, "dev.db")}`,
});
const prisma = new PrismaClient({ adapter });

const images = {
  hero: "https://images.unsplash.com/photo-1603425013520-e0b30e6e37dc?auto=format&fit=crop&w=1200&q=80",
  wedding: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80",
  graduation: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80",
  portrait: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80",
  couple: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=80",
  family: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1200&q=80",
  product: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80",
  event: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
  business: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80",
  photographer1: "https://images.unsplash.com/photo-1554046920-90dc5f3ac6ed?auto=format&fit=crop&w=300&q=80",
  photographer2: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
  photographer3: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=300&q=80",
  photographer4: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
  avatar1: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80",
  avatar2: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=300&q=80",
  avatar3: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80",
  avatar4: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=300&q=80",
  portfolio1: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1200&q=80",
  portfolio2: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
  portfolio3: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1200&q=80",
  portfolio4: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=80",
  portfolio5: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
  portfolio6: "https://images.unsplash.com/photo-1617331140180-e8262094733a?auto=format&fit=crop&w=1200&q=80",
  portfolio7: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80",
  portfolio8: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1200&q=80",
  portfolio9: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=1200&q=80",
  blog1: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
  blog2: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80",
  blog3: "https://images.unsplash.com/photo-1493863641943-9b68992a8d07?auto=format&fit=crop&w=1200&q=80",
  blog4: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1200&q=80",
  blog5: "https://images.unsplash.com/photo-1518131672697-613becd4fab5?auto=format&fit=crop&w=1200&q=80",
  blog6: "https://images.unsplash.com/photo-1471341971476-ae15ff5dd4ea?auto=format&fit=crop&w=1200&q=80",
};

function list(items: string[]) {
  return JSON.stringify(items);
}

async function upsertStaff({
  email, name, displayName, bio, experienceYears, specialties, sortOrder, avatar
}: {
  email: string; name: string; displayName: string; bio: string; experienceYears: number; specialties: string[]; sortOrder: number; avatar: string;
}) {
  const hashedPassword = await bcrypt.hash("Admin@123456", 12);
  const user = await prisma.user.upsert({
    where: { email },
    update: { name, password: hashedPassword, role: "STAFF", status: "ACTIVE", avatar },
    create: { email, password: hashedPassword, name, role: "STAFF", status: "ACTIVE", avatar },
  });

  return prisma.staffProfile.upsert({
    where: { userId: user.id },
    update: {
      displayName, avatar, bio, experienceYears, specialties: list(specialties),
      workingStatus: "ACTIVE", serviceRadiusKm: 35,
      workingHours: JSON.stringify({ start: "08:00", end: "21:00", daysOff: [0] }), sortOrder,
    },
    create: {
      userId: user.id, displayName, avatar, bio, experienceYears, specialties: list(specialties),
      workingStatus: "ACTIVE", serviceRadiusKm: 35,
      workingHours: JSON.stringify({ start: "08:00", end: "21:00", daysOff: [0] }), sortOrder,
    },
  });
}

async function main() {
  console.log("Bắt đầu tạo dữ liệu mẫu cho LUNA Photo Studio...");

  const hashedPassword = await bcrypt.hash("Admin@123456", 12);

  const admin = await prisma.user.upsert({
    where: { email: "admin@lunaphoto.vn" },
    update: { password: hashedPassword, name: "Admin LUNA Photo", role: "ADMIN", status: "ACTIVE" },
    create: { email: "admin@lunaphoto.vn", password: hashedPassword, name: "Admin LUNA Photo", role: "ADMIN", status: "ACTIVE", avatar: null },
  });

  await prisma.staffProfile.updateMany({ data: { workingStatus: "INACTIVE" } });

  const staffProfiles = await Promise.all([
    upsertStaff({
      email: "khanh@lunaphoto.vn", name: "Khánh Nguyễn", displayName: "Khánh Nguyễn",
      bio: "Khánh chuyên chụp ảnh cưới, couple và chân dung theo phong cách tự nhiên, cảm xúc và cinematic.",
      experienceYears: 5, specialties: ["Ảnh cưới", "Ảnh couple", "Ảnh chân dung"], sortOrder: 1, avatar: images.photographer1
    }),
    upsertStaff({
      email: "linh@lunaphoto.vn", name: "Linh Studio", displayName: "Linh Studio",
      bio: "Linh có thế mạnh về ánh sáng studio, tạo dáng chân dung và ảnh profile chuyên nghiệp.",
      experienceYears: 4, specialties: ["Ảnh cá nhân", "Profile doanh nghiệp", "Kỷ yếu"], sortOrder: 2, avatar: images.photographer2
    }),
    upsertStaff({
      email: "minh@lunaphoto.vn", name: "Minh Wedding", displayName: "Minh Wedding",
      bio: "Minh theo đuổi phong cách ảnh cưới lãng mạn, chỉn chu và giàu cảm xúc.",
      experienceYears: 6, specialties: ["Ảnh cưới", "Pre-wedding", "Gia đình"], sortOrder: 3, avatar: images.photographer3
    }),
    upsertStaff({
      email: "an@lunaphoto.vn", name: "An Product", displayName: "An Product",
      bio: "An chuyên chụp ảnh sản phẩm, lookbook, đồ ăn và nội dung hình ảnh cho shop online.",
      experienceYears: 3, specialties: ["Ảnh sản phẩm", "Ảnh thương mại điện tử", "Sự kiện"], sortOrder: 4, avatar: images.photographer4
    })
  ]);

  await prisma.service.updateMany({ data: { status: "INACTIVE", featured: false } });
  await prisma.serviceStaff.deleteMany();

  const services = [
    {
      name: "Chụp ảnh cưới", slug: "chup-anh-cuoi", category: "WEDDING",
      shortDescription: "Gói chụp ảnh cưới chuyên nghiệp, phù hợp cho album cưới, pre-wedding, concept lãng mạn.",
      description: "Gói chụp ảnh cưới chuyên nghiệp, phù hợp cho album cưới, pre-wedding, concept lãng mạn và sang trọng. Tư vấn concept miễn phí.",
      basePrice: 3500000, durationMin: 240, thumbnail: images.wedding, gallery: list([images.wedding, images.portfolio1]),
      benefits: list(["Tư vấn concept trước buổi chụp", "Hỗ trợ tạo dáng trong suốt buổi chụp", "Trang phục cơ bản"]),
      occasions: list(["Pre-wedding", "Album cưới"]), styleSuggestions: list(["Lãng mạn", "Cinematic", "Hàn Quốc"]),
      deliverables: list(["Giao ảnh gốc chọn lọc", "Chỉnh màu toàn bộ ảnh chọn", "Retouch kỹ 30 ảnh", "Link album online"]),
      includedEditedPhotos: 30, shootingLocationOptions: list(["Tại studio", "Ngoại cảnh", "Phim trường"]),
      seoTitle: "Chụp ảnh cưới chuyên nghiệp tại Quảng Ngãi | LUNA Photo Studio", seoDescription: "Gói chụp ảnh cưới, pre-wedding, album cưới với concept lãng mạn, tự nhiên và sang trọng. Tư vấn concept miễn phí.",
      featured: true, sortOrder: 1, status: "ACTIVE"
    },
    {
      name: "Chụp ảnh kỷ yếu", slug: "chup-anh-ky-yeu", category: "GRADUATION",
      shortDescription: "Gói chụp ảnh kỷ yếu cá nhân, nhóm bạn, lớp học.",
      description: "Gói chụp ảnh kỷ yếu cá nhân, nhóm bạn, lớp học với concept áo dài, học sinh sinh viên, ngoại cảnh.",
      basePrice: 1200000, durationMin: 180, thumbnail: images.graduation, gallery: list([images.graduation, images.portfolio2]),
      benefits: list(["Tư vấn concept áo dài hoặc đồng phục", "Hỗ trợ tạo dáng nhóm", "Phụ kiện cơ bản"]),
      occasions: list(["Kỷ yếu cá nhân", "Kỷ yếu nhóm", "Chụp lớp"]), styleSuggestions: list(["Áo dài", "Thanh xuân", "Ngoại cảnh"]),
      deliverables: list(["Giao ảnh gốc chọn lọc", "Chỉnh màu toàn bộ ảnh chọn", "Retouch kỹ 15 ảnh", "Link album online"]),
      includedEditedPhotos: 15, shootingLocationOptions: list(["Tại trường học", "Ngoại cảnh", "Tại studio"]),
      seoTitle: "Chụp ảnh kỷ yếu đẹp tại Quảng Ngãi | LUNA Photo Studio", seoDescription: "Gói chụp ảnh kỷ yếu cá nhân, nhóm bạn, lớp học với concept áo dài, học sinh sinh viên, ngoại cảnh.",
      featured: true, sortOrder: 2, status: "ACTIVE"
    },
    {
      name: "Chụp ảnh cá nhân", slug: "chup-anh-ca-nhan", category: "PORTRAIT",
      shortDescription: "Chụp ảnh chân dung, profile, sinh nhật, beauty portrait.",
      description: "Chụp ảnh chân dung, profile, sinh nhật, beauty portrait, ảnh cá nhân chuyên nghiệp, phù hợp mạng xã hội và thương hiệu cá nhân.",
      basePrice: 800000, durationMin: 90, thumbnail: images.portrait, gallery: list([images.portrait, images.portfolio3]),
      benefits: list(["Tư vấn trang phục và góc mặt", "Hỗ trợ tạo dáng", "Có thể thêm makeup/styling"]),
      occasions: list(["Sinh nhật", "Beauty portrait", "Profile cá nhân"]), styleSuggestions: list(["Chân dung", "Tối giản", "Editorial"]),
      deliverables: list(["Giao ảnh gốc chọn lọc", "Chỉnh màu toàn bộ ảnh chọn", "Retouch kỹ 10 ảnh"]),
      includedEditedPhotos: 10, shootingLocationOptions: list(["Tại studio", "Ngoại cảnh"]),
      seoTitle: "Chụp ảnh cá nhân, profile chuyên nghiệp | LUNA Photo Studio", seoDescription: "Chụp ảnh chân dung, profile, sinh nhật, beauty portrait, ảnh cá nhân chuyên nghiệp, phù hợp mạng xã hội và thương hiệu cá nhân.",
      featured: true, sortOrder: 3, status: "ACTIVE"
    },
    {
      name: "Chụp ảnh couple", slug: "chup-anh-couple", category: "COUPLE",
      shortDescription: "Gói chụp ảnh couple, cặp đôi, anniversary.",
      description: "Gói chụp ảnh couple, cặp đôi, anniversary với concept tự nhiên, Hàn Quốc hoặc cinematic.",
      basePrice: 1500000, durationMin: 120, thumbnail: images.couple, gallery: list([images.couple]),
      benefits: list(["Tư vấn concept cặp đôi", "Hỗ trợ tạo dáng tự nhiên"]), occasions: list(["Anniversary", "Kỷ niệm yêu nhau"]),
      styleSuggestions: list(["Lãng mạn", "Cinematic", "Hàn Quốc"]), deliverables: list(["Giao ảnh gốc chọn lọc", "Chỉnh màu toàn bộ", "Retouch kỹ 15 ảnh"]),
      includedEditedPhotos: 15, shootingLocationOptions: list(["Tại studio", "Ngoại cảnh"]),
      seoTitle: "Chụp ảnh couple lãng mạn tại Quảng Ngãi | LUNA Photo Studio", seoDescription: "Gói chụp ảnh couple, cặp đôi, anniversary với concept tự nhiên, Hàn Quốc hoặc cinematic.",
      featured: false, sortOrder: 4, status: "ACTIVE"
    },
    {
      name: "Chụp ảnh gia đình", slug: "chup-anh-gia-dinh", category: "FAMILY",
      shortDescription: "Chụp ảnh gia đình tại studio, tại nhà hoặc ngoại cảnh.",
      description: "Chụp ảnh gia đình tại studio, tại nhà hoặc ngoại cảnh, lưu giữ khoảnh khắc thân thương.",
      basePrice: 1800000, durationMin: 120, thumbnail: images.family, gallery: list([images.family]),
      benefits: list(["Tư vấn trang phục gia đình", "Hỗ trợ tạo dáng cho trẻ nhỏ"]), occasions: list(["Kỷ niệm gia đình", "Thôi nôi"]),
      styleSuggestions: list(["Ấm áp", "Tự nhiên"]), deliverables: list(["Giao ảnh gốc chọn lọc", "Chỉnh màu", "Retouch kỹ 20 ảnh", "Album gỗ mini"]),
      includedEditedPhotos: 20, shootingLocationOptions: list(["Tại studio", "Tại nhà", "Ngoại cảnh"]),
      seoTitle: "Chụp ảnh gia đình ấm áp, tự nhiên | LUNA Photo Studio", seoDescription: "Chụp ảnh gia đình tại studio, tại nhà hoặc ngoại cảnh, lưu giữ khoảnh khắc thân thương.",
      featured: false, sortOrder: 5, status: "ACTIVE"
    },
    {
      name: "Chụp ảnh sản phẩm", slug: "chup-anh-san-pham", category: "PRODUCT",
      shortDescription: "Chụp ảnh sản phẩm mỹ phẩm, thời trang, đồ ăn, phụ kiện.",
      description: "Chụp ảnh sản phẩm mỹ phẩm, thời trang, đồ ăn, phụ kiện, thương mại điện tử với ánh sáng chuyên nghiệp.",
      basePrice: 1000000, durationMin: 120, thumbnail: images.product, gallery: list([images.product]),
      benefits: list(["Setup ánh sáng chuyên nghiệp", "Hỗ trợ props cơ bản"]), occasions: list(["Ra mắt sản phẩm", "Menu nhà hàng"]),
      styleSuggestions: list(["Tối giản", "Lifestyle"]), deliverables: list(["Ảnh gốc", "Retouch kỹ 15 ảnh sản phẩm", "File tối ưu web"]),
      includedEditedPhotos: 15, shootingLocationOptions: list(["Tại studio", "Tại cửa hàng"]),
      seoTitle: "Chụp ảnh sản phẩm cho shop online | LUNA Photo Studio", seoDescription: "Chụp ảnh sản phẩm mỹ phẩm, thời trang, đồ ăn, phụ kiện, thương mại điện tử với ánh sáng chuyên nghiệp.",
      featured: false, sortOrder: 6, status: "ACTIVE"
    },
    {
      name: "Chụp ảnh sự kiện", slug: "chup-anh-su-kien", category: "EVENT",
      shortDescription: "Chụp ảnh sự kiện khai trương, hội nghị, tiệc công ty.",
      description: "Chụp ảnh khai trương, hội nghị, tiệc công ty, sinh nhật, lễ kỷ niệm với ekip chuyên nghiệp.",
      basePrice: 2500000, durationMin: 240, thumbnail: images.event, gallery: list([images.event]),
      benefits: list(["Ghi hình toàn bộ sự kiện", "Giao ảnh nhanh 24h"]), occasions: list(["Khai trương", "Hội nghị", "Lễ kỷ niệm"]),
      styleSuggestions: list(["Phóng sự", "Doanh nghiệp"]), deliverables: list(["Chỉnh màu toàn bộ", "Link tải ảnh tốc độ cao"]),
      includedEditedPhotos: 100, shootingLocationOptions: list(["Tại địa điểm sự kiện"]),
      seoTitle: "Chụp ảnh sự kiện chuyên nghiệp | LUNA Photo Studio", seoDescription: "Chụp ảnh khai trương, hội nghị, tiệc công ty, sinh nhật, lễ kỷ niệm với ekip chuyên nghiệp.",
      featured: true, sortOrder: 7, status: "ACTIVE"
    },
    {
      name: "Chụp ảnh doanh nghiệp/profile", slug: "chup-anh-profile-doanh-nghiep", category: "BUSINESS",
      shortDescription: "Chụp ảnh profile cá nhân, nhân sự công ty, CV.",
      description: "Chụp ảnh profile cá nhân, nhân sự công ty, CV, LinkedIn, thương hiệu cá nhân chuyên nghiệp.",
      basePrice: 900000, durationMin: 90, thumbnail: images.business, gallery: list([images.business]),
      benefits: list(["Setup ánh sáng chuyên nghiệp", "Hướng dẫn biểu cảm"]), occasions: list(["Làm CV", "Cập nhật LinkedIn", "Profile công ty"]),
      styleSuggestions: list(["Doanh nghiệp", "Hiện đại"]), deliverables: list(["Retouch kỹ 5 ảnh", "File in ấn và file web"]),
      includedEditedPhotos: 5, shootingLocationOptions: list(["Tại studio", "Tại văn phòng công ty"]),
      seoTitle: "Chụp ảnh profile doanh nghiệp, CV, LinkedIn | LUNA Photo Studio", seoDescription: "Chụp ảnh profile cá nhân, nhân sự công ty, CV, LinkedIn, thương hiệu cá nhân chuyên nghiệp.",
      featured: false, sortOrder: 8, status: "ACTIVE"
    },
  ];

  const dbServices = [];
  for (const service of services) {
    const s = await prisma.service.upsert({ where: { slug: service.slug }, update: service, create: service });
    dbServices.push(s);
  }

  const activeServices = await prisma.service.findMany({ where: { status: "ACTIVE" } });
  
  // Link staff to services based on specialties roughly
  for (const service of activeServices) {
    for (const profile of staffProfiles) {
      if (
        (profile.displayName === "Khánh Nguyễn" && ["WEDDING", "COUPLE", "PORTRAIT", "FAMILY"].includes(service.category)) ||
        (profile.displayName === "Linh Studio" && ["PORTRAIT", "BUSINESS", "GRADUATION"].includes(service.category)) ||
        (profile.displayName === "Minh Wedding" && ["WEDDING", "FAMILY", "EVENT"].includes(service.category)) ||
        (profile.displayName === "An Product" && ["PRODUCT", "EVENT"].includes(service.category))
      ) {
        await prisma.serviceStaff.upsert({
          where: { serviceId_staffId: { serviceId: service.id, staffId: profile.id } },
          update: {}, create: { serviceId: service.id, staffId: profile.id },
        });
      }
    }
  }

  await prisma.portfolioItem.deleteMany();
  const portfolioItems = [
    { title: "Pre-wedding hoàng hôn biển", slug: "pre-wedding-hoang-hon-bien", style: "Ảnh cưới", description: "Bộ ảnh cưới lãng mạn trên bãi biển lúc hoàng hôn.", afterImage: images.wedding, status: "VISIBLE", sortOrder: 1 },
    { title: "Kỷ yếu áo dài sân trường", slug: "ky-yeu-ao-dai-san-truong", style: "Kỷ yếu", description: "Tà áo dài trắng thanh xuân tuổi học trò.", afterImage: images.graduation, status: "VISIBLE", sortOrder: 2 },
    { title: "Chân dung studio tối giản", slug: "chan-dung-studio-toi-gian", style: "Chân dung", description: "Chân dung beauty với phong cách ánh sáng mượt mà.", afterImage: images.portrait, status: "VISIBLE", sortOrder: 3 },
    { title: "Couple concept Hàn Quốc", slug: "couple-concept-han-quoc", style: "Couple", description: "Tình yêu nhẹ nhàng với tone màu pastel ngọt ngào.", afterImage: images.couple, status: "VISIBLE", sortOrder: 4 },
    { title: "Gia đình cuối tuần", slug: "gia-dinh-cuoi-tuan", style: "Gia đình", description: "Khoảnh khắc gia đình vui vẻ trong ngày cuối tuần bình yên.", afterImage: images.family, status: "VISIBLE", sortOrder: 5 },
    { title: "Sản phẩm mỹ phẩm nền sáng", slug: "san-pham-my-pham-nen-sang", style: "Sản phẩm", description: "Concept chụp mỹ phẩm tinh tế dùng cho thương mại điện tử.", afterImage: images.product, status: "VISIBLE", sortOrder: 6 },
    { title: "Sự kiện khai trương showroom", slug: "su-kien-khai-truong-showroom", style: "Sự kiện", description: "Phóng sự khai trương chuyên nghiệp, bắt trọn khoảnh khắc.", afterImage: images.event, status: "VISIBLE", sortOrder: 7 },
    { title: "Profile doanh nghiệp hiện đại", slug: "profile-doanh-nghiep-hien-dai", style: "Doanh nghiệp", description: "Ảnh profile lịch sự, đáng tin cậy cho giám đốc.", afterImage: images.business, status: "VISIBLE", sortOrder: 8 },
    { title: "Ảnh sinh nhật cá nhân", slug: "anh-sinh-nhat-ca-nhan", style: "Chân dung", description: "Lưu giữ thanh xuân vào ngày sinh nhật đặc biệt.", afterImage: images.portfolio1, status: "VISIBLE", sortOrder: 9 },
    { title: "Lookbook thời trang tối giản", slug: "lookbook-thoi-trang-toi-gian", style: "Sản phẩm", description: "Concept lookbook với ánh sáng tự nhiên.", afterImage: images.portfolio2, status: "VISIBLE", sortOrder: 10 },
    { title: "Ảnh cưới ngoại cảnh Đà Nẵng", slug: "anh-cuoi-ngoai-canh-da-nang", style: "Ảnh cưới", description: "Hành trình yêu tại thành phố biển tuyệt đẹp.", afterImage: images.portfolio3, status: "VISIBLE", sortOrder: 11 },
    { title: "Kỷ yếu nhóm bạn thân", slug: "ky-yeu-nhom-ban-than", style: "Kỷ yếu", description: "Thanh xuân rực rỡ cùng hội bạn thân thiết.", afterImage: images.portfolio4, status: "VISIBLE", sortOrder: 12 },
    { title: "Sản phẩm đồ ăn nhà hàng", slug: "san-pham-do-an-nha-hang", style: "Sản phẩm", description: "Ảnh menu nhà hàng sắc nét và kích thích vị giác.", afterImage: images.portfolio5, status: "VISIBLE", sortOrder: 13 },
    { title: "Chân dung cinematic", slug: "chan-dung-cinematic", style: "Chân dung", description: "Ánh sáng đậm chất điện ảnh tạo chiều sâu cho gương mặt.", afterImage: images.portfolio6, status: "VISIBLE", sortOrder: 14 },
    { title: "Couple dã ngoại", slug: "couple-da-ngoai", style: "Couple", description: "Buổi dã ngoại tự nhiên tràn ngập tiếng cười.", afterImage: images.portfolio7, status: "VISIBLE", sortOrder: 15 },
    { title: "Ảnh team công ty", slug: "anh-team-cong-ty", style: "Doanh nghiệp", description: "Ảnh tập thể nhân sự công ty chuyên nghiệp, đoàn kết.", afterImage: images.portfolio8, status: "VISIBLE", sortOrder: 16 },
  ];

  for (const item of portfolioItems) {
    await prisma.portfolioItem.upsert({ where: { slug: item.slug }, update: item, create: item });
  }

  await prisma.blogPost.deleteMany();
  const blogs = [
    {
      title: "Kinh nghiệm chụp ảnh cưới đẹp tự nhiên", slug: "kinh-nghiem-chup-anh-cuoi-dep-tu-nhien",
      excerpt: "Gợi ý chuẩn bị trang phục, concept, địa điểm và tâm lý để bộ ảnh cưới có cảm xúc tự nhiên.",
      content: "# Kinh nghiệm chụp ảnh cưới đẹp tự nhiên\n\nMột bộ ảnh cưới đẹp không chỉ nằm ở bối cảnh mà còn ở cảm xúc của hai bạn.\n\n## Chọn concept phù hợp\nHãy bắt đầu từ câu chuyện tình yêu, trang phục và địa điểm hai bạn yêu thích.\n\n## Chuẩn bị trước buổi chụp\nNghỉ ngơi đủ, chuẩn bị phụ kiện đơn giản và trao đổi rõ timeline với studio.\n\n## Tin vào nhiếp ảnh gia\nNhiếp ảnh gia sẽ hướng dẫn dáng chụp để hai bạn thoải mái hơn trước ống kính.\n\n*Nếu anh/chị cần tư vấn concept hoặc đặt lịch chụp, LUNA Photo Studio luôn sẵn sàng hỗ trợ.*",
      thumbnail: images.blog1, category: "Ảnh cưới", seoTitle: "Kinh nghiệm chụp ảnh cưới đẹp tự nhiên | LUNA Photo Studio", seoDescription: "Gợi ý chuẩn bị concept, trang phục và địa điểm để chụp ảnh cưới đẹp tự nhiên.",
      status: "PUBLISHED", publishedAt: new Date(Date.now() - 10 * 86400000), authorId: admin.id
    },
    {
      title: "Chụp ảnh kỷ yếu nên chuẩn bị gì?", slug: "chup-anh-ky-yeu-nen-chuan-bi-gi",
      excerpt: "Checklist trang phục, thời gian, đạo cụ và concept cho buổi chụp kỷ yếu cá nhân hoặc theo nhóm.",
      content: "# Chụp ảnh kỷ yếu nên chuẩn bị gì?\n\nKỷ yếu đẹp cần sự đồng bộ giữa trang phục, thời gian và tinh thần của nhóm.\n\n## Trang phục\nÁo dài, đồng phục hoặc outfit concept nên được thống nhất trước.\n\n## Địa điểm\nChọn địa điểm có ánh sáng tốt, dễ di chuyển và phù hợp số lượng người.\n\n## Tạo dáng\nNên chuẩn bị vài dáng nhóm nhưng vẫn giữ khoảnh khắc tự nhiên.\n\n*Nếu anh/chị cần tư vấn concept hoặc đặt lịch chụp, LUNA Photo Studio luôn sẵn sàng hỗ trợ.*",
      thumbnail: images.blog2, category: "Kỷ yếu", seoTitle: "Chụp ảnh kỷ yếu nên chuẩn bị gì? | LUNA Photo Studio", seoDescription: "Checklist chuẩn bị trước khi chụp ảnh kỷ yếu cá nhân, nhóm bạn hoặc lớp học.",
      status: "PUBLISHED", publishedAt: new Date(Date.now() - 15 * 86400000), authorId: admin.id
    },
    {
      title: "Cách tạo dáng khi chụp ảnh cá nhân", slug: "cach-tao-dang-khi-chup-anh-ca-nhan",
      excerpt: "Những mẹo đơn giản để gương mặt, tay, vai và ánh mắt tự nhiên hơn khi chụp chân dung.",
      content: "# Cách tạo dáng khi chụp ảnh cá nhân\n\nKhông cần quá chuyên nghiệp, bạn vẫn có thể lên ảnh tự nhiên nếu hiểu vài nguyên tắc nhỏ.\n\n## Thả lỏng vai và tay\nĐừng giữ tay quá cứng. Hãy tương tác với tóc, áo, ghế hoặc đạo cụ.\n\n## Tìm góc mặt tốt\nNhiếp ảnh gia sẽ thử nhiều góc để tìm đường nét phù hợp nhất.\n\n## Giữ nhịp thở tự nhiên\nMột biểu cảm đẹp thường đến khi bạn thấy thoải mái.\n\n*Nếu anh/chị cần tư vấn concept hoặc đặt lịch chụp, LUNA Photo Studio luôn sẵn sàng hỗ trợ.*",
      thumbnail: images.blog3, category: "Chân dung", seoTitle: "Cách tạo dáng khi chụp ảnh cá nhân | LUNA Photo Studio", seoDescription: "Mẹo tạo dáng đơn giản khi chụp ảnh cá nhân, profile, sinh nhật hoặc beauty portrait.",
      status: "PUBLISHED", publishedAt: new Date(Date.now() - 20 * 86400000), authorId: admin.id
    },
    {
      title: "Chụp ảnh sản phẩm cho shop online cần lưu ý gì?", slug: "chup-anh-san-pham-cho-shop-online-can-luu-y-gi",
      excerpt: "Cách chuẩn bị sản phẩm, moodboard, background và góc chụp để ảnh bán hàng rõ ràng hơn.",
      content: "# Chụp ảnh sản phẩm cho shop online cần lưu ý gì?\n\nẢnh sản phẩm cần đẹp nhưng quan trọng hơn là rõ thông tin bán hàng.\n\n## Làm sạch sản phẩm\nKiểm tra bụi, nhãn, nếp gấp và bề mặt trước khi chụp.\n\n## Xác định phong cách\nTối giản, lifestyle hay thương mại điện tử sẽ cần cách setup khác nhau.\n\n## Giữ màu sắc nhất quán\nMàu ảnh đồng bộ giúp gian hàng chuyên nghiệp hơn.\n\n*Nếu anh/chị cần tư vấn concept hoặc đặt lịch chụp, LUNA Photo Studio luôn sẵn sàng hỗ trợ.*",
      thumbnail: images.blog4, category: "Sản phẩm", seoTitle: "Chụp ảnh sản phẩm cho shop online cần lưu ý gì?", seoDescription: "Gợi ý chuẩn bị trước khi chụp ảnh sản phẩm cho shop online và thương mại điện tử.",
      status: "PUBLISHED", publishedAt: new Date(Date.now() - 25 * 86400000), authorId: admin.id
    },
    {
      title: "Nên chụp ảnh studio hay ngoại cảnh?", slug: "nen-chup-anh-studio-hay-ngoai-canh",
      excerpt: "So sánh ưu điểm của chụp studio và ngoại cảnh để chọn hình thức phù hợp concept, thời gian và ngân sách.",
      content: "# Nên chụp ảnh studio hay ngoại cảnh?\n\nStudio và ngoại cảnh đều có thế mạnh riêng.\n\n## Studio\nKiểm soát ánh sáng tốt, riêng tư, phù hợp profile, beauty portrait và sản phẩm.\n\n## Ngoại cảnh\nCó nhiều bối cảnh tự nhiên, hợp ảnh cưới, couple, kỷ yếu và gia đình.\n\n## Lựa chọn theo concept\nNếu cần sự tối giản và chỉn chu, studio là lựa chọn tốt. Nếu muốn cảm xúc đời thường, ngoại cảnh sẽ hợp hơn.\n\n*Nếu anh/chị cần tư vấn concept hoặc đặt lịch chụp, LUNA Photo Studio luôn sẵn sàng hỗ trợ.*",
      thumbnail: images.blog5, category: "Kinh nghiệm", seoTitle: "Nên chụp ảnh studio hay ngoại cảnh? | LUNA Photo Studio", seoDescription: "So sánh chụp studio và ngoại cảnh để chọn hình thức chụp ảnh phù hợp.",
      status: "PUBLISHED", publishedAt: new Date(Date.now() - 30 * 86400000), authorId: admin.id
    },
    {
      title: "Cách chọn concept chụp ảnh phù hợp", slug: "cach-chon-concept-chup-anh-phu-hop",
      excerpt: "Gợi ý chọn concept dựa trên mục đích, trang phục, địa điểm, cá tính và cách sử dụng ảnh sau buổi chụp.",
      content: "# Cách chọn concept chụp ảnh phù hợp\n\nConcept tốt giúp buổi chụp có định hướng rõ ràng và ảnh cuối cùng đồng bộ hơn.\n\n## Xác định mục đích\nBạn cần ảnh lưu niệm, ảnh profile, ảnh cưới hay ảnh thương mại?\n\n## Chọn bảng màu\nMàu trang phục, background và ánh sáng nên đi cùng một tinh thần.\n\n## Giữ concept vừa đủ\nMột concept đẹp không cần quá nhiều đạo cụ, chỉ cần đúng cảm xúc.\n\n*Nếu anh/chị cần tư vấn concept hoặc đặt lịch chụp, LUNA Photo Studio luôn sẵn sàng hỗ trợ.*",
      thumbnail: images.blog6, category: "Concept", seoTitle: "Cách chọn concept chụp ảnh phù hợp | LUNA Photo Studio", seoDescription: "Gợi ý chọn concept chụp ảnh phù hợp với mục đích, trang phục, địa điểm và cá tính.",
      status: "PUBLISHED", publishedAt: new Date(Date.now() - 35 * 86400000), authorId: admin.id
    },
    {
      title: "Bí quyết chụp ảnh profile chuyên nghiệp", slug: "bi-quyet-chup-anh-profile-chuyen-nghiep",
      excerpt: "Tạo ấn tượng đầu tiên hoàn hảo trên LinkedIn và CV với một bức ảnh profile chuẩn chỉnh.",
      content: "# Bí quyết chụp ảnh profile chuyên nghiệp\n\nẢnh profile là gương mặt đại diện của bạn trên mạng lưới công việc.\n\n## Trang phục lịch sự\nVest, sơ mi hoặc áo thun có cổ, màu sắc trung tính luôn là lựa chọn an toàn.\n\n## Ánh sáng và thần thái\nÁnh sáng studio sẽ làm nổi bật đường nét. Hãy cười nhẹ nhàng để tạo sự tự tin và thân thiện.\n\n*Nếu anh/chị cần tư vấn concept hoặc đặt lịch chụp, LUNA Photo Studio luôn sẵn sàng hỗ trợ.*",
      thumbnail: images.portrait, category: "Doanh nghiệp", seoTitle: "Bí quyết chụp ảnh profile chuyên nghiệp | LUNA Photo Studio", seoDescription: "Tạo ấn tượng đầu tiên hoàn hảo trên LinkedIn và CV với một bức ảnh profile chuẩn chỉnh.",
      status: "PUBLISHED", publishedAt: new Date(Date.now() - 40 * 86400000), authorId: admin.id
    },
    {
      title: "Chụp ảnh sự kiện cần chuẩn bị những gì?", slug: "chup-anh-su-kien-can-chuan-bi-nhung-gi",
      excerpt: "Kinh nghiệm làm việc với nhiếp ảnh gia để không bỏ lỡ khoảnh khắc quan trọng trong sự kiện.",
      content: "# Chụp ảnh sự kiện cần chuẩn bị những gì?\n\nMột sự kiện diễn ra rất nhanh và không thể quay lại.\n\n## Timeline chi tiết\nCung cấp kịch bản chương trình cho ekip chụp ảnh để họ biết lúc nào có phần quan trọng.\n\n## Danh sách VIP\nLiệt kê những khách mời quan trọng để đảm bảo họ luôn có hình ảnh đẹp.\n\n*Nếu anh/chị cần tư vấn concept hoặc đặt lịch chụp, LUNA Photo Studio luôn sẵn sàng hỗ trợ.*",
      thumbnail: images.event, category: "Sự kiện", seoTitle: "Chụp ảnh sự kiện cần chuẩn bị những gì? | LUNA Photo Studio", seoDescription: "Kinh nghiệm làm việc với nhiếp ảnh gia để không bỏ lỡ khoảnh khắc quan trọng trong sự kiện.",
      status: "PUBLISHED", publishedAt: new Date(Date.now() - 45 * 86400000), authorId: admin.id
    },
  ];

  for (const blog of blogs) {
    await prisma.blogPost.upsert({ where: { slug: blog.slug }, update: blog, create: blog });
  }

  await prisma.review.deleteMany();
  const reviews = [
    { name: "Minh Thư", rating: 5, comment: "Ảnh rất tự nhiên, nhiếp ảnh gia hướng dẫn tạo dáng kỹ nên mình không bị ngượng. Rất hài lòng với bộ ảnh.", service: "Chụp ảnh cá nhân", avatar: images.avatar1 },
    { name: "Hoàng Nam", rating: 5, comment: "Studio làm việc chuyên nghiệp, ảnh profile rõ nét, ánh sáng đẹp và giao ảnh đúng hẹn.", service: "Chụp ảnh profile doanh nghiệp", avatar: images.avatar2 },
    { name: "Thu Trang", rating: 5, comment: "Nhóm mình chụp kỷ yếu rất vui, concept áo dài đẹp và ảnh chỉnh màu rất nhẹ nhàng.", service: "Chụp ảnh kỷ yếu", avatar: images.avatar3 },
    { name: "Anh Khoa", rating: 5, comment: "Ảnh sản phẩm sáng, sạch, phù hợp đăng Shopee và Facebook. Shop mình dùng ảnh thấy chuyên nghiệp hơn hẳn.", service: "Chụp ảnh sản phẩm", avatar: images.avatar4 },
    { name: "Quỳnh Anh", rating: 5, comment: "Ekip nhiệt tình, bắt khoảnh khắc đẹp, album cưới rất cảm xúc. Cảm ơn LUNA.", service: "Chụp ảnh cưới", avatar: images.avatar1 },
    { name: "Tiến Đạt", rating: 5, comment: "Bức ảnh gia đình chụp tại studio rất ấm cúng. Nước ảnh sáng, trong, bố mẹ mình rất thích.", service: "Chụp ảnh gia đình", avatar: images.avatar2 },
    { name: "Hải Yến", rating: 5, comment: "Chụp couple phong cách Hàn Quốc dễ thương vô cùng, makeup tự nhiên làm mình tự tin hơn hẳn.", service: "Chụp ảnh couple", avatar: images.avatar3 },
    { name: "Thành Trung", rating: 5, comment: "Đội ngũ nhanh nhẹn, linh hoạt. Loạt ảnh sự kiện khai trương lấy nét và bắt sáng cực chuẩn.", service: "Chụp ảnh sự kiện", avatar: images.avatar4 },
    { name: "Lan Phương", rating: 5, comment: "Concept chụp sinh nhật đơn giản nhưng tinh tế. Giá cả phải chăng, rất đáng tiền.", service: "Chụp ảnh cá nhân", avatar: images.avatar1 },
    { name: "Việt Dũng", rating: 5, comment: "Làm việc đúng giờ, không rườm rà. Chắc chắn sẽ quay lại chụp lookbook bộ sưu tập tiếp theo.", service: "Chụp ảnh sản phẩm", avatar: images.avatar2 },
  ];
  for (const review of reviews) {
    await prisma.review.create({ data: review });
  }

  // Create Customers & Bookings
  await prisma.bookingEvent.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.customer.deleteMany();

  const customerData = [
    { name: "Lê Văn A", phone: "0901234567", email: "a@gmail.com" },
    { name: "Nguyễn Thị B", phone: "0912345678", email: "b@gmail.com" },
    { name: "Trần Văn C", phone: "0923456789", email: "c@gmail.com" },
    { name: "Phạm Thị D", phone: "0934567890", email: "d@gmail.com" },
    { name: "Hoàng Văn E", phone: "0945678901", email: "e@gmail.com" },
    { name: "Vũ Thị F", phone: "0956789012", email: "f@gmail.com" },
    { name: "Đặng Văn G", phone: "0967890123", email: "g@gmail.com" },
    { name: "Bùi Thị H", phone: "0978901234", email: "h@gmail.com" },
    { name: "Đỗ Văn I", phone: "0989012345", email: "i@gmail.com" },
    { name: "Hồ Thị K", phone: "0990123456", email: "k@gmail.com" },
    { name: "Ngô Văn L", phone: "0891234567", email: "l@gmail.com" },
    { name: "Dương Thị M", phone: "0882345678", email: "m@gmail.com" },
  ];

  const customers = [];
  for (const c of customerData) {
    const cust = await prisma.customer.create({ data: c });
    customers.push(cust);
  }

  const staffProfilesDB = await prisma.staffProfile.findMany({ include: { user: true } });
  const weddingService = dbServices.find(s => s.category === "WEDDING");
  const graduationService = dbServices.find(s => s.category === "GRADUATION");
  const productService = dbServices.find(s => s.category === "PRODUCT");
  const businessService = dbServices.find(s => s.category === "BUSINESS");
  const eventService = dbServices.find(s => s.category === "EVENT");
  
  const bookingsData = [
    { cId: customers[0].id, sId: weddingService?.id, stId: staffProfilesDB[0].userId, status: "CONFIRMED", startH: 24, dur: 240, type: "OUTDOOR", p: 2, concept: "Hoàng hôn lãng mạn" },
    { cId: customers[1].id, sId: graduationService?.id, stId: staffProfilesDB[1].userId, status: "COMPLETED", startH: -48, dur: 180, type: "OUTDOOR", p: 5, concept: "Áo dài thanh xuân" },
    { cId: customers[2].id, sId: productService?.id, stId: staffProfilesDB[3].userId, status: "PENDING", startH: 72, dur: 120, type: "STUDIO", p: null, concept: "Mỹ phẩm thiên nhiên nền sáng" },
    { cId: customers[3].id, sId: businessService?.id, stId: staffProfilesDB[1].userId, status: "COMPLETED", startH: -24, dur: 90, type: "STUDIO", p: 1, concept: "Profile doanh nhân lịch lãm" },
    { cId: customers[4].id, sId: eventService?.id, stId: staffProfilesDB[2].userId, status: "CONFIRMED", startH: 48, dur: 240, type: "CLIENT_LOCATION", p: 50, concept: "Khai trương showroom" },
    { cId: customers[5].id, sId: weddingService?.id, stId: staffProfilesDB[0].userId, status: "COMPLETED", startH: -120, dur: 240, type: "STUDIO", p: 2, concept: "Cưới truyền thống phông trơn" },
    { cId: customers[6].id, sId: dbServices.find(s => s.category === "FAMILY")?.id, stId: staffProfilesDB[2].userId, status: "PENDING", startH: 144, dur: 120, type: "STUDIO", p: 4, concept: "Gia đình sum vầy" },
    { cId: customers[7].id, sId: dbServices.find(s => s.category === "COUPLE")?.id, stId: staffProfilesDB[0].userId, status: "NO_SHOW", startH: -72, dur: 120, type: "OUTDOOR", p: 2, concept: "Dã ngoại" },
    { cId: customers[8].id, sId: graduationService?.id, stId: staffProfilesDB[1].userId, status: "CANCELLED", startH: -10, dur: 180, type: "STUDIO", p: 3, concept: "Kỷ yếu nhóm bạn" },
    { cId: customers[9].id, sId: dbServices.find(s => s.category === "PORTRAIT")?.id, stId: staffProfilesDB[1].userId, status: "CONFIRMED", startH: 96, dur: 90, type: "STUDIO", p: 1, concept: "Chân dung tối giản" },
    { cId: customers[10].id, sId: productService?.id, stId: staffProfilesDB[3].userId, status: "COMPLETED", startH: -200, dur: 120, type: "STUDIO", p: null, concept: "Món ăn nhà hàng" },
    { cId: customers[11].id, sId: businessService?.id, stId: staffProfilesDB[1].userId, status: "CONFIRMED", startH: 168, dur: 90, type: "CLIENT_LOCATION", p: 1, concept: "Chụp văn phòng làm việc" },
    { cId: customers[0].id, sId: dbServices.find(s => s.category === "EVENT")?.id, stId: staffProfilesDB[3].userId, status: "PENDING", startH: 192, dur: 240, type: "CLIENT_LOCATION", p: 100, concept: "Lễ tất niên công ty" },
    { cId: customers[1].id, sId: dbServices.find(s => s.category === "COUPLE")?.id, stId: staffProfilesDB[0].userId, status: "COMPLETED", startH: -300, dur: 120, type: "STUDIO", p: 2, concept: "Hàn Quốc" },
    { cId: customers[2].id, sId: weddingService?.id, stId: staffProfilesDB[2].userId, status: "CONFIRMED", startH: 216, dur: 240, type: "OUTDOOR", p: 2, concept: "Phim trường phong cách Âu" },
  ];

  for (let i = 0; i < bookingsData.length; i++) {
    const data = bookingsData[i];
    if (!data.sId || !data.stId) continue;
    const startAt = new Date(Date.now() + data.startH * 3600000);
    const endAt = new Date(startAt.getTime() + data.dur * 60000);
    const code = crypto.randomBytes(3).toString("hex").toUpperCase();
    
    await prisma.booking.create({
      data: {
        bookingCode: code, customerId: data.cId, serviceId: data.sId, staffId: data.stId,
        startAt, endAt, bookingType: "STUDIO", shootingLocationType: data.type,
        numberOfPeople: data.p, conceptStyle: data.concept, needMakeupStyling: true,
        status: data.status, totalPrice: 1500000,
        events: { create: { action: "CREATED", details: "Booking created from seed" } }
      }
    });
  }

  // AI Conversations & Leads
  await prisma.aiMessage.deleteMany();
  await prisma.aiLead.deleteMany();
  await prisma.aiConversation.deleteMany();

  const aiData = [
    { msg: "Em muốn chụp ảnh cưới ngoại cảnh tháng sau, tư vấn giúp em với.", resp: "Chào bạn, LUNA rất vui được hỗ trợ! Gói chụp ảnh cưới ngoại cảnh hiện có giá từ 3.500.000đ. Bạn dự định chụp ở địa điểm nào ạ?", interest: "Chụp ảnh cưới", style: "Ngoại cảnh lãng mạn", status: "NEW" },
    { msg: "Mình có shop mỹ phẩm cần chụp khoảng 20 sản phẩm.", resp: "Dạ, với 20 sản phẩm mỹ phẩm, LUNA gợi ý gói chụp 1.000.000đ chụp nền sáng. Khách có thể gửi ảnh mẫu tham khảo không ạ?", interest: "Chụp ảnh sản phẩm", budget: "2000000", status: "CONTACTED" },
    { msg: "Nhóm em 6 người muốn chụp kỷ yếu áo dài cuối tuần.", resp: "Chào em, gói chụp kỷ yếu nhóm 6 người rất phù hợp để lưu kỷ niệm đẹp. Em đã có sẵn áo dài chưa hay cần studio chuẩn bị?", interest: "Chụp ảnh kỷ yếu", people: 6, status: "WON" },
    { msg: "Anh cần chụp ảnh profile LinkedIn, có lịch chiều mai không?", resp: "Dạ anh, chiều mai studio còn trống lịch lúc 14:00 và 16:00. Anh chọn khung giờ nào ạ?", interest: "Chụp ảnh profile doanh nghiệp", status: "NEW" },
    { msg: "Sinh nhật chụp bộ ảnh cá nhân giá sao shop?", resp: "Gói chụp cá nhân mừng sinh nhật giá 800.000đ ạ. Đã bao gồm hỗ trợ tư vấn trang phục và retouch 10 ảnh kỹ. Bạn thích phong cách nhẹ nhàng hay phá cách?", interest: "Chụp ảnh cá nhân", status: "LOST" },
    { msg: "Công ty mình cuối năm làm tiệc tất niên cần thợ chụp.", resp: "Dạ, LUNA nhận chụp sự kiện tất niên công ty, giao ảnh nhanh 24h. Sự kiện bên mình dự kiến tổ chức ở đâu và khoảng mấy tiếng ạ?", interest: "Chụp ảnh sự kiện", status: "CONTACTED" },
    { msg: "Tư vấn gói chụp gia đình 4 người tại nhà.", resp: "Chào gia đình, gói chụp tại nhà cho 4 thành viên giá 1.800.000đ. Nhiếp ảnh gia sẽ mang theo đèn flash và setup ánh sáng gọn gàng ạ.", interest: "Chụp ảnh gia đình", people: 4, status: "WON" },
    { msg: "Hai đứa mình sắp kỷ niệm 3 năm quen nhau, muốn chụp couple.", resp: "Thật lãng mạn! LUNA có các concept Hàn Quốc và cinematic rất hợp cho couple. Bạn muốn chụp trong studio hay ngoại cảnh?", interest: "Chụp ảnh couple", status: "NEW" }
  ];

  for (const item of aiData) {
    const convId = crypto.randomUUID();
    const conv = await prisma.aiConversation.create({
      data: { sessionId: convId, customerName: "Khách hàng " + Math.floor(Math.random() * 100), status: "ACTIVE" }
    });
    await prisma.aiMessage.createMany({
      data: [
        { conversationId: conv.id, role: "USER", content: item.msg },
        { conversationId: conv.id, role: "ASSISTANT", content: item.resp }
      ]
    });
    await prisma.aiLead.create({
      data: {
        conversationId: conv.id, serviceInterest: item.interest, conceptStyle: item.style || null,
        budget: item.budget || null, numberOfPeople: item.people || null, status: item.status,
      }
    });
  }

  const settings: Record<string, string> = {
    studio_name: "LUNA Photo Studio",
    phone: "0393231806",
    address: "Quảng Ngãi, Việt Nam",
    zalo_phone: "0393231806",
    zalo_url: "https://zalo.me/0393231806",
    messenger_url: "https://m.me/lunaphotostudio",
    facebook_url: "https://facebook.com/lunaphotostudio",
    tiktok_url: "https://tiktok.com/@lunaphotostudio",
    website_url: "https://lunaphoto.vn",
    email: "contact@lunaphoto.vn",
    google_map_embed_url: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3835.8561!2d108.7927!3d15.1201!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTXCsDA3JzEyLjQiTiAxMDjCsDQ3JzMzLjciRQ!5e0!3m2!1svi!2s!4v1",
    google_map_direction_url: "https://www.google.com/maps/dir/?api=1&destination=15.1201,108.7927",
    opening_hours: JSON.stringify({ weekdays: "08:00 - 21:00", saturday: "08:00 - 21:00", sunday: "09:00 - 18:00" }),
    area_served: "Quảng Ngãi, Sơn Tịnh, Tư Nghĩa, Bình Sơn, Đà Nẵng nếu có lịch hẹn",
    booking_policy: "Studio sẽ liên hệ xác nhận lịch sau khi khách gửi yêu cầu đặt lịch.",
    deposit_policy: "Một số gói chụp có thể cần đặt cọc để giữ lịch, nhân viên sẽ thông báo khi xác nhận.",
    cancellation_policy: "Khách hàng vui lòng báo trước ít nhất 24 giờ nếu cần đổi hoặc hủy lịch.",
    default_seo_title: "Đặt lịch chụp ảnh chuyên nghiệp tại Quảng Ngãi | LUNA Photo Studio",
    default_seo_description: "Dịch vụ chụp ảnh cưới, kỷ yếu, cá nhân, couple, gia đình, sản phẩm và sự kiện. Tư vấn concept miễn phí, đặt lịch nhanh.",
    logo_url: "/images/logo_photo_transparent_v2.png",
    og_image: images.hero,
  };

  for (const [key, value] of Object.entries(settings)) {
    await prisma.setting.upsert({ where: { key }, update: { value }, create: { key, value } });
  }

  // Analytics Events
  await prisma.analyticsEvent.deleteMany();
  const events = [
    { type: "view_home", data: { path: "/" } },
    { type: "view_service", data: { path: "/dich-vu/chup-anh-cuoi" } },
    { type: "click_zalo", data: { source: "footer" } },
    { type: "open_ai_chat", data: { source: "widget" } },
    { type: "submit_booking", data: { service: "WEDDING" } },
    { type: "view_portfolio", data: { path: "/portfolio" } },
    { type: "view_home", data: { path: "/" } },
  ];
  for (const evt of events) {
    await prisma.analyticsEvent.create({
      data: { eventType: evt.type, eventData: JSON.stringify(evt.data), createdAt: new Date(Date.now() - Math.random() * 86400000) }
    });
  }

  console.log("Seed dữ liệu LUNA Photo Studio thành công.");
}

main()
  .catch((error) => {
    console.error("Lỗi khi chạy seed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
