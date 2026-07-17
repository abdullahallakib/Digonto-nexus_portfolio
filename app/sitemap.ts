import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { getAllBlogPosts } from "@/lib/fetchers/blog";
import { getAllPortfolioProjects } from "@/lib/fetchers/portfolio";
import { getAllCaseStudies } from "@/lib/fetchers/case-studies";
import { getOpenJobs } from "@/lib/fetchers/careers";
import { getAllServices } from "@/lib/fetchers/services";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, projects, caseStudies, jobs, services] = await Promise.all([
    getAllBlogPosts(),
    getAllPortfolioProjects(),
    getAllCaseStudies(),
    getOpenJobs(),
    getAllServices(),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/solutions",
    "/services",
    "/industries",
    "/portfolio",
    "/case-studies",
    "/blog",
    "/resources",
    "/about",
    "/careers",
    "/contact",
    "/privacy-policy",
    "/terms",
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));

  const serviceRoutes: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${SITE_URL}/services/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const blogRoutes: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${SITE_URL}/blog/${p.slug}`,
    lastModified: new Date(p.updatedAt ?? p.publishedAt),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const portfolioRoutes: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${SITE_URL}/portfolio/${p.slug}`,
    lastModified: new Date(p.updatedAt ?? p.publishedAt),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const caseStudyRoutes: MetadataRoute.Sitemap = caseStudies.map((c) => ({
    url: `${SITE_URL}/case-studies/${c.slug}`,
    lastModified: new Date(c.updatedAt ?? c.publishedAt),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const jobRoutes: MetadataRoute.Sitemap = jobs.map((j) => ({
    url: `${SITE_URL}/careers/${j.slug}`,
    lastModified: new Date(j.postedAt),
    changeFrequency: "weekly",
    priority: 0.5,
  }));

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes, ...portfolioRoutes, ...caseStudyRoutes, ...jobRoutes];
}
