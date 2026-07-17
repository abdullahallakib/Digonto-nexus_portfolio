import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { BlogCard } from "@/components/features/blog/blog-card";
import { CtaSection } from "@/components/sections/cta-section";
import { getAllBlogPosts } from "@/lib/fetchers/blog";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Blog",
  description: "Practical notes on AI engineering, custom software architecture, and running production AI systems — from the Digonto Nexus team.",
  path: "/blog",
});

export default async function BlogIndexPage() {
  const posts = await getAllBlogPosts();

  return (
    <div className="container-nexus py-16">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Blog", href: "/blog" }]} />
      <div className="mt-6 max-w-2xl">
        <h1 className="text-h1 font-semibold tracking-tight">Blog</h1>
        <p className="mt-4 text-muted-foreground">
          Practical, opinionated engineering notes from the team building these systems — not marketing copy.
        </p>
      </div>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>
      <div className="mt-24">
        <CtaSection />
      </div>
    </div>
  );
}
