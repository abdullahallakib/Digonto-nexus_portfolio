const companies = ["Northbridge", "Fieldstack", "Vantage Cloud", "Ledgerly", "Meridian Health", "Harborline", "Cascade Freight", "Brightpath"];

export function TrustedCompanies() {
  return (
    <section className="border-y border-border py-10">
      <div className="container-nexus">
        <p className="mb-6 text-center text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Trusted by engineering and operations teams at
        </p>
        <div className="group relative overflow-hidden mask-fade-x">
          <div className="flex w-max animate-marquee gap-16 group-hover:[animation-play-state:paused]">
            {[...companies, ...companies].map((name, i) => (
              <span key={i} className="whitespace-nowrap font-mono text-lg text-muted-foreground/70 transition-colors hover:text-foreground">
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
