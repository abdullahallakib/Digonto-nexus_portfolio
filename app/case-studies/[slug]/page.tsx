import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { CaseStudyMetrics } from "@/components/features/case-studies/case-study-metrics";
import { CtaSection } from "@/components/sections/cta-section";
import { JsonLd } from "@/components/shared/json-ld";
import { getAllCaseStudies, getCaseStudyBySlug } from "@/lib/fetchers/case-studies";
import { buildMetadata, creativeWorkJsonLd } from "@/lib/seo";

export async function generateStaticParams() {
  const items = await getAllCaseStudies();
  return items.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cs = await getCaseStudyBySlug(slug);
  if (!cs) return {};
  return buildMetadata({
    title: cs.title,
    description: cs.excerpt ?? cs.challenge,
    path: `/case-studies/${cs.slug}`,
    image: cs.coverImage,
    seo: cs.seo,
  });
}

export default async function CaseStudyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = await getCaseStudyBySlug(slug);
  if (!cs) notFound();

  return (
    <div className="container-nexus py-16">
      <JsonLd
        data={creativeWorkJsonLd({
          name: cs.title,
          description: cs.excerpt ?? cs.challenge,
          path: `/case-studies/${cs.slug}`,
          image: cs.coverImage,
        })}
      />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Case Studies", href: "/case-studies" },
          { name: cs.title, href: `/case-studies/${cs.slug}` },
        ]}
      />

      <div className="mt-8 flex flex-col gap-4">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">{cs.industry}</Badge>
          <Badge variant="outline">{cs.client}</Badge>
        </div>
        <h1 className="max-w-3xl text-h1 font-semibold tracking-tight">{cs.title}</h1>
        {cs.timeline && <p className="text-sm text-muted-foreground">Engagement timeline: {cs.timeline}</p>}
      </div>

      <div className="relative mt-10 aspect-video w-full overflow-hidden rounded-2xl border border-border bg-muted">
        <Image src={cs.coverImage} alt={cs.title} fill priority className="object-cover" sizes="100vw" />
      </div>

      <div className="mt-14">
        <CaseStudyMetrics results={cs.results} />
      </div>

      <div className="mt-16 grid gap-14 lg:grid-cols-2">
        <div>
          <h2 className="text-h3 font-semibold">The Challenge</h2>
          <p className="mt-4 leading-relaxed text-foreground/90">{cs.challenge}</p>
        </div>
        <div>
          <h2 className="text-h3 font-semibold">Our Solution</h2>
          <p className="mt-4 leading-relaxed text-foreground/90">{cs.solution}</p>
        </div>
      </div>

      {cs.testimonial && (
        <blockquote className="mx-auto mt-16 max-w-2xl rounded-2xl border border-border bg-card p-10 text-center">
          <p className="text-balance text-h4 font-medium leading-snug">&ldquo;{cs.testimonial.quote}&rdquo;</p>
          <footer className="mt-4 text-sm text-muted-foreground">
            {cs.testimonial.authorName} — {cs.testimonial.authorTitle}
          </footer>
        </blockquote>
      )}

      <div className="mt-14">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Technology Stack</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {cs.techStack.map((t) => (
            <Badge key={t} variant="outline" className="font-mono text-xs">
              {t}
            </Badge>
          ))}
        </div>
      </div>

      {cs.relatedPortfolioSlug && (
        <Link
          href={`/portfolio/${cs.relatedPortfolioSlug}`}
          className="mt-10 inline-block rounded-xl border border-primary/30 bg-primary/5 px-6 py-4 text-sm font-medium text-primary transition-colors hover:bg-primary/10"
        >
          See the full project in our portfolio →
        </Link>
      )}

      <div className="mt-24">
        <CtaSection title="Want results like this for your team?" description="Let's talk through your goals and what it would take to get there." />
      </div>
    </div>
  );
}
