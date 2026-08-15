import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { CareersExplorer } from "@/components/features/careers/careers-explorer";
import { StatsBand } from "@/components/sections/stats-band";
import { getOpenJobs, getDepartments } from "@/lib/fetchers/careers";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Careers",
  description: "Open roles at Digonto Nexus — join a remote-first team building production AI systems and software for real businesses.",
  path: "/careers",
});

const perks = [
  "Fully remote with flexible hours across overlapping time zones",
  "Health, dental, and vision coverage for US-based employees",
  "Annual learning and conference budget",
  "Four weeks of paid time off, plus local holidays",
  "Home office setup stipend",
  "Direct mentorship from senior engineers on every project",
];

export default async function CareersPage() {
  const [jobs, departments] = await Promise.all([getOpenJobs(), getDepartments()]);

  return (
    <div className="container-nexus py-16">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Careers", href: "/careers" }]} />
      <div className="mt-6 max-w-2xl">
        <h1 className="text-h1 font-semibold tracking-tight">Careers</h1>
        <p className="mt-4 text-muted-foreground">
          We&apos;re a remote-first team of engineers, designers, and AI specialists building production systems for real
          businesses. {jobs.length} roles open right now.
        </p>
      </div>

      <div className="mt-16">
        <StatsBand />
      </div>

      <section className="mt-16">
        <h2 className="text-h3 font-semibold">Why work here</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {perks.map((perk) => (
            <li key={perk} className="rounded-lg border border-border bg-card px-4 py-3 text-sm text-foreground/90">
              {perk}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <h2 className="text-h3 font-semibold">Open Roles</h2>
        <div className="mt-6">
          <CareersExplorer jobs={jobs} departments={departments} />
        </div>
      </section>
    </div>
  );
}
