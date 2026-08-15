import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { ContactForm } from "@/components/features/contact/contact-form";
import { ContactInfoCard } from "@/components/features/contact/contact-info-card";
import { FaqSection } from "@/components/sections/faq-section";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description: "Tell Digonto Nexus about your AI or software project — we respond within one business day.",
  path: "/contact",
});

const faqItems = [
  { question: "How quickly will I hear back?", answer: "Within one business day. For urgent projects, mention your timeline in the message and we'll prioritize accordingly." },
  { question: "Do you offer a free discovery call?", answer: "Yes — every inquiry starts with a short scoping call to understand your goals before any commercial conversation." },
  { question: "What information should I include?", answer: "A rough sense of the problem you're solving, any timeline constraints, and a budget range if you have one — it helps us respond with something useful on the first reply." },
];

export default function ContactPage() {
  return (
    <div className="container-nexus py-16">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Contact", href: "/contact" }]} />
      <div className="mt-6 max-w-2xl">
        <h1 className="text-h1 font-semibold tracking-tight">Let&apos;s talk about your project</h1>
        <p className="mt-4 text-muted-foreground">
          Tell us what you&apos;re building. We&apos;ll follow up within one business day with next steps.
        </p>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-[2fr_1fr]">
        <ContactForm />
        <ContactInfoCard />
      </div>

      <div className="mt-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-h2 font-semibold tracking-tight">Frequently asked</h2>
        </div>
        <div className="mt-10">
          <FaqSection items={faqItems} />
        </div>
      </div>
    </div>
  );
}
