import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { CONTACT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How Digonto Nexus collects, uses, and protects your information.",
  path: "/privacy-policy",
  noindex: false,
});

export default function PrivacyPolicyPage() {
  return (
    <div className="container-nexus py-16">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Privacy Policy", href: "/privacy-policy" }]} />
      <div className="prose-nexus mx-auto mt-10 max-w-3xl leading-relaxed">
        <h1 className="text-h1 font-semibold tracking-tight">Privacy Policy</h1>
        <p className="mt-4 text-sm text-muted-foreground">Last updated: July 1, 2026</p>

        <h2 className="mt-10 text-h3 font-semibold">1. Information We Collect</h2>
        <p className="mt-3 text-foreground/90">
          We collect information you provide directly to us, such as when you fill out a contact form, apply for a
          job, or subscribe to our newsletter — including your name, email address, company, and any message content
          you submit. We also collect standard technical information (IP address, browser type, pages visited) via
          cookies and similar technologies to understand how our site is used.
        </p>

        <h2 className="mt-10 text-h3 font-semibold">2. How We Use Your Information</h2>
        <p className="mt-3 text-foreground/90">
          We use the information we collect to respond to inquiries, process job applications, send newsletter
          content you&apos;ve subscribed to, improve our website, and comply with legal obligations. We do not sell your
          personal information to third parties.
        </p>

        <h2 className="mt-10 text-h3 font-semibold">3. Data Retention</h2>
        <p className="mt-3 text-foreground/90">
          We retain contact and application information for as long as reasonably necessary to fulfil the purposes
          outlined in this policy, or as required by law. You may request deletion of your data at any time by
          contacting us.
        </p>

        <h2 className="mt-10 text-h3 font-semibold">4. Third-Party Services</h2>
        <p className="mt-3 text-foreground/90">
          We use third-party services including MongoDB Atlas (data storage), Resend (transactional email), and
          Cloudinary (media storage) to operate our website. Each provider processes data solely on our behalf and
          under contractual confidentiality obligations.
        </p>

        <h2 className="mt-10 text-h3 font-semibold">5. Your Rights</h2>
        <p className="mt-3 text-foreground/90">
          Depending on your jurisdiction, you may have rights to access, correct, or delete your personal
          information, or to object to certain processing. To exercise any of these rights, contact us at{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary underline-offset-4 hover:underline">
            {CONTACT_EMAIL}
          </a>.
        </p>

        <h2 className="mt-10 text-h3 font-semibold">6. Contact Us</h2>
        <p className="mt-3 text-foreground/90">
          If you have questions about this Privacy Policy, please reach out to{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary underline-offset-4 hover:underline">
            {CONTACT_EMAIL}
          </a>.
        </p>
      </div>
    </div>
  );
}
