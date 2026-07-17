import Link from "next/link";
import { Hexagon } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2 font-semibold tracking-tight", className)}>
      <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <Hexagon className="h-4 w-4" strokeWidth={2.5} />
      </span>
      <span className="text-base">
        Digonto <span className="text-primary">Nexus</span>
      </span>
    </Link>
  );
}
