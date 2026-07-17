import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Github, Check } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PortfolioGallery } from "@/components/features/portfolio/portfolio-gallery";
import { CtaSection } from "@/components/sections/cta-section";
import { JsonLd } from "@/components/shared/json-ld";
import { getAllPortfolioProjects, getPortfolioProjectBySlug, getRelatedPortfolioProjects } from "@/lib/fetchers/portfolio";
import { buildMetadata, creativeWorkJsonLd } from "@/lib/seo";
import { PortfolioCard } from "@/components/features/portfolio/portfolio-card";

export async function generateStaticParams() {
  const projects = await getAllPortfolioProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPortfolioProjectBySlug(slug);
  if (!project) return {};
  return buildMetadata({
    title: project.title,
    description: project.excerpt ?? project.description,
    path: `/portfolio/${project.slug}`,
    image: project.coverImage,
    seo: project.seo,
  });
}

export default async function PortfolioDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getPortfolioProjectBySlug(slug);
  if (!project) notFound();

  const related = await getRelatedPortfolioProjects(project.slug, 3);

  return (
    <div className="container-nexus py-16">
      <JsonLd
        data={creativeWorkJsonLd({
          name: project.title,
          description: project.excerpt ?? project.description,
          path: `/portfolio/${project.slug}`,
          image: project.coverImage,
        })}
      />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Portfolio", href: "/portfolio" },
          { name: project.title, href: `/portfolio/${project.slug}` },
        ]}
      />

      <div className="mt-8 flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {project.industry && <Badge variant="secondary">{project.industry}</Badge>}
          {project.client && <Badge variant="outline">{project.client}</Badge>}
        </div>
        <h1 className="max-w-3xl text-h1 font-semibold tracking-tight">{project.title}</h1>
        <p className="max-w-2xl text-body-lg text-muted-foreground">{project.excerpt}</p>
        <div className="flex flex-wrap gap-3 pt-2">
          {project.liveUrl && (
            <Button asChild>
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                View Live <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          )}
          {project.githubUrl && (
            <Button asChild variant="outline">
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4" /> View Code
              </a>
            </Button>
          )}
        </div>
      </div>

      <div className="relative mt-10 aspect-video w-full overflow-hidden rounded-2xl border border-border bg-muted">
        <Image src={project.coverImage} alt={project.title} fill priority className="object-cover" sizes="100vw" />
      </div>

      <div className="mt-16 grid gap-16 lg:grid-cols-[2fr_1fr]">
        <div className="flex flex-col gap-14">
          <Section title="Overview" body={project.description} />
          <Section title="The Business Problem" body={project.businessProblem} />
          <Section title="Our Solution" body={project.solution} />

          <div>
            <h2 className="text-h3 font-semibold">Key Features</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span className="text-foreground/90">{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-h3 font-semibold">Architecture</h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {project.architecture.map((a) => (
                <li key={a} className="rounded-lg border border-border bg-card px-4 py-3 font-mono text-sm text-foreground/90">
                  {a}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-h3 font-semibold">Gallery</h2>
            <div className="mt-4">
              <PortfolioGallery images={project.gallery ?? []} title={project.title} />
            </div>
          </div>
        </div>

        <aside className="flex h-fit flex-col gap-6">
          <div className="rounded-xl border border-border bg-card p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Technology Stack</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.techStack.map((t) => (
                <Badge key={t} variant="outline" className="font-mono text-xs">
                  {t}
                </Badge>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Business Value</p>
            <div className="mt-4 flex flex-col gap-4">
              {project.businessValue.map((v) => (
                <div key={v.label}>
                  <p className="font-mono text-2xl font-semibold text-primary">{v.value}</p>
                  <p className="text-xs text-muted-foreground">{v.label}</p>
                </div>
              ))}
            </div>
          </div>

          {project.relatedCaseStudySlug && (
            <Link
              href={`/case-studies/${project.relatedCaseStudySlug}`}
              className="rounded-xl border border-primary/30 bg-primary/5 p-6 text-sm font-medium text-primary transition-colors hover:bg-primary/10"
            >
              Read the full case study →
            </Link>
          )}
        </aside>
      </div>

      {related.length > 0 && (
        <div className="mt-24">
          <h2 className="text-h2 font-semibold tracking-tight">More Projects</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <PortfolioCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      )}

      <div className="mt-24">
        <CtaSection title="Have a similar project in mind?" description="Let's talk through what it would take to build it." />
      </div>
    </div>
  );
}

function Section({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h2 className="text-h3 font-semibold">{title}</h2>
      <p className="mt-4 leading-relaxed text-foreground/90">{body}</p>
    </div>
  );
}
