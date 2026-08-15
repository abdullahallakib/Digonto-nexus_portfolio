import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaSection({
  title = "Ready to build something that actually ships?",
  description = "Tell us what you're working on. We'll follow up within one business day with next steps.",
  primaryLabel = "Start a Project",
  primaryHref = "/contact",
}: {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-gradient-mesh p-10 text-center shadow-xl shadow-primary/5 lg:p-16">
      <h2 className="mx-auto max-w-2xl text-balance text-h1 font-semibold tracking-tight">{title}</h2>
      <p className="mx-auto mt-4 max-w-xl text-balance text-muted-foreground">{description}</p>
      <div className="mt-8 flex justify-center">
        <Button asChild size="lg">
          <Link href={primaryHref}>
            {primaryLabel} <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
