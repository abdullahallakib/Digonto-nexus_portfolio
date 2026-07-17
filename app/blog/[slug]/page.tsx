import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Clock } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { AuthorBio } from "@/components/features/blog/author-bio";
import { TableOfContents } from "@/components/features/blog/table-of-contents";
import { ShareButtons } from "@/components/features/blog/share-buttons";
import { BlogCard } from "@/components/features/blog/blog-card";
import { CtaSection } from "@/components/sections/cta-section";
import { JsonLd } from "@/components/shared/json-ld";
import { getAllBlogPosts, getBlogPostBySlug, getRelatedBlogPosts } from "@/lib/fetchers/blog";
import { buildMetadata, articleJsonLd } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { SITE_URL } from "@/lib/constants";

export async function generateStaticParams() {
  const posts = await getAllBlogPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.excerpt ?? "",
    path: `/blog/${post.slug}`,
    image: post.coverImage,
    seo: post.seo,
    type: "article",
    publishedTime: post.publishedAt,
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  const related = await getRelatedBlogPosts(post, 3);
  // inject anchor ids matching TableOfContents' section-N pattern
  let sectionIndex = -1;
  const contentWithIds = post.content.replace(/<h2>/g, () => {
    sectionIndex += 1;
    return `<h2 id="section-${sectionIndex}">`;
  });

  return (
    <div className="container-nexus py-16">
      <JsonLd
        data={articleJsonLd({
          title: post.title,
          description: post.excerpt ?? "",
          path: `/blog/${post.slug}`,
          image: post.coverImage,
          authorName: post.author?.name ?? "Digonto Nexus",
          publishedAt: post.publishedAt,
          updatedAt: post.updatedAt,
        })}
      />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
          { name: post.title, href: `/blog/${post.slug}` },
        ]}
      />

      <div className="mx-auto mt-8 max-w-3xl">
        <div className="flex flex-wrap items-center gap-2">
          {post.categories.map((c) => (
            <Badge key={c.id}>{c.name}</Badge>
          ))}
        </div>
        <h1 className="mt-4 text-h1 font-semibold leading-tight tracking-tight">{post.title}</h1>
        <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
          <span>{post.author?.name}</span>
          <span>·</span>
          <span>{formatDate(post.publishedAt)}</span>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> {post.readingTimeMinutes} min read
          </span>
        </div>
      </div>

      <div className="relative mx-auto mt-10 aspect-[16/9] w-full max-w-4xl overflow-hidden rounded-2xl border border-border bg-muted">
        <Image src={post.coverImage} alt={post.title} fill priority className="object-cover" sizes="(min-width: 1024px) 900px, 100vw" />
      </div>

      <div className="mx-auto mt-14 grid max-w-5xl gap-10 lg:grid-cols-[1fr_240px]">
        <article
          className="prose-nexus max-w-none leading-relaxed [&_h2]:mt-10 [&_h2]:text-h3 [&_h2]:font-semibold [&_p]:mt-4 [&_p]:text-foreground/90 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6 [&_li]:mt-1.5"
          dangerouslySetInnerHTML={{ __html: contentWithIds }}
        />
        <aside className="flex h-fit flex-col gap-6 lg:sticky lg:top-24">
          <TableOfContents contentHtml={post.content} />
          <ShareButtons url={`${SITE_URL}/blog/${post.slug}`} title={post.title} />
        </aside>
      </div>

      {post.author && (
        <div className="mx-auto mt-16 max-w-3xl">
          <AuthorBio author={post.author} />
        </div>
      )}

      {related.length > 0 && (
        <div className="mt-24">
          <h2 className="text-h2 font-semibold tracking-tight">Related Articles</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <BlogCard key={p.id} post={p} />
            ))}
          </div>
        </div>
      )}

      <div className="mt-24">
        <CtaSection />
      </div>
    </div>
  );
}
