import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { StatsBand } from "@/components/sections/stats-band";
import { CtaSection } from "@/components/sections/cta-section";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { getAboutPageTeam } from "@/lib/fetchers/team";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description: "Digonto Nexus is an AI software development company helping modern businesses ship production-grade AI systems and custom software.",
  path: "/about",
});

const values = [
  { title: "Outcomes over output", description: "We measure success in the metric that mattered at kickoff, not lines of code shipped." },
  { title: "Judgment, applied honestly", description: "We turn down AI features that don't need AI. Our recommendations are calibrated to your problem, not our billable hours." },
  { title: "Built to last", description: "Every system we ship is architected for the team that inherits it in year three, not just the demo in week one." },
  { title: "Direct, technical communication", description: "You'll talk to the engineers doing the work, not a account layer translating between you and them." },
];

export default async function AboutPage() {
  const team = await getAboutPageTeam();

  return (
    <div className="container-nexus py-16">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "About", href: "/about" }]} />

      <div className="mt-8 max-w-3xl">
        <h1 className="text-h1 font-semibold tracking-tight">
          We build AI-powered software for businesses who need it to actually work.
        </h1>
        <p className="mt-6 text-body-lg text-muted-foreground">
          Digonto Nexus is an AI software development studio. We design, build, and operate production-grade AI
          systems and custom software for mid-market and enterprise teams — from AI agents and RAG pipelines to
          full SaaS platforms — with the engineering rigor those systems need to hold up long after launch day.
        </p>
      </div>

      <div className="mt-20">
        <StatsBand />
      </div>

      <section className="mt-24">
        <h2 className="text-h2 font-semibold tracking-tight">What we believe</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {values.map((v) => (
            <div key={v.title} className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-semibold">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-24">
        <h2 className="text-h2 font-semibold tracking-tight">Leadership & Team</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((person) => (
            <div key={person.id} className="flex flex-col items-center gap-3 rounded-xl border border-border bg-card p-6 text-center">
              <Avatar className="h-20 w-20">
                <AvatarImage src={person.avatar} alt={person.name} />
                <AvatarFallback>{person.name[0]}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">{person.name}</p>
                <p className="text-xs text-muted-foreground">{person.title}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-24">
        <CtaSection title="Interested in working together?" description="Tell us about your project, or explore open roles on our team." primaryLabel="Get in Touch" primaryHref="/contact" />
      </div>
    </div>
  );
}
