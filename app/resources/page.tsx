import type { Metadata } from "next";
import Link from "next/link";
import { FileText, ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { CtaSection } from "@/components/sections/cta-section";
import { getFeaturedBlogPosts } from "@/lib/fetchers/blog";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Resources",
  description: "Guides, case studies, and reference material for teams evaluating or building AI-powered software.",
  path: "/resources",
});

export default async function ResourcesPage() {
  const posts = await getFeaturedBlogPosts(6);

  return (
    <div className="container-nexus py-16">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Resources", href: "/resources" }]} />
      <div className="mt-6 max-w-2xl">
        <h1 className="text-h1 font-semibold tracking-tight">Resources</h1>
        <p className="mt-4 text-muted-foreground">
          Guides and reference material pulled from our most-read blog posts — a starting point if you&apos;re early in evaluating an AI or software project.
        </p>
      </div>

      <section className="mt-16">
        <h2 className="text-h3 font-semibold">Featured Guides</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group flex items-start gap-3 rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/40 hover:shadow-md"
            >
              <FileText className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <div>
                <p className="font-medium leading-snug">{post.title}</p>
                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{post.excerpt}</p>
              </div>
              <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
            </Link>
          ))}
        </div>
      </section>

      <div className="mt-24">
        <CtaSection />
      </div>
    </div>
  );
}
