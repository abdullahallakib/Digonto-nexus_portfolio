import type { Metadata } from "next";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/constants";
import type { SeoFields } from "@/types/content";

interface BuildMetadataInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  seo?: SeoFields;
  type?: "website" | "article";
  publishedTime?: string;
  noindex?: boolean;
}

/** Build a Next.js Metadata object with a consistent fallback chain. */
export function buildMetadata(input: BuildMetadataInput): Metadata {
  const title = input.seo?.metaTitle || input.title;
  const description = input.seo?.metaDescription || input.description;
  const url = `${SITE_URL}${input.path}`;
  const image = input.seo?.ogImage || input.image || `${SITE_URL}/opengraph-image.png`;
  const noindex = input.seo?.noindex ?? input.noindex ?? false;

  return {
    title,
    description,
    alternates: { canonical: input.seo?.canonicalUrl || url },
    robots: noindex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
      type: input.type ?? "website",
      ...(input.publishedTime ? { publishedTime: input.publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    description: SITE_TAGLINE,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.svg`,
    sameAs: [
      "https://www.linkedin.com/company/digonto-nexus",
      "https://github.com/digonto-nexus",
      "https://x.com/digontonexus",
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/blog?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.url}`,
    })),
  };
}

export function articleJsonLd(input: {
  title: string;
  description: string;
  path: string;
  image: string;
  authorName: string;
  publishedAt: string;
  updatedAt?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    image: input.image,
    author: { "@type": "Person", name: input.authorName },
    publisher: { "@type": "Organization", name: SITE_NAME, logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.svg` } },
    datePublished: input.publishedAt,
    dateModified: input.updatedAt || input.publishedAt,
    mainEntityOfPage: `${SITE_URL}${input.path}`,
  };
}

export function creativeWorkJsonLd(input: {
  name: string;
  description: string;
  path: string;
  image: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: input.name,
    description: input.description,
    image: input.image,
    url: `${SITE_URL}${input.path}`,
    creator: { "@type": "Organization", name: SITE_NAME },
  };
}

export function jobPostingJsonLd(input: {
  title: string;
  description: string;
  datePosted: string;
  validThrough?: string;
  employmentType: string;
  location: string;
  workMode: string;
  salaryMin?: number;
  salaryMax?: number;
  currency?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: input.title,
    description: input.description,
    datePosted: input.datePosted,
    ...(input.validThrough ? { validThrough: input.validThrough } : {}),
    employmentType: input.employmentType.toUpperCase(),
    hiringOrganization: { "@type": "Organization", name: SITE_NAME, sameAs: SITE_URL },
    jobLocation:
      input.workMode === "remote"
        ? undefined
        : { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: input.location } },
    applicantLocationRequirements:
      input.workMode === "remote" ? { "@type": "Country", name: "Anywhere" } : undefined,
    jobLocationType: input.workMode === "remote" ? "TELECOMMUTE" : undefined,
    ...(input.salaryMin && input.salaryMax
      ? {
          baseSalary: {
            "@type": "MonetaryAmount",
            currency: input.currency ?? "USD",
            value: { "@type": "QuantitativeValue", minValue: input.salaryMin, maxValue: input.salaryMax, unitText: "YEAR" },
          },
        }
      : {}),
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
