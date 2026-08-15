export interface SeoFields {
  metaTitle?: string;
  metaDescription?: string;
  ogImage?: string;
  canonicalUrl?: string;
  noindex?: boolean;
}

export interface PersonSummary {
  id: string;
  name: string;
  slug: string;
  title?: string;
  avatar?: string;
  bio?: string;
  socialLinks?: {
    linkedin?: string;
    github?: string;
    twitter?: string;
    website?: string;
  };
}

export interface TaxonomyRef {
  id: string;
  name: string;
  slug: string;
}

export interface BaseContent {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  coverImage: string;
  author?: PersonSummary;
  categories: TaxonomyRef[];
  tags: TaxonomyRef[];
  status: "draft" | "published" | "archived";
  featured: boolean;
  publishedAt: string;
  updatedAt?: string;
  seo?: SeoFields;
}

export interface BlogPost extends BaseContent {
  kind: "blog";
  content: string;
  readingTimeMinutes: number;
}

export interface CaseStudyMetric {
  label: string;
  value: string;
  improvement?: string;
}

export interface CaseStudy extends BaseContent {
  kind: "case_study";
  client: string;
  industry: string;
  challenge: string;
  solution: string;
  results: CaseStudyMetric[];
  techStack: string[];
  gallery?: string[];
  timeline?: string;
  testimonial?: {
    quote: string;
    authorName: string;
    authorTitle: string;
  };
  relatedPortfolioSlug?: string;
}

export interface PortfolioMetric {
  label: string;
  value: string;
}

export interface PortfolioProject extends BaseContent {
  kind: "portfolio";
  description: string;
  businessProblem: string;
  solution: string;
  features: string[];
  architecture: string[];
  techStack: string[];
  businessValue: PortfolioMetric[];
  gallery: string[];
  client?: string;
  industry?: string;
  liveUrl?: string;
  githubUrl?: string;
  relatedCaseStudySlug?: string;
}

export type AnyContent = BlogPost | CaseStudy | PortfolioProject;
