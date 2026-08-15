import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-nexus flex min-h-[70vh] flex-col items-center justify-center gap-6 text-center">
      <p className="font-mono text-sm text-primary">404</p>
      <h1 className="text-h1 font-semibold tracking-tight">This page doesn&apos;t exist.</h1>
      <p className="max-w-md text-muted-foreground">
        The page you&apos;re looking for may have moved or no longer exists. Let&apos;s get you back on track.
      </p>
      <Button asChild size="lg">
        <Link href="/">
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>
      </Button>
    </div>
  );
}
