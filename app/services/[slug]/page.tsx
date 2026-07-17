import type { Metadata } from "next";
import { notFound } from "next/navigation";
import * as Icons from "lucide-react";
import { Check } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { CtaSection } from "@/components/sections/cta-section";
import { getAllServices, getServiceBySlug } from "@/lib/fetchers/services";
import { buildMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  const services = await getAllServices();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return {};
  return buildMetadata({
    title: service.title,
    description: service.summary,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) notFound();

  const Icon =
    (Icons as unknown as Record<string, Icons.LucideIcon>)[service.icon] ??
    Icons.Sparkles;

  return (
    <div className="container-nexus py-16">
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
          { name: service.title, href: `/services/${service.slug}` },
        ]}
      />

      <div className="mt-8 grid gap-12 lg:grid-cols-[2fr_1fr]">
        <div>
          <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Icon className="h-7 w-7" />
          </span>
          <h1 className="mt-6 text-h1 font-semibold tracking-tight">
            {service.title}
          </h1>
          <p className="mt-4 text-body-lg text-muted-foreground">
            {service.summary}
          </p>
          <div className="mt-8 prose-nexus">
            <p className="leading-relaxed text-foreground/90">
              {service.description}
            </p>
          </div>
        </div>

        <aside className="h-fit rounded-xl border border-border bg-card p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            What you get
          </p>
          <ul className="mt-4 flex flex-col gap-3">
            {service.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="text-foreground/90">{item}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <div className="mt-24">
        <CtaSection
          title={`Ready to talk through your ${service.title.toLowerCase()} project?`}
          description="Tell us what you're working on and we'll scope a technical roadmap together."
        />
      </div>
    </div>
  );
}
