import BlogIndex, { type BlogPostView } from "@/components/public/BlogIndex";
import CompactPageHeader from "@/components/public/CompactPageHeader";
import { getPublishedBlogPosts } from "@/lib/public-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog kinh nghiệm chụp ảnh | LUNA Photo Studio",
  description:
    "Chia sẻ kinh nghiệm chụp ảnh cưới, kỷ yếu, cá nhân, sản phẩm, studio, ngoại cảnh và cách chọn concept từ LUNA Photo Studio.",
};

export default async function BlogPage() {
  const posts = await getPublishedBlogPosts();

  const viewPosts: BlogPostView[] = posts.map((post) => ({
    id: post.id,
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    category: post.category,
    thumbnail: post.thumbnail,
    publishedAt: post.publishedAt?.toISOString() || null,
  }));

  return (
    <>
      <CompactPageHeader
        eyebrow="Blog"
        title="Blog kinh nghiệm chụp ảnh"
        description="Gợi ý chọn concept, chuẩn bị trang phục, chọn studio hay ngoại cảnh và những lưu ý giúp bạn lên ảnh tự nhiên hơn trong ảnh cưới, kỷ yếu, cá nhân hoặc sự kiện."
        actions={[{ label: "Đặt lịch", href: "/dat-lich", primary: true }]}
      />

      <section className="bg-[#080808] py-8 md:py-10">
        <div className="container-custom">
          <BlogIndex posts={viewPosts} />
        </div>
      </section>
    </>
  );
}
