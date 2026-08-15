export const SITE_NAME = "Digonto Nexus";
export const SITE_TAGLINE =
  "Building AI-Powered Software for Modern Businesses.";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.digontonexus.com";
export const CONTACT_EMAIL = "digontonexus.team@gmail.com";

export interface NavLink {
  label: string;
  href: string;
  children?: { label: string; href: string; description: string }[];
}

export const NAV_LINKS: NavLink[] = [
  { label: "Solutions", href: "/solutions" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  {
    label: "Work",
    href: "/portfolio",
    children: [
      {
        label: "Portfolio",
        href: "/portfolio",
        description: "Selected products we've engineered end to end.",
      },
      {
        label: "Case Studies",
        href: "/case-studies",
        description: "Outcomes and metrics from real engagements.",
      },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
];

export const FOOTER_LINKS = {
  company: [
    { label: "About", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
    { label: "Blog", href: "/blog" },
  ],
  work: [
    { label: "Portfolio", href: "/portfolio" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Industries", href: "/industries" },
    { label: "Resources", href: "/resources" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms" },
  ],
} as const;

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/company/digontonexus/",
  github: "https://github.com/abdullahallakib",
  facebook: "https://www.facebook.com/profile.php?id=61591537842633",
} as const;

export const PAGE_SIZE = 9;
