import type { CaseStudy } from "@/types/content";

const authorNexus = {
  id: "p1",
  name: "Arif Rahman Chowdhury",
  slug: "arif-rahman-chowdhury",
  title: "Founder & CEO",
  avatar: "https://i.pravatar.cc/400?img=12",
};

const img = (seed: string, n: number, w = 1200, h = 800) =>
  `https://picsum.photos/seed/${seed}-cs-${n}/${w}/${h}`;

export const caseStudies: CaseStudy[] = [
  {
    kind: "case_study",
    id: "cs1",
    title: "How Northbridge Insurance Cut Claims Triage Time by 3x with AI",
    slug: "northbridge-insurance-claims-triage",
    excerpt: "An AI triage layer reduced claim review backlog by 62% while keeping every low-confidence decision in front of a human.",
    coverImage: img("northbridge", 0),
    gallery: [img("northbridge", 1), img("northbridge", 2)],
    author: authorNexus,
    categories: [{ id: "c1", name: "AI Development", slug: "ai-development" }],
    tags: [{ id: "t2", name: "Insurance", slug: "insurance" }],
    status: "published",
    featured: true,
    publishedAt: "2026-02-15T09:00:00.000Z",
    client: "Northbridge Insurance Group",
    industry: "Financial Services",
    challenge:
      "Northbridge's claims review team was manually triaging every incoming property and casualty claim to assess severity, fraud risk, and specialist routing. During seasonal spikes — storms, in particular — the backlog stretched review times to 24–48 hours per claim, missing SLA targets and frustrating policyholders at the moment they needed the most support.",
    solution:
      "Digonto Nexus designed and built ClaimSense, an AI triage pipeline sitting in front of Northbridge's existing claims management system. The pipeline extracts structured data from submitted forms, photos, and adjuster notes, classifies severity and fraud risk with a fine-tuned model, and routes each claim to the correct specialist queue with a confidence score attached. Any claim scoring below the confidence threshold is automatically escalated to a human reviewer rather than auto-approved — a guardrail Northbridge's compliance team required before go-live.",
    results: [
      { label: "Faster triage", value: "3.1x", improvement: "vs. manual baseline" },
      { label: "Backlog reduction", value: "62%", improvement: "within first quarter" },
      { label: "Auto-routing accuracy", value: "94%", improvement: "validated against reviewer overrides" },
      { label: "SLA compliance", value: "99.2%", improvement: "up from 81%" },
    ],
    techStack: ["Next.js", "TypeScript", "MongoDB", "AWS Lambda", "Python", "PyTorch"],
    timeline: "14 weeks from kickoff to production rollout",
    testimonial: {
      quote:
        "Digonto Nexus rebuilt our claims workflow around an AI triage layer in twelve weeks. Our review team now clears cases 3x faster without adding headcount.",
      authorName: "Michael Andresen",
      authorTitle: "VP of Operations, Northbridge Insurance Group",
    },
    relatedPortfolioSlug: "claimsense-ai-claims-triage",
  },
  {
    kind: "case_study",
    id: "cs2",
    title: "Fieldstack Logistics: Real-Time Route Intelligence at Fleet Scale",
    slug: "fieldstack-logistics-route-optimization",
    excerpt: "A real-time route optimization engine cut average delivery delay by 37% across Fieldstack's regional fleet.",
    coverImage: img("fieldstack", 0),
    gallery: [img("fieldstack", 1), img("fieldstack", 2)],
    author: authorNexus,
    categories: [{ id: "c2", name: "Custom Software", slug: "custom-software" }],
    tags: [{ id: "t3", name: "Logistics", slug: "logistics" }],
    status: "published",
    featured: true,
    publishedAt: "2025-12-01T09:00:00.000Z",
    client: "Fieldstack Logistics",
    industry: "Logistics & Supply Chain",
    challenge:
      "Fieldstack's dispatchers were assigning routes each morning from static templates that didn't account for live traffic, driver availability, or same-day order volume. Delivery windows slipped constantly, and dispatchers spent most of their day manually reshuffling routes by phone.",
    solution:
      "We built Fieldstack Route Intelligence, a dispatch platform that recalculates optimal routes in near real time as new orders and road conditions arrive — factoring in vehicle capacity, driver shift windows, and delivery priority tiers. Dispatchers keep a live map with manual override control, so the system assists judgment rather than replacing it.",
    results: [
      { label: "Delivery delay reduction", value: "37%", improvement: "quarter-over-quarter" },
      { label: "Dispatcher hours saved", value: "22 hrs/week", improvement: "reallocated to exception handling" },
      { label: "On-time delivery rate", value: "96%", improvement: "up from 78%" },
    ],
    techStack: ["Next.js", "TypeScript", "Python", "OR-Tools", "MongoDB", "Redis"],
    timeline: "16 weeks, phased rollout across three regional hubs",
    testimonial: {
      quote:
        "They didn't just integrate an LLM into our product — they helped us figure out which features actually needed one. That judgment saved us months.",
      authorName: "Priya Nataraj",
      authorTitle: "Head of Product, Fieldstack Logistics",
    },
    relatedPortfolioSlug: "fieldstack-route-intelligence",
  },
  {
    kind: "case_study",
    id: "cs3",
    title: "Vantage Cloud: From 12% to 47% Ticket Deflection with a RAG Assistant",
    slug: "vantage-cloud-support-assistant",
    excerpt: "A documentation-grounded support assistant nearly quadrupled Vantage Cloud's self-serve resolution rate.",
    coverImage: img("vantage", 0),
    gallery: [img("vantage", 1), img("vantage", 2)],
    author: authorNexus,
    categories: [{ id: "c1", name: "AI Development", slug: "ai-development" }],
    tags: [{ id: "t5", name: "RAG", slug: "rag" }],
    status: "published",
    featured: true,
    publishedAt: "2025-10-10T09:00:00.000Z",
    client: "Vantage Cloud",
    industry: "Software / SaaS",
    challenge:
      "Vantage Cloud's support ticket volume was growing faster than headcount, and a large share of tickets were already answered somewhere in their documentation — customers simply weren't finding the right article before opening a ticket.",
    solution:
      "We built Vantage Assist, a retrieval-augmented chat widget embedded directly in-product and in the help center, grounded in Vantage's documentation, changelogs, and previously resolved tickets. Every answer streams with cited sources, and anything below a confidence threshold routes straight to a human agent with the conversation context attached.",
    results: [
      { label: "Ticket deflection", value: "12% → 47%", improvement: "within five months" },
      { label: "Median response time", value: "<4 sec", improvement: "vs. multi-hour queue wait" },
      { label: "CSAT on AI-resolved tickets", value: "4.6 / 5", improvement: "on par with human-resolved tickets" },
    ],
    techStack: ["Next.js", "TypeScript", "Pinecone", "Node.js", "MongoDB"],
    timeline: "10 weeks to initial launch, ongoing iteration",
    testimonial: {
      quote:
        "Our support deflection went from 12% to 47% after launching the RAG-based assistant Digonto Nexus built on our documentation.",
      authorName: "Daniel Osei",
      authorTitle: "Director of Customer Support, Vantage Cloud",
    },
    relatedPortfolioSlug: "vantage-assist-rag-support-copilot",
  },
  {
    kind: "case_study",
    id: "cs4",
    title: "Ledgerly: Launching a Multi-Tenant Billing SaaS in Under Six Months",
    slug: "ledgerly-saas-billing-platform",
    excerpt: "Ledgerly went from single-tenant prototype to enterprise-ready SaaS platform, landing its first enterprise customer in 5.5 months.",
    coverImage: img("ledgerly", 0),
    gallery: [img("ledgerly", 1), img("ledgerly", 2)],
    author: authorNexus,
    categories: [{ id: "c3", name: "SaaS Development", slug: "saas-development" }],
    tags: [{ id: "t7", name: "Fintech", slug: "fintech" }],
    status: "published",
    featured: false,
    publishedAt: "2025-08-19T09:00:00.000Z",
    client: "Ledgerly",
    industry: "Financial Services",
    challenge:
      "Ledgerly's founding team had a working single-tenant billing prototype but couldn't onboard enterprise customers without true multi-tenant data isolation, usage-based billing, and role-based access control — none of which the prototype's architecture supported without a rebuild.",
    solution:
      "We re-architected Ledgerly around a multi-tenant data model with organization-level data isolation enforced at the query layer, built usage metering and tiered billing on Stripe, and added role-based access control so each customer organization manages its own team permissions independently.",
    results: [
      { label: "Time to first enterprise customer", value: "5.5 months", improvement: "from rebuild kickoff" },
      { label: "Failed-payment recovery rate", value: "68%", improvement: "via automated dunning flows" },
      { label: "New org onboarding time", value: "<10 min", improvement: "fully self-serve" },
    ],
    techStack: ["Next.js", "TypeScript", "MongoDB", "Stripe", "Auth.js"],
    timeline: "24 weeks from re-architecture to enterprise launch",
    testimonial: {
      quote:
        "We went from prototype to a production multi-tenant SaaS product in under six months, with billing and RBAC handled correctly from the start.",
      authorName: "Aisha Bello",
      authorTitle: "Co-founder & CEO, Ledgerly",
    },
    relatedPortfolioSlug: "ledgerly-multi-tenant-billing-platform",
  },
  {
    kind: "case_study",
    id: "cs5",
    title: "Meridian Health Systems: One Portal for Nine Clinics",
    slug: "meridian-health-patient-portal",
    excerpt: "A unified, HIPAA-aligned patient portal cut Meridian's call-center volume by 41% across nine clinic locations.",
    coverImage: img("meridian", 0),
    gallery: [img("meridian", 1), img("meridian", 2)],
    author: authorNexus,
    categories: [{ id: "c2", name: "Custom Software", slug: "custom-software" }],
    tags: [{ id: "t9", name: "Healthcare", slug: "healthcare" }],
    status: "published",
    featured: false,
    publishedAt: "2025-06-02T09:00:00.000Z",
    client: "Meridian Health Systems",
    industry: "Healthcare",
    challenge:
      "Patients across Meridian's nine clinics needed three separate logins to book appointments, view lab results, and message their care team — a fragmented experience that drove low patient engagement and a high volume of routine calls to front-desk staff.",
    solution:
      "We built a single patient portal integrated with Meridian's existing EHR via HL7/FHIR, giving patients one login for scheduling, records, billing, and secure messaging — architected from day one around HIPAA technical safeguards, encryption at rest, and full audit logging.",
    results: [
      { label: "Call-center volume reduction", value: "41%", improvement: "within six months of launch" },
      { label: "Patient portal adoption", value: "73%", improvement: "of active patients" },
      { label: "Average scheduling time", value: "90 sec", improvement: "down from 8+ minute phone calls" },
    ],
    techStack: ["Next.js", "TypeScript", "FHIR", "MongoDB", "AWS"],
    timeline: "20 weeks across a phased, clinic-by-clinic rollout",
    relatedPortfolioSlug: "meridian-patient-portal",
  },
  {
    kind: "case_study",
    id: "cs6",
    title: "Harborline Retail: Replacing Four Spreadsheets with One Operations Dashboard",
    slug: "harborline-retail-commerce-os",
    excerpt: "A real-time inventory and forecasting dashboard cut Harborline's stockout incidents by more than half.",
    coverImage: img("harborline", 0),
    gallery: [img("harborline", 1), img("harborline", 2)],
    author: authorNexus,
    categories: [{ id: "c4", name: "Dashboard Development", slug: "dashboard-development" }],
    tags: [{ id: "t11", name: "Retail", slug: "retail" }],
    status: "published",
    featured: false,
    publishedAt: "2025-04-01T09:00:00.000Z",
    client: "Harborline Retail",
    industry: "E-commerce & Retail",
    challenge:
      "Harborline's finance and merchandising teams reconciled inventory levels, sales performance, and reorder points across four separate spreadsheets every week — a slow, error-prone process that led to costly stockouts during peak seasons.",
    solution:
      "We built Harborline Commerce OS, a real-time operations dashboard that pipes point-of-sale, inventory, and supplier data into one system, with a demand-forecasting model recommending reorder quantities per store per SKU — eliminating the manual reconciliation process entirely.",
    results: [
      { label: "Spreadsheets eliminated", value: "4 → 0", improvement: "fully consolidated" },
      { label: "Stockout incidents", value: "-54%", improvement: "year-over-year" },
      { label: "Weekly reconciliation time", value: "6 hrs → 15 min", improvement: "per store region" },
    ],
    techStack: ["Next.js", "TypeScript", "Python", "Prophet", "MongoDB"],
    timeline: "18 weeks including a full peak-season stress test",
    testimonial: {
      quote:
        "The dashboard they built replaced four separate spreadsheets our finance team was reconciling by hand every week. It just works now.",
      authorName: "Laura Fitzgerald",
      authorTitle: "CFO, Harborline Retail",
    },
    relatedPortfolioSlug: "harborline-commerce-os",
  },
];
