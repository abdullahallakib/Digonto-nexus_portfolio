import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PortfolioCard } from "@/components/features/portfolio/portfolio-card";
import type { PortfolioProject } from "@/types/content";

export function PortfolioPreview({ projects }: { projects: PortfolioProject[] }) {
  return (
    <div className="flex flex-col gap-8">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <PortfolioCard key={project.id} project={project} />
        ))}
      </div>
      <Button asChild variant="outline" size="lg" className="mx-auto">
        <Link href="/portfolio">
          View All Projects <ArrowRight className="h-4 w-4" />
        </Link>
      </Button>
    </div>
  );
}
