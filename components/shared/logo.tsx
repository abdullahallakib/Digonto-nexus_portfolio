import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2 font-semibold tracking-tight", className)}>
      <Image
        src="/images/logo.png"
        alt="Digonto Nexus"
        width={207}
        height={103}
        priority
        className="h-8 w-auto"
      />
      <span className="text-base">
        Digonto <span className="text-primary">Nexus</span>
      </span>
    </Link>
  );
}
