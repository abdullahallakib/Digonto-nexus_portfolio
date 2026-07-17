import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { CaseStudy } from "@/types/content";

export function CaseStudyCard({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <Link
      href={`/case-studies/${caseStudy.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg md:flex-row"
    >
      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-muted md:aspect-auto md:w-2/5">
        <Image src={caseStudy.coverImage} alt={caseStudy.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(min-width: 768px) 40vw, 100vw" />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-center justify-between gap-2">
          <Badge variant="secondary">{caseStudy.industry}</Badge>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
        </div>
        <h3 className="text-h4 font-semibold leading-snug">{caseStudy.title}</h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{caseStudy.excerpt}</p>
        <div className="mt-auto grid grid-cols-3 gap-3 pt-3">
          {caseStudy.results.slice(0, 3).map((r) => (
            <div key={r.label}>
              <p className="font-mono text-lg font-semibold text-primary">{r.value}</p>
              <p className="text-[11px] leading-tight text-muted-foreground">{r.label}</p>
            </div>
          ))}
        </div>
      </div>
    </Link>
  );
}
