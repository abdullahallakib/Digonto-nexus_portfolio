const stack = ["Next.js", "TypeScript", "MongoDB", "Tailwind CSS", "Python", "AWS", "Vercel", "PyTorch", "Stripe", "Auth.js", "Redis", "Pinecone"];

export function TechStackMarquee() {
  return (
    <div className="group relative overflow-hidden border-y border-border py-8 mask-fade-x">
      <div className="flex w-max animate-marquee items-center gap-12 group-hover:[animation-play-state:paused]">
        {[...stack, ...stack].map((tech, i) => (
          <span key={i} className="whitespace-nowrap font-mono text-sm text-muted-foreground/80 transition-colors hover:text-foreground">
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
