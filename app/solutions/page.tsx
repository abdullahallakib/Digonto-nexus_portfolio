import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { CtaSection } from "@/components/sections/cta-section";
import { getServicesByCategory } from "@/lib/fetchers/services";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Solutions",
  description: "Explore Digonto Nexus's solution areas — AI Development, Custom Software, and Cloud & DevOps — built for modern businesses.",
  path: "/solutions",
});

const solutionCopy: Record<string, { headline: string; description: string }> = {
  "AI Development": {
    headline: "AI systems that hold up in production",
    description: "From AI agents to RAG pipelines, we design and ship AI systems around your data and your real business outcomes — not a generic template.",
  },
  "Custom Software": {
    headline: "Software built around how you actually work",
    description: "Custom applications, SaaS products, dashboards, and enterprise systems, architected to be maintained and extended for years.",
  },
  "Cloud & DevOps": {
    headline: "Infrastructure that scales predictably",
    description: "Cloud deployment and ongoing maintenance so what we build keeps running well long after launch day.",
  },
};

export default async function SolutionsPage() {
  const grouped = await getServicesByCategory();

  return (
    <div className="container-nexus py-16">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Solutions", href: "/solutions" }]} />
      <div className="mt-6 max-w-2xl">
        <h1 className="text-h1 font-semibold tracking-tight">Solutions</h1>
        <p className="mt-4 text-muted-foreground">
          Three solution areas, twelve services — every engagement starts with the outcome you need, then works backward to the right combination.
        </p>
      </div>

      <div className="mt-16 flex flex-col gap-20">
        {Object.entries(grouped).map(([category, services]) => {
          const copy = solutionCopy[category];
          return (
            <section key={category}>
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">{category}</p>
                <h2 className="mt-2 text-h2 font-semibold tracking-tight">{copy?.headline}</h2>
                <p className="mt-3 text-muted-foreground">{copy?.description}</p>
              </div>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {services.map((service) => (
                  <Link
                    key={service.id}
                    href={`/services/${service.slug}`}
                    className="group flex items-center justify-between rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/40 hover:shadow-md"
                  >
                    <span className="font-medium">{service.title}</span>
                    <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <div className="mt-24">
        <CtaSection />
      </div>
    </div>
  );
}
