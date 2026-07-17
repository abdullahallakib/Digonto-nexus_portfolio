import "server-only";
import { blogPosts } from "@/lib/data/blog";
import type { BlogPost } from "@/types/content";
import { PAGE_SIZE } from "@/lib/constants";

export async function getAllBlogPosts(): Promise<BlogPost[]> {
  return [...blogPosts]
    .filter((p) => p.status === "published")
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export async function getPaginatedBlogPosts(page = 1, pageSize = PAGE_SIZE) {
  const all = await getAllBlogPosts();
  const start = (page - 1) * pageSize;
  const items = all.slice(start, start + pageSize);
  return {
    items,
    page,
    pageSize,
    totalItems: all.length,
    totalPages: Math.max(1, Math.ceil(all.length / pageSize)),
  };
}

export async function getFeaturedBlogPosts(limit = 3): Promise<BlogPost[]> {
  const all = await getAllBlogPosts();
  return all.filter((p) => p.featured).slice(0, limit);
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  return blogPosts.find((p) => p.slug === slug && p.status === "published") ?? null;
}

export async function getRelatedBlogPosts(current: BlogPost, limit = 3): Promise<BlogPost[]> {
  const all = await getAllBlogPosts();
  const currentCatSlugs = current.categories.map((c) => c.slug);
  return all
    .filter((p) => p.slug !== current.slug)
    .sort((a, b) => {
      const aMatch = a.categories.some((c) => currentCatSlugs.includes(c.slug)) ? 1 : 0;
      const bMatch = b.categories.some((c) => currentCatSlugs.includes(c.slug)) ? 1 : 0;
      return bMatch - aMatch;
    })
    .slice(0, limit);
}
