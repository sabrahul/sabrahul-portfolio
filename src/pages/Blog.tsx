import { Layout } from "@/components/Layout";
import { BlogCard } from "@/components/BlogCard";
import { blogPosts } from "@/data/blog";

export default function Blog() {
  return (
    <Layout>
      <div className="py-16 md:py-24">
        <div className="container">
          {/* Header */}
          <div className="max-w-2xl mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Blog</h1>
            <p className="text-lg text-muted-foreground">
              Thoughts on backend engineering, AI systems, and building scalable applications.
            </p>
          </div>

          {/* Posts */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
