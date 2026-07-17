import "server-only";
import { caseStudies } from "@/lib/data/case-studies";
import type { CaseStudy } from "@/types/content";

export async function getAllCaseStudies(): Promise<CaseStudy[]> {
  return [...caseStudies]
    .filter((c) => c.status === "published")
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export async function getFeaturedCaseStudies(limit = 3): Promise<CaseStudy[]> {
  const all = await getAllCaseStudies();
  return all.filter((c) => c.featured).slice(0, limit);
}

export async function getCaseStudyBySlug(slug: string): Promise<CaseStudy | null> {
  return caseStudies.find((c) => c.slug === slug && c.status === "published") ?? null;
}
