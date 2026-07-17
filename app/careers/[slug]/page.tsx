import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MapPin, Briefcase, Clock, Calendar } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { ApplicationForm } from "@/components/features/careers/application-form";
import { JsonLd } from "@/components/shared/json-ld";
import { getOpenJobs, getJobBySlug } from "@/lib/fetchers/careers";
import { buildMetadata, jobPostingJsonLd } from "@/lib/seo";
import {
  employmentTypeLabel,
  workModeLabel,
  formatSalaryRange,
  formatDate,
} from "@/lib/utils";

export async function generateStaticParams() {
  const jobs = await getOpenJobs();
  return jobs.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJobBySlug(slug);
  if (!job) return {};
  return buildMetadata({
    title: job.title,
    description: job.description,
    path: `/careers/${job.slug}`,
  });
}

export default async function CareerDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = await getJobBySlug(slug);
  if (!job || job.status !== "open") notFound();

  const salary = formatSalaryRange(
    job.salaryRange?.min,
    job.salaryRange?.max,
    job.salaryRange?.currency,
  );

  return (
    <div className="container-nexus py-16">
      <JsonLd
        data={jobPostingJsonLd({
          title: job.title,
          description: job.description,
          datePosted: job.postedAt,
          validThrough: job.closingDate,
          employmentType: job.employmentType,
          location: job.location,
          workMode: job.workMode,
          salaryMin: job.salaryRange?.min,
          salaryMax: job.salaryRange?.max,
          currency: job.salaryRange?.currency,
        })}
      />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Careers", href: "/careers" },
          { name: job.title, href: `/careers/${job.slug}` },
        ]}
      />

      <div className="mt-8 grid gap-14 lg:grid-cols-[2fr_1fr]">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{job.department}</Badge>
            <Badge variant="outline">{workModeLabel(job.workMode)}</Badge>
          </div>
          <h1 className="mt-4 text-h1 font-semibold tracking-tight">
            {job.title}
          </h1>
          <div className="mt-4 flex flex-wrap gap-5 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4" /> {job.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Briefcase className="h-4 w-4" />{" "}
              {employmentTypeLabel(job.employmentType)}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" /> {job.experienceLevel}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" /> Posted {formatDate(job.postedAt)}
            </span>
          </div>
          {salary && (
            <p className="mt-4 font-mono text-lg font-semibold text-primary">
              {salary} / year
            </p>
          )}

          <div className="mt-10 flex flex-col gap-10">
            <div>
              <h2 className="text-h4 font-semibold">About the role</h2>
              <p className="mt-3 leading-relaxed text-foreground/90">
                {job.description}
              </p>
            </div>
            <JobList title="Responsibilities" items={job.responsibilities} />
            <JobList title="Requirements" items={job.requirements} />
            {job.niceToHave.length > 0 && (
              <JobList title="Nice to Have" items={job.niceToHave} />
            )}
          </div>
        </div>

        <aside id="apply" className="h-fit lg:sticky lg:top-24">
          <ApplicationForm jobId={job.id} jobTitle={job.title} />
        </aside>
      </div>
    </div>
  );
}

function JobList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h2 className="text-h4 font-semibold">{title}</h2>
      <ul className="mt-3 flex flex-col gap-2">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2.5 text-sm text-foreground/90"
          >
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
