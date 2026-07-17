import "server-only";
import { portfolioProjects } from "@/lib/data/portfolio";
import type { PortfolioProject } from "@/types/content";

export async function getAllPortfolioProjects(): Promise<PortfolioProject[]> {
  return [...portfolioProjects]
    .filter((p) => p.status === "published")
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export async function getFeaturedPortfolioProjects(limit = 3): Promise<PortfolioProject[]> {
  const all = await getAllPortfolioProjects();
  return all.filter((p) => p.featured).slice(0, limit);
}

export async function getPortfolioProjectBySlug(slug: string): Promise<PortfolioProject | null> {
  return portfolioProjects.find((p) => p.slug === slug && p.status === "published") ?? null;
}

export async function getRelatedPortfolioProjects(currentSlug: string, limit = 3): Promise<PortfolioProject[]> {
  const all = await getAllPortfolioProjects();
  return all.filter((p) => p.slug !== currentSlug).slice(0, limit);
}
