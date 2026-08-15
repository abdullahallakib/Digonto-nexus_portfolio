import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { CONTACT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service",
  description: "The terms governing your use of the Digonto Nexus website and services.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="container-nexus py-16">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Terms of Service", href: "/terms" }]} />
      <div className="prose-nexus mx-auto mt-10 max-w-3xl leading-relaxed">
        <h1 className="text-h1 font-semibold tracking-tight">Terms of Service</h1>
        <p className="mt-4 text-sm text-muted-foreground">Last updated: July 1, 2026</p>

        <h2 className="mt-10 text-h3 font-semibold">1. Acceptance of Terms</h2>
        <p className="mt-3 text-foreground/90">
          By accessing or using the Digonto Nexus website, you agree to be bound by these Terms of Service. If you do
          not agree to these terms, please do not use our website.
        </p>

        <h2 className="mt-10 text-h3 font-semibold">2. Use of the Website</h2>
        <p className="mt-3 text-foreground/90">
          This website is provided for informational purposes about Digonto Nexus&apos;s services, portfolio, and career
          opportunities. You agree not to misuse the site, including attempting to gain unauthorized access to any
          part of it, submitting false information through our forms, or using automated means to scrape content
          without permission.
        </p>

        <h2 className="mt-10 text-h3 font-semibold">3. Intellectual Property</h2>
        <p className="mt-3 text-foreground/90">
          All content on this website — including text, graphics, logos, and the underlying software — is the
          property of Digonto Nexus or its licensors and is protected by applicable intellectual property laws.
        </p>

        <h2 className="mt-10 text-h3 font-semibold">4. Client Engagements</h2>
        <p className="mt-3 text-foreground/90">
          Any actual engagement for services described on this website is governed by a separate, signed statement of
          work or master services agreement between Digonto Nexus and the client, which takes precedence over these
          general terms for the scope of that engagement.
        </p>

        <h2 className="mt-10 text-h3 font-semibold">5. Limitation of Liability</h2>
        <p className="mt-3 text-foreground/90">
          The website and its content are provided &quot;as is&quot; without warranties of any kind. Digonto Nexus is not
          liable for any damages arising from your use of, or inability to use, this website.
        </p>

        <h2 className="mt-10 text-h3 font-semibold">6. Changes to These Terms</h2>
        <p className="mt-3 text-foreground/90">
          We may update these Terms of Service from time to time. Continued use of the website after changes are
          posted constitutes acceptance of the revised terms.
        </p>

        <h2 className="mt-10 text-h3 font-semibold">7. Contact</h2>
        <p className="mt-3 text-foreground/90">
          Questions about these terms can be directed to{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary underline-offset-4 hover:underline">
            {CONTACT_EMAIL}
          </a>.
        </p>
      </div>
    </div>
  );
}
