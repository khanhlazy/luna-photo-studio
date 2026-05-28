# LUNA Photo Studio

## 1. Tổng quan Dự án (Project Overview)

LUNA Photo Studio là một nền tảng website Đặt lịch Chụp ảnh (Photography Studio Booking Website) được phát triển hoàn chỉnh từ Frontend đến Backend, thiết kế đặc biệt cho thị trường nhiếp ảnh tại Việt Nam. Dự án mang phong cách giao diện điện ảnh tối màu (Cinematic Dark Aesthetic), hướng tới phân khúc khách hàng cao cấp, nhằm cung cấp trải nghiệm mượt mà khi tìm hiểu dịch vụ, xem ảnh mẫu, đọc blog và đặt lịch hẹn một cách nhanh chóng.

Nền tảng này được chia làm hai phần chính: **Website Dành Cho Khách Hàng (Public Website)** và **Trang Quản Trị (Admin Dashboard)** dành cho quản lý studio. Hệ thống giải quyết các bài toán thực tế của các studio nhiếp ảnh như: quản lý lịch chụp không bị trùng lặp, quản lý nhân sự, lưu trữ hồ sơ khách hàng, và đặc biệt là hệ thống Trợ lý AI tự động tư vấn kịch bản (concept) chụp ảnh.

### Bối cảnh nghiệp vụ tại Việt Nam
Hệ thống được thiết kế xoay quanh các danh mục "Gói chụp" cực kỳ sát với thực tế thị trường:
- Chụp ảnh cưới (Pre-wedding / Phóng sự cưới)
- Chụp ảnh kỷ yếu
- Chụp ảnh cá nhân (Portrait / Nàng thơ)
- Chụp ảnh couple
- Chụp ảnh gia đình
- Chụp ảnh sản phẩm (Ecommerce / Concept)
- Chụp ảnh sự kiện
- Chụp ảnh profile doanh nghiệp

---

## 2. Tính năng Cốt lõi (Main Features)

### Giao diện Khách hàng (Public Website)
- **Trang chủ (`/`):** Trang đích (Landing page) có độ chuyển đổi cao, tích hợp giao diện Cinematic bóng bẩy, danh sách dịch vụ nổi bật, đánh giá thực tế và khu vực CTA mời gọi tư vấn AI.
- **Danh sách Dịch vụ (`/dich-vu`):** Hiển thị dạng lưới các gói chụp với mức giá khởi điểm và thời lượng rõ ràng.
- **Chi tiết Dịch vụ (`/dich-vu/[slug]`):** Cung cấp thông tin chuyên sâu về một gói chụp, bao gồm các quyền lợi, thời gian trả file ảnh và các bộ ảnh mẫu (Portfolio) liên quan.
- **Trang Đặt lịch (`/dat-lich`):** Form đặt lịch thông minh gồm nhiều bước.
- **Bảng giá (`/bang-gia`):** Liệt kê bảng giá niêm yết theo từng hạng mục.
- **Portfolio (`/portfolio`):** Thư viện ảnh dạng CSS Grid Masonry hiện đại, chia bố cục theo cột lồng nhau tuyệt đẹp.
- **Blog (`/blog` & `/blog/[slug]`):** Nền tảng Content Marketing giúp studio chia sẻ các bài viết về kinh nghiệm tạo dáng, chọn trang phục, mẹo chụp ảnh.
- **Giới thiệu (`/gioi-thieu`):** Lịch sử hình thành, đội ngũ nhiếp ảnh gia và sứ mệnh của studio.
- **Liên hệ (`/lien-he`):** Tích hợp Google Map nhúng trực tiếp, thời gian làm việc, biểu mẫu gửi tin nhắn.
- **Trợ lý Tư vấn AI (Floating Widget):** Một bong bóng chat nổi ở góc màn hình, giúp khách hàng chat trực tiếp với AI để tìm ra concept ưng ý.

### Hệ thống Đặt lịch (Booking System)
Luồng đặt lịch (`/dat-lich`) cực kỳ chặt chẽ, tối ưu cho nghiệp vụ nhiếp ảnh:
1. **Chọn gói chụp:** Khách hàng chọn dịch vụ (Ví dụ: Chụp ảnh cá nhân).
2. **Chọn Nhiếp ảnh gia:** Có thể chỉ định đích danh thợ chụp hoặc chọn "Studio sắp xếp".
3. **Chọn ngày giờ:** Chọn ngày trên lịch và các khung giờ còn trống (Hệ thống API tự động lọc các khung giờ đã bị khách khác đặt).
4. **Hình thức chụp:** Lựa chọn giữa Chụp tại Studio, Chụp Ngoại cảnh, hoặc Chụp tại địa điểm của khách.
5. **Thông tin khách hàng:**
   - Họ và tên, Số điện thoại (Bắt buộc).
   - Số người tham gia chụp.
   - Concept mong muốn (VD: Nàng thơ, Điện ảnh, Tối giản).
   - Tùy chọn: "Có cần makeup/styling đi kèm không?"
   - Ghi chú thêm.
6. **Xác nhận:** Thông báo thành công: *"Đặt lịch chụp ảnh thành công! Studio sẽ liên hệ xác nhận lịch và tư vấn concept..."*

### Bảng Điều khiển (Admin Dashboard)
Hệ thống quản trị bảo mật tại route `/admin`:
- **Tổng quan (Dashboard):** Thống kê số lịch chụp, doanh thu dự kiến, lịch cần xác nhận và lượng "Lead" do AI thu thập được.
- **Lịch chụp (Bookings):** Quản lý toàn bộ lịch hẹn, thay đổi trạng thái (Chờ xác nhận, Đã xác nhận, Hoàn thành, Đã hủy).
- **Gói chụp (Services):** Thêm, sửa, xóa các gói dịch vụ nhiếp ảnh.
- **Nhiếp ảnh gia (Staff):** Quản lý hồ sơ nhân sự, thợ chụp chính.
- **Khách hàng (Customers):** Danh bạ khách hàng.
- **Portfolio:** Quản lý kho ảnh trưng bày.
- **Bài viết (Blog):** Trình soạn thảo văn bản hỗ trợ Markdown.
- **Đánh giá (Reviews):** Xét duyệt phản hồi từ khách hàng.
- **AI Leads:** Khu vực vô cùng đặc biệt giúp quản lý danh sách khách hàng tiềm năng đã để lại SĐT thông qua trò chuyện với AI Chatbot.
- **Cài đặt (Settings):** Chỉnh sửa đồng loạt địa chỉ, hotline, Zalo, link Facebook toàn trang từ database.
- **Blocked Slots:** Chặn lịch (nghỉ phép, ngày lễ, studio bảo trì).

### Trợ lý Trí tuệ Nhân tạo (AI Consultation Assistant)
Được xây dựng chuyên biệt cho lĩnh vực nhiếp ảnh:
- **Giao tiếp Tiếng Việt tự nhiên:** Khởi đầu bằng lời chào *"Xin chào anh/chị, em là trợ lý tư vấn của LUNA Photo Studio..."*
- **Kiến trúc đa tầng (Waterfall AI Routing):** Kết hợp 3 API LLMs lớn: **Groq (Llama 3.1)** làm ưu tiên số 1 vì tốc độ siêu nhanh -> **Gemini (2.0 Flash)** làm dự phòng -> **OpenRouter** dự phòng cuối.
- **Tự động bắt Intent:** Phân loại ý định khách hàng (Hỏi giá, Hỏi lịch trống, Chụp ngoại cảnh...).
- **Lead Capture:** Nếu khách hàng vô tình để lộ Số điện thoại hoặc ngỏ ý muốn chụp gói cụ thể, AI sẽ tự động bóc tách thông tin và đẩy vào hệ thống Admin (`aiLead`) để báo cho nhân viên gọi điện chốt sale.
- **Chuyển giao (Handoff):** Biết cách từ chối khéo và mời khách gọi Hotline/Zalo khi câu hỏi quá phức tạp.

### Tối ưu SEO (Search Engine Optimization)
- **Dynamic Metadata:** Sinh thẻ `<title>` và `<meta name="description">` tự động cho từng bài viết blog và gói dịch vụ.
- **JSON-LD Structured Data:** Khai báo cấu trúc `LocalBusiness`, `ProfessionalService`, và `Article` giúp Google hiểu đây là một Studio thực thụ tại Việt Nam.
- **Sitemap & Robots.txt:** Sinh động (Dynamic generation) để đảm bảo index đầy đủ.

---

## 3. Tech Stack (Công nghệ Cốt lõi)

| Tầng (Layer) | Công nghệ sử dụng |
|---|---|
| **Framework** | Next.js 16 (App Router, Server Components) |
| **Ngôn ngữ** | TypeScript |
| **Giao diện (Styling)** | Tailwind CSS |
| **UI Components** | Radix UI, lucide-react |
| **Hiệu ứng (Animation)** | Framer Motion |
| **Cơ sở dữ liệu (DB)** | SQLite (Sử dụng thư viện Better-sqlite3) |
| **ORM** | Prisma |
| **Trí tuệ nhân tạo (AI)** | @google/genai, Groq API, OpenRouter |
| **Xử lý Form** | React Hook Form, Zod |
| **Tối ưu hình ảnh** | Next/Image |

---

## 4. Cấu trúc Thư mục (Project Architecture)

Mã nguồn áp dụng mô hình chuẩn của Next.js App Router:

```txt
photography-studio-booking-vn/
├── prisma/
│   ├── schema.prisma        # Định nghĩa các Model Database
│   ├── seed.ts              # File tạo dữ liệu giả (Gói chụp, Thợ chụp, Blog...)
│   └── dev.db               # File database SQLite nội bộ
├── public/
│   └── images/              # Nơi chứa Logo và ảnh tĩnh
├── src/
│   ├── app/                 # Next.js App Router (Logic điều hướng chính)
│   │   ├── (public)/        # Các route khách hàng (Trang chủ, Đặt lịch, Blog)
│   │   ├── admin/           # Các route được bảo vệ dành cho Quản trị viên
│   │   ├── api/             # RESTful API (AI Chat, Lấy lịch trống, Lưu form)
│   │   ├── globals.css      # CSS toàn cục & biến màu Tailwind
│   │   └── layout.tsx       # Root layout
│   ├── components/          # Thư mục chứa các React Components dùng chung
│   │   ├── admin/           # Giao diện Admin (Bảng, Form, Thanh điều hướng)
│   │   ├── contact-widget/  # Nút bấm Floating liên hệ & Giao diện AI Chat
│   │   ├── public/          # Giao diện cho khách (Header, Footer, Hero)
│   │   └── ui/              # Component cơ sở (Nút bấm, Input, Modal - shadcn)
│   ├── lib/                 # Các hàm tiện ích, cấu hình Prisma, cấu hình AI
│   ├── types/               # Định nghĩa kiểu dữ liệu TypeScript
│   └── data/                # Dữ liệu tĩnh dự phòng (nếu DB lỗi)
├── .env.example             # File biến môi trường mẫu
├── next.config.mjs          # Cấu hình Next.js
├── package.json             # Danh sách thư viện & các lệnh script
└── tailwind.config.ts       # Cấu hình mã màu, font chữ của Tailwind CSS
```

---

## 5. Cấu trúc Database (Prisma Schema)

Hệ thống sử dụng các bảng (Model) chính sau:
- `User` & `Account`: Hỗ trợ đăng nhập Admin.
- `Service`: Quản lý các Gói chụp (Tên, Giá khởi điểm, Thời lượng, Lợi ích).
- `Staff`: Quản lý danh sách Nhiếp ảnh gia.
- `Booking`: Lưu trữ lịch hẹn, liên kết với Customer, Service và Staff. Có cơ chế chống đặt trùng lịch.
- `Customer`: Danh bạ khách hàng.
- `Portfolio`: Thư viện ảnh mẫu phân loại theo thẻ (tag).
- `BlogPost`: Bài viết dạng văn bản dài.
- `Review`: Đánh giá của khách.
- `Setting`: Cấu hình Hotline, Địa chỉ, Google Map iframe.
- `AiConversation` & `AiMessage`: Lưu lịch sử trò chuyện với AI.
- `AiLead`: Lưu SĐT và nhu cầu do AI thu thập được từ khách.
- `BlockedSlot`: Các khung giờ studio nghỉ.

---

## 6. Hướng dẫn Cài đặt & Chạy Local

### Yêu cầu hệ thống
- Node.js (phiên bản v18 trở lên)
- npm hoặc yarn

### Các bước cài đặt

1. **Clone mã nguồn và tải thư viện:**
   ```bash
   npm install
   ```

2. **Cấu hình biến môi trường:**
   Tạo một file `.env` tại thư mục gốc, sao chép nội dung từ `.env.example`:
   ```env
   # Database
   DATABASE_URL="file:./dev.db"
   NEXTAUTH_SECRET="your-secret-key"
   NEXTAUTH_URL="http://localhost:3000"
   
   # AI API Keys
   GEMINI_API_KEY="your-gemini-key"
   GROQ_API_KEY="your-groq-key"
   OPENROUTER_API_KEY="your-openrouter-key"
   ```

3. **Khởi tạo Database & Chèn dữ liệu mẫu (Seed):**
   Chạy 2 lệnh dưới đây để đồng bộ cấu trúc bảng và tạo các Gói chụp, Bài viết, Đánh giá mẫu:
   ```bash
   npx prisma db push
   npm run db:seed
   ```

4. **Khởi động Server Môi trường Phát triển (Dev):**
   ```bash
   npm run dev
   ```
   Website dành cho khách: `http://localhost:3000`  
   Website dành cho Admin: `http://localhost:3000/admin`

---

## 7. Các API Routes Chính

### API Khách hàng (Public)
- `GET /api/services`: Lấy danh sách gói chụp.
- `GET /api/staff`: Lấy danh sách thợ chụp.
- `GET /api/availability`: Kiểm tra lịch trống của thợ chụp trong một ngày cụ thể (Dùng thuật toán tính toán thời lượng để chặn trùng giờ).
- `POST /api/bookings`: Gửi yêu cầu đặt lịch mới.
- `POST /api/ai-chat`: Nhận tin nhắn từ khách và gửi luồng (stream) hoặc JSON phản hồi từ AI LLM.

### API Quản trị (Protected)
- `GET /api/admin/dashboard`: Trả về dữ liệu thống kê tổng quát.
- `GET, POST, PATCH, DELETE /api/admin/*`: Hệ thống API chuẩn RESTful cho việc Thêm/Sửa/Xóa Dịch vụ, Lịch chụp, Portfolio, Bài viết, Cài đặt chung.

---

## 8. Kế hoạch Triển khai (Deployment)

Dự án được tối ưu 100% để triển khai (Deploy) dễ dàng trên nền tảng **Vercel** hoặc bất kỳ máy chủ Node.js nào.
1. Liên kết Github repository với Vercel.
2. Thêm các Biến môi trường (`DATABASE_URL`, API Keys) vào phần Settings của Vercel.
3. Thay đổi Build Command (nếu cần): `npx prisma generate && npx prisma db push && next build`.
4. **Lưu ý:** Database SQLite (mặc định) chỉ dùng để test Local. Khi đưa lên Production (Vercel), cần đổi `provider` trong file `schema.prisma` sang `postgresql` và kết nối với các dịch vụ Database Cloud (như Supabase, Neon, hay Vercel Postgres).

---

*LUNA Photo Studio - Nền tảng được thiết kế tỉ mỉ để nâng tầm thương hiệu nghệ thuật nhiếp ảnh Việt Nam.*
