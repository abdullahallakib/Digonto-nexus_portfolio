import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { IndustriesGrid } from "@/components/sections/industries-grid";
import { CtaSection } from "@/components/sections/cta-section";
import { getAllIndustries } from "@/lib/fetchers/services";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Industries",
  description: "Domain-specific AI and software experience across healthcare, financial services, logistics, retail, education, legal, and manufacturing.",
  path: "/industries",
});

export default async function IndustriesPage() {
  const industries = await getAllIndustries();

  return (
    <div className="container-nexus py-16">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Industries", href: "/industries" }]} />
      <div className="mt-6 max-w-2xl">
        <h1 className="text-h1 font-semibold tracking-tight">Industries</h1>
        <p className="mt-4 text-muted-foreground">
          We build for sectors where getting the details right — compliance, data sensitivity, operational complexity — actually matters.
        </p>
      </div>
      <div className="mt-12">
        <IndustriesGrid industries={industries} />
      </div>
      <div className="mt-24">
        <CtaSection />
      </div>
    </div>
  );
}
