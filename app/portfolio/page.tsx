import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { PortfolioExplorer } from "@/components/features/portfolio/portfolio-explorer";
import { CtaSection } from "@/components/sections/cta-section";
import { getAllPortfolioProjects } from "@/lib/fetchers/portfolio";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Portfolio",
  description: "Selected AI systems and software products Digonto Nexus has designed, built, and shipped to production.",
  path: "/portfolio",
});

export default async function PortfolioPage() {
  const projects = await getAllPortfolioProjects();

  return (
    <div className="container-nexus py-16">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Portfolio", href: "/portfolio" }]} />
      <div className="mt-6 max-w-2xl">
        <h1 className="text-h1 font-semibold tracking-tight">Portfolio</h1>
        <p className="mt-4 text-muted-foreground">
          {projects.length} products we&apos;ve engineered end to end — architecture, build, and production deployment.
        </p>
      </div>
      <div className="mt-12">
        <PortfolioExplorer projects={projects} />
      </div>
      <div className="mt-24">
        <CtaSection />
      </div>
    </div>
  );
}
