import Link from "next/link";
import { Briefcase, MapPin, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Job } from "@/types/careers";
import { employmentTypeLabel, workModeLabel, formatSalaryRange } from "@/lib/utils";

export function JobCard({ job }: { job: Job }) {
  const salary = formatSalaryRange(job.salaryRange?.min, job.salaryRange?.max, job.salaryRange?.currency);
  return (
    <Link
      href={`/careers/${job.slug}`}
      className="group flex flex-col gap-4 rounded-xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg sm:flex-row sm:items-center sm:justify-between"
    >
      <div>
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <Badge variant="secondary">{job.department}</Badge>
          <Badge variant="outline">{workModeLabel(job.workMode)}</Badge>
        </div>
        <h3 className="text-h4 font-semibold group-hover:text-primary">{job.title}</h3>
        <div className="mt-2 flex flex-wrap gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" /> {job.location}
          </span>
          <span className="flex items-center gap-1.5">
            <Briefcase className="h-3.5 w-3.5" /> {employmentTypeLabel(job.employmentType)}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" /> {job.experienceLevel}
          </span>
        </div>
      </div>
      {salary && <p className="shrink-0 font-mono text-sm font-medium text-primary">{salary}</p>}
    </Link>
  );
}
