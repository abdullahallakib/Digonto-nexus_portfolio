import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { WhyUs } from "@/components/sections/why-us";
import { ServicesGrid } from "@/components/sections/services-grid";
import { IndustriesGrid } from "@/components/sections/industries-grid";
import { PortfolioPreview } from "@/components/sections/portfolio-preview";
import { TechStackMarquee } from "@/components/sections/tech-stack-marquee";
import { ProcessSteps } from "@/components/sections/process-steps";
import { TestimonialCarousel } from "@/components/sections/testimonial-carousel";
import { FaqSection } from "@/components/sections/faq-section";
import { CtaSection } from "@/components/sections/cta-section";
import { getAllServices } from "@/lib/fetchers/services";
import { getAllIndustries } from "@/lib/fetchers/services";
import { getFeaturedPortfolioProjects } from "@/lib/fetchers/portfolio";
import { getFeaturedTestimonials } from "@/lib/fetchers/testimonials";
import { buildMetadata } from "@/lib/seo";
import { SITE_TAGLINE } from "@/lib/constants";

export const metadata: Metadata = buildMetadata({
  title: "Digonto Nexus — Building AI-Powered Software for Modern Businesses",
  description: SITE_TAGLINE + " AI agents, RAG systems, custom software, and SaaS platforms engineered for production.",
  path: "/",
});

const faqItems = [
  { question: "What kinds of companies do you work with?", answer: "We work with venture-backed startups through mid-market and enterprise organizations across insurance, logistics, healthcare, retail, fintech, and more — anywhere production AI or custom software can move a real business metric." },
  { question: "How long does a typical engagement take?", answer: "Most engagements run 10–24 weeks from kickoff to production launch, depending on scope. We work in scoped phases so you see working software early, not just at the end." },
  { question: "Do you work with our existing engineering team?", answer: "Yes — many engagements are collaborative, with our team embedding alongside yours. We also run fully outsourced builds when that's the better fit." },
  { question: "What happens after launch?", answer: "Every engagement includes a handover plan, and most clients continue with a maintenance retainer for ongoing support, monitoring, and iteration." },
];

export default async function HomePage() {
  const [services, industries, projects, testimonials] = await Promise.all([
    getAllServices(),
    getAllIndustries(),
    getFeaturedPortfolioProjects(3),
    getFeaturedTestimonials(6),
  ]);

  return (
    <>
      <Hero />

      <section className="border-y border-border bg-secondary/20 py-24">
        <div className="container-nexus">
          <SectionHeading eyebrow="Why Digonto Nexus" title="Engineering judgment, applied honestly" description="What working with us actually looks like, day to day." />
          <div className="mt-12">
            <WhyUs />
          </div>
        </div>
      </section>

      <section className="container-nexus py-24">
        <SectionHeading eyebrow="Services" title="Everything from first prototype to production scale" description="Twelve focused services across AI development, custom software, and cloud infrastructure." />
        <div className="mt-12">
          <ServicesGrid services={services} />
        </div>
      </section>

      <section className="container-nexus py-24">
        <SectionHeading eyebrow="Industries" title="Built for the industries where AI actually matters" description="Domain-specific experience across regulated and operationally complex sectors." />
        <div className="mt-12">
          <IndustriesGrid industries={industries} />
        </div>
      </section>

      <section className="container-nexus py-24">
        <SectionHeading eyebrow="Selected Work" title="Recent projects" description="A sample of the products and systems we've engineered end to end." />
        <div className="mt-12">
          <PortfolioPreview projects={projects} />
        </div>
      </section>

      <TechStackMarquee />

      <section className="container-nexus py-24">
        <SectionHeading eyebrow="Our Process" title="A predictable path from idea to production" description="Five phases, repeated on every engagement, regardless of scope." />
        <div className="mt-12">
          <ProcessSteps />
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="border-y border-border bg-secondary/20 py-24">
          <div className="container-nexus">
            <TestimonialCarousel testimonials={testimonials} />
          </div>
        </section>
      )}

      <section className="container-nexus py-24">
        <SectionHeading eyebrow="FAQ" title="Common questions" description="Can't find what you're looking for? Reach out directly." />
        <div className="mt-12">
          <FaqSection items={faqItems} />
        </div>
      </section>

      <section className="container-nexus pb-24">
        <CtaSection />
      </section>
    </>
  );
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-semibold uppercase tracking-widest text-primary">{eyebrow}</p>
      <h2 className="mt-3 text-balance text-h1 font-semibold tracking-tight">{title}</h2>
      <p className="mt-4 text-balance text-muted-foreground">{description}</p>
    </div>
  );
}
