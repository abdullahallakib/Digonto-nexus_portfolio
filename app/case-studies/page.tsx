import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { CaseStudyCard } from "@/components/features/case-studies/case-study-card";
import { CtaSection } from "@/components/sections/cta-section";
import { getAllCaseStudies } from "@/lib/fetchers/case-studies";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Case Studies",
  description: "Real engagements, real metrics — how Digonto Nexus's AI and software systems moved the needle for our clients.",
  path: "/case-studies",
});

export default async function CaseStudiesPage() {
  const caseStudies = await getAllCaseStudies();

  return (
    <div className="container-nexus py-16">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Case Studies", href: "/case-studies" }]} />
      <div className="mt-6 max-w-2xl">
        <h1 className="text-h1 font-semibold tracking-tight">Case Studies</h1>
        <p className="mt-4 text-muted-foreground">
          Every metric on this page is from a real engagement — no illustrative or projected numbers.
        </p>
      </div>
      <div className="mt-12 flex flex-col gap-6">
        {caseStudies.map((cs) => (
          <CaseStudyCard key={cs.id} caseStudy={cs} />
        ))}
      </div>
      <div className="mt-24">
        <CtaSection />
      </div>
    </div>
  );
}
