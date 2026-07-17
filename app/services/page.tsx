import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { ServicesGrid } from "@/components/sections/services-grid";
import { CtaSection } from "@/components/sections/cta-section";
import { getAllServices } from "@/lib/fetchers/services";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Services",
  description: "Twelve services across AI development, custom software, and cloud & DevOps — from AI agents to enterprise software to cloud deployment.",
  path: "/services",
});

export default async function ServicesPage() {
  const services = await getAllServices();

  return (
    <div className="container-nexus py-16">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Services", href: "/services" }]} />
      <div className="mt-6 max-w-2xl">
        <h1 className="text-h1 font-semibold tracking-tight">Services</h1>
        <p className="mt-4 text-muted-foreground">
          Every service below has shipped in a real client engagement — no service on this list is aspirational.
        </p>
      </div>
      <div className="mt-12">
        <ServicesGrid services={services} showAll />
      </div>
      <div className="mt-24">
        <CtaSection />
      </div>
    </div>
  );
}
