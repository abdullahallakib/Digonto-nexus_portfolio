import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CaseStudyCard } from "@/components/features/case-studies/case-study-card";
import type { CaseStudy } from "@/types/content";

export function CaseStudiesPreview({ caseStudies }: { caseStudies: CaseStudy[] }) {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-6">
        {caseStudies.map((cs) => (
          <CaseStudyCard key={cs.id} caseStudy={cs} />
        ))}
      </div>
      <Button asChild variant="outline" size="lg" className="mx-auto">
        <Link href="/case-studies">
          View All Case Studies <ArrowRight className="h-4 w-4" />
        </Link>
      </Button>
    </div>
  );
}
