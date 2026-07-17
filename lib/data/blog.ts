import type { BlogPost } from "@/types/content";

const authors = {
  nusrat: { id: "p2", name: "Nusrat Jahan Prova", slug: "nusrat-jahan-prova", title: "CTO & Principal Architect", avatar: "https://i.pravatar.cc/400?img=45" },
  tanvir: { id: "p3", name: "Tanvir Ahmed Khan", slug: "tanvir-ahmed-khan", title: "Head of AI Engineering", avatar: "https://i.pravatar.cc/400?img=33" },
  farzana: { id: "p4", name: "Farzana Islam Meem", slug: "farzana-islam-meem", title: "Head of Product Design", avatar: "https://i.pravatar.cc/400?img=47" },
  rakib: { id: "p5", name: "Rakib Hasan Emon", slug: "rakib-hasan-emon", title: "Senior Full-Stack Engineer", avatar: "https://i.pravatar.cc/400?img=51" },
};

const cat = (name: string, slug: string) => ({ id: slug, name, slug });
const tag = (name: string, slug: string) => ({ id: slug, name, slug });
const img = (seed: string) => `https://picsum.photos/seed/blog-${seed}/1200/700`;
const p = (t: string) => `<p>${t}</p>`;
const h2 = (t: string) => `<h2>${t}</h2>`;
const ul = (items: string[]) => `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;

export const blogPosts: BlogPost[] = [
  {
    kind: "blog",
    id: "b1",
    title: "How to Decide If Your Product Actually Needs an LLM Feature",
    slug: "does-your-product-need-an-llm-feature",
    excerpt: "Before you add a chat box, ask whether the underlying task is actually a language problem — most aren't.",
    coverImage: img("llm-decision"),
    author: authors.tanvir,
    categories: [cat("AI Development", "ai-development")],
    tags: [tag("LLMs", "llms"), tag("Product Strategy", "product-strategy")],
    status: "published",
    featured: true,
    publishedAt: "2026-06-20T09:00:00.000Z",
    readingTimeMinutes: 6,
    content:
      p("Every product roadmap in 2026 seems to have an 'AI feature' line item. But before committing engineering time to it, it's worth asking a blunter question: is the task you're trying to solve actually a language problem, or does it just look like one because the interface is a chat box?") +
      h2("The three questions we ask first") +
      p("On every engagement, before we write a line of prompt or retrieval code, we walk through three questions with the client team. First: is the input unstructured and does the output require judgment, not just lookup? Second: is there a ground truth you can evaluate against, even an imperfect one? Third: what happens when the model is wrong — is a wrong answer merely inconvenient, or actively harmful to the user?") +
      p("If the task is really a structured lookup — 'what's my account balance,' 'when is my delivery arriving' — a deterministic feature will be faster, cheaper, and more reliable than an LLM wrapped around the same data. We've turned down more 'add AI to X' requests than we've accepted, simply because a well-designed form or dashboard solved the underlying problem better.") +
      h2("Where LLMs genuinely earn their cost") +
      p("The clearest wins we've shipped share a pattern: the input is messy (support tickets, contracts, claims documents), the correct output depends on context that changes case-by-case, and a human was already making a judgment call manually. That's the sweet spot — not replacing judgment, but doing the first pass of it faster, with the human still in the loop for anything ambiguous.") +
      ul([
        "Unstructured input with real variability (documents, freeform text, images)",
        "A task a human is already doing manually, with a defined 'good enough' bar",
        "An acceptable cost of being wrong occasionally, with an escalation path for high-stakes cases",
      ]) +
      p("If your feature idea doesn't clear those bars, it's usually cheaper — and more reliable — to build the deterministic version first, then revisit AI once you understand the shape of the problem from real usage data."),
  },
  {
    kind: "blog",
    id: "b2",
    title: "RAG vs Fine-Tuning: Choosing the Right Approach for Grounded AI",
    slug: "rag-vs-fine-tuning-grounded-ai",
    excerpt: "Two very different tools for the same-sounding problem — here's how we decide which one a project actually needs.",
    coverImage: img("rag-vs-finetune"),
    author: authors.tanvir,
    categories: [cat("AI Development", "ai-development")],
    tags: [tag("RAG", "rag"), tag("Fine-Tuning", "fine-tuning")],
    status: "published",
    featured: true,
    publishedAt: "2026-06-10T09:00:00.000Z",
    readingTimeMinutes: 7,
    content:
      p("Clients frequently arrive asking to 'fine-tune a model on our data' when what they actually need is retrieval-augmented generation — and occasionally the reverse. The two solve different problems, and picking the wrong one wastes months.") +
      h2("What each one is actually good at") +
      p("Fine-tuning changes how a model behaves: its tone, its output format, the way it reasons about a narrow domain. It does not reliably teach a model new facts, and it's a poor fit for content that changes weekly — you'd be retraining constantly. RAG, by contrast, is a retrieval problem: at inference time, you fetch the most relevant chunks of your own content and hand them to the model as context, so answers stay current as your underlying documents change.") +
      h2("Our default: start with RAG") +
      p("For nearly every client engagement involving 'answer questions about our documentation/tickets/product catalog,' we start with RAG — chunking strategy, embedding model choice, hybrid semantic-plus-keyword search, and a re-ranking step tend to matter far more to output quality than swapping the underlying LLM. Fine-tuning enters the picture when we need consistent formatting or domain-specific reasoning patterns that prompting alone can't reliably produce, and even then it's usually layered on top of a RAG pipeline, not instead of one.") +
      ul([
        "Content changes frequently → RAG",
        "You need a very specific output format or reasoning style → fine-tuning, likely alongside RAG",
        "You need citations back to source documents → RAG, close to always",
      ]) +
      p("The honest answer for most teams: you probably need a well-built retrieval pipeline, not a fine-tuned model. Get the retrieval right first — it's cheaper to iterate on and it's usually where the accuracy problem actually lives."),
  },
  {
    kind: "blog",
    id: "b3",
    title: "Designing Guardrails for Autonomous AI Agents",
    slug: "designing-guardrails-for-ai-agents",
    excerpt: "The difference between a useful agent and a liability is almost entirely in the guardrails, not the model.",
    coverImage: img("agent-guardrails"),
    author: authors.tanvir,
    categories: [cat("AI Development", "ai-development")],
    tags: [tag("AI Agents", "ai-agents"), tag("Safety", "safety")],
    status: "published",
    featured: false,
    publishedAt: "2026-05-28T09:00:00.000Z",
    readingTimeMinutes: 6,
    content:
      p("An agent that can call tools and take action across your systems is powerful — and the failure modes are qualitatively different from a chatbot that can only produce text. A bad chatbot answer is embarrassing. A bad agent action can send an email, modify a record, or approve a transaction.") +
      h2("Guardrails we build into every agent") +
      p("Every agent we ship has three layers of protection: a scoped tool interface (the agent can only call the specific functions we've exposed, never arbitrary code), an approval gate for any action above a defined risk threshold, and a complete, queryable audit log of every action taken and every tool call attempted, approved or not.") +
      ul([
        "Scoped, explicit tool definitions — never open-ended code execution",
        "Human-approval checkpoints for irreversible or high-value actions",
        "Full audit logging, including rejected or low-confidence actions",
        "Hard limits on cost and iteration count per task, to prevent runaway loops",
      ]) +
      h2("The approval threshold is a business decision, not a technical one") +
      p("Where exactly to put the human-approval line is something we work out with each client's risk tolerance, not something we default to. A freight document-entry agent can auto-write low-value shipment data with no approval; the same architecture pattern for a claims-payout agent requires sign-off on anything above a small dollar threshold. Same guardrail pattern, different threshold — and that threshold should be revisited as the agent's track record builds trust."),
  },
  {
    kind: "blog",
    id: "b4",
    title: "The Hidden Costs of AI Inference at Scale",
    slug: "hidden-costs-of-ai-inference-at-scale",
    excerpt: "Per-token pricing looks simple until your feature actually ships to every user.",
    coverImage: img("inference-cost"),
    author: authors.nusrat,
    categories: [cat("AI Development", "ai-development")],
    tags: [tag("Cost Optimization", "cost-optimization")],
    status: "published",
    featured: false,
    publishedAt: "2026-05-15T09:00:00.000Z",
    readingTimeMinutes: 5,
    content:
      p("Teams routinely underestimate what an AI feature will cost once it's actually used by their full user base, not a demo audience. Per-request cost estimates from a prototype rarely account for retries, longer-than-expected context windows, and the multiplying effect of agent loops that call a model several times per user action.") +
      h2("Where the estimates usually go wrong") +
      p("The most common miss is counting only the 'happy path' request — one prompt, one response — while production traffic includes retries on rate limits, fallback calls to a second model when the first fails a validation check, and multi-step agent tasks that might call a model five or six times to complete one user-visible action.") +
      ul([
        "Model choice per task, not per product — smaller, cheaper models for classification and routing; larger models reserved for genuinely hard reasoning steps",
        "Aggressive caching of repeated or near-duplicate requests",
        "Hard per-request and per-user cost ceilings enforced in code, not just monitored after the fact",
      ]) +
      p("Cost control is an architecture decision made at design time, not a dashboard you check after launch. We model cost-per-feature during the design phase of every engagement, using the same rigor we'd apply to a latency budget."),
  },
  {
    kind: "blog",
    id: "b5",
    title: "Multi-Tenant Architecture Patterns for B2B SaaS",
    slug: "multi-tenant-architecture-patterns-b2b-saas",
    excerpt: "The data-isolation decisions you make in month one are the hardest ones to undo later.",
    coverImage: img("multi-tenant"),
    author: authors.rakib,
    categories: [cat("Custom Software", "custom-software")],
    tags: [tag("SaaS", "saas"), tag("Architecture", "architecture")],
    status: "published",
    featured: false,
    publishedAt: "2026-05-02T09:00:00.000Z",
    readingTimeMinutes: 7,
    content:
      p("Every SaaS product eventually has to answer the same question: how strictly do you isolate one customer's data from another's? Get it wrong early and it's an expensive rebuild once you have paying enterprise customers asking pointed security-review questions.") +
      h2("Three isolation models, and when we use each") +
      p("Shared collections with a tenant ID field are the simplest to build and are fine for early-stage products with low compliance requirements — as long as every single query is scoped by tenant ID at the middleware layer, not left to individual developers to remember. Database-per-tenant gives you the strongest isolation and the easiest compliance story, at the cost of operational overhead as tenant count grows. A hybrid — shared infrastructure with per-tenant encryption keys — often hits the sweet spot for mid-market SaaS.") +
      ul([
        "Shared collection + tenant ID: fastest to build, requires disciplined query-layer enforcement",
        "Database-per-tenant: strongest isolation, higher operational cost at scale",
        "Shared infra + per-tenant encryption: a middle ground that satisfies most enterprise security reviews",
      ]) +
      p("Whichever model you choose, enforce it at the framework level — a shared data-access layer that makes it structurally impossible to query without a tenant scope — rather than trusting every future engineer to remember the rule.")
  },
  {
    kind: "blog",
    id: "b6",
    title: "A Practical Guide to Evaluating LLM Output Quality",
    slug: "practical-guide-evaluating-llm-output-quality",
    excerpt: "You can't improve what you don't measure — and 'looks good to me' isn't a metric.",
    coverImage: img("llm-eval"),
    author: authors.tanvir,
    categories: [cat("AI Development", "ai-development")],
    tags: [tag("Evaluation", "evaluation")],
    status: "published",
    featured: false,
    publishedAt: "2026-04-18T09:00:00.000Z",
    readingTimeMinutes: 6,
    content:
      p("The single biggest predictor of whether an AI feature improves after launch is whether the team built an evaluation harness before launch. Without one, every change is a guess validated by a few manual spot-checks.") +
      h2("What a minimal evaluation harness needs") +
      p("At minimum, you need a labeled test set representative of real usage (not hand-picked easy cases), a scoring method appropriate to the task — exact match for structured extraction, a rubric-based or model-graded score for open-ended generation — and a way to run that evaluation automatically every time a prompt, model, or retrieval parameter changes.") +
      ul([
        "A test set built from real (or realistic) production inputs, refreshed as edge cases surface",
        "Task-appropriate scoring — don't force a single metric onto every kind of output",
        "Automated evaluation runs wired into your deployment pipeline, not a manual monthly check",
      ]) +
      p("We treat evaluation harnesses as a first-class deliverable on every AI engagement, not an afterthought — it's the only way to know a prompt change actually improved things instead of just feeling better on the five examples you happened to try.")
  },
  {
    kind: "blog",
    id: "b7",
    title: "Why Most AI Chatbot Projects Fail (and How to Avoid It)",
    slug: "why-most-ai-chatbot-projects-fail",
    excerpt: "It's rarely the model's fault. It's almost always a scoping and grounding problem.",
    coverImage: img("chatbot-fail"),
    author: authors.nusrat,
    categories: [cat("AI Development", "ai-development")],
    tags: [tag("Chatbots", "chatbots")],
    status: "published",
    featured: false,
    publishedAt: "2026-04-05T09:00:00.000Z",
    readingTimeMinutes: 5,
    content:
      p("Most failed chatbot launches share the same root cause: the bot was scoped to answer 'anything,' grounded in nothing specific, and shipped with no clear escalation path when it didn't know the answer.") +
      h2("The pattern we see repeatedly") +
      p("A team builds a general-purpose assistant, points it at a vague system prompt, and hopes the model's general knowledge covers the gap. It works fine in the demo, where questions are softballs. In production, users ask about their specific account, their specific order, their specific edge case — and the bot either hallucinates a confident wrong answer or deflects unhelpfully.") +
      ul([
        "Scope the bot to a specific, well-defined set of tasks — not 'general customer support'",
        "Ground every factual claim in retrieved, current source content with citations",
        "Design the 'I don't know, let me get a human' path as carefully as the happy path",
        "Instrument what users actually ask, and expand scope deliberately based on real data",
      ]) +
      p("The bots that work well in production are narrower and more boring than the demo-driven vision usually is — and that's exactly why they work.")
  },
  {
    kind: "blog",
    id: "b8",
    title: "Structuring MongoDB Schemas for Long-Term Maintainability",
    slug: "structuring-mongodb-schemas-long-term-maintainability",
    excerpt: "Schema decisions made in week one determine how painful year three will be.",
    coverImage: img("mongo-schema"),
    author: authors.rakib,
    categories: [cat("Custom Software", "custom-software")],
    tags: [tag("MongoDB", "mongodb"), tag("Database Design", "database-design")],
    status: "published",
    featured: false,
    publishedAt: "2026-03-22T09:00:00.000Z",
    readingTimeMinutes: 6,
    content:
      p("MongoDB's flexibility is exactly what makes it easy to design a schema you'll regret. Without the structural guardrails a relational database enforces, discipline has to come from your own conventions.") +
      h2("Patterns we default to") +
      p("Discriminators are underused and extremely valuable when several document types share most of their fields — content types like blog posts, case studies, and portfolio projects, for instance, share far more than they differ, and a discriminator pattern means one API, one admin UI, one set of indexes instead of three parallel systems.") +
      ul([
        "Use discriminators for content types that share a common shape, rather than duplicating collections",
        "Define compound indexes for your actual query patterns up front, not after a slow-query alert",
        "Keep embedded arrays bounded — unbounded arrays (like comments) belong in their own collection",
        "Version your schema changes deliberately, with migration scripts, not ad hoc field renames",
      ]) +
      p("The teams that struggle with MongoDB at scale usually aren't struggling with MongoDB — they're struggling with a schema that grew organically without anyone stepping back to ask what the query patterns would actually look like in year two.")
  },
  {
    kind: "blog",
    id: "b9",
    title: "Building Human-in-the-Loop Review Queues That Don't Slow You Down",
    slug: "human-in-the-loop-review-queues",
    excerpt: "A safety mechanism that nobody uses because it's tedious isn't actually a safety mechanism.",
    coverImage: img("review-queue"),
    author: authors.farzana,
    categories: [cat("AI Development", "ai-development")],
    tags: [tag("Human-in-the-Loop", "human-in-the-loop"), tag("UX", "ux")],
    status: "published",
    featured: false,
    publishedAt: "2026-03-10T09:00:00.000Z",
    readingTimeMinutes: 5,
    content:
      p("Every AI system with real consequences needs a human review step for low-confidence decisions. The design challenge nobody talks about enough: if that review queue is tedious, reviewers will rubber-stamp it just to clear the backlog — which defeats the entire purpose.") +
      h2("What makes a review queue actually get used properly") +
      p("The interfaces that work show the reviewer exactly what the model saw, exactly why it flagged the item (which fields, which confidence score, which comparable cases), and let them approve, reject, or edit in as few clicks as possible. The worst queues we've inherited from other teams show a wall of raw JSON and expect the reviewer to reconstruct context from scratch each time.") +
      ul([
        "Surface the model's reasoning and confidence score directly, not just the raw output",
        "Pre-fill an editable version of the model's suggestion rather than a blank form",
        "Track reviewer override rate per model version — a rising override rate is an early warning signal",
        "Design for the median case to take seconds, reserving longer review for genuinely ambiguous items",
      ]) +
      p("A review queue is a UX problem wearing an AI-safety costume. Treat it with the same design rigor you'd give any other high-frequency internal tool.")
  },
  {
    kind: "blog",
    id: "b10",
    title: "SOC 2 Readiness: What Engineering Teams Need to Know",
    slug: "soc-2-readiness-for-engineering-teams",
    excerpt: "Compliance isn't a document you write after the fact — it's an architecture decision.",
    coverImage: img("soc2"),
    author: authors.nusrat,
    categories: [cat("Cloud & DevOps", "cloud-devops")],
    tags: [tag("Security", "security"), tag("Compliance", "compliance")],
    status: "published",
    featured: false,
    publishedAt: "2026-02-25T09:00:00.000Z",
    readingTimeMinutes: 6,
    content:
      p("SOC 2 audits evaluate whether your controls match your documentation — which means the easiest path to a clean audit is architecture that makes the right behavior the only behavior, not a policy document nobody follows day to day.") +
      h2("The controls that matter most for engineering teams") +
      p("Role-based access control enforced in code (not just documented as a policy), comprehensive audit logging on anything touching customer data, encryption at rest and in transit as a default rather than an opt-in, and a documented, tested incident-response process are the four areas auditors probe hardest — and the four areas that are genuinely painful to retrofit after the fact.") +
      ul([
        "RBAC enforced structurally, not just documented",
        "Audit logs for every read/write on sensitive data, retained per your policy window",
        "Encryption at rest and in transit, by default, everywhere",
        "A tested (not just written) incident response runbook",
      ]) +
      p("We build every enterprise engagement with these controls from day one, regardless of whether a SOC 2 audit is on the immediate roadmap — retrofitting them later is always more expensive than building them in from the start.")
  },
  {
    kind: "blog",
    id: "b11",
    title: "The Case for Provider-Agnostic LLM Architecture",
    slug: "provider-agnostic-llm-architecture",
    excerpt: "Model providers change fast. Your architecture shouldn't have to change with every announcement.",
    coverImage: img("provider-agnostic"),
    author: authors.tanvir,
    categories: [cat("AI Development", "ai-development")],
    tags: [tag("LLMs", "llms"), tag("Architecture", "architecture")],
    status: "published",
    featured: false,
    publishedAt: "2026-02-12T09:00:00.000Z",
    readingTimeMinutes: 5,
    content:
      p("Every few months brings a new flagship model with better benchmarks and a different price point. Teams that hard-wire a single provider's SDK throughout their codebase pay for that convenience later, every time they want to test or switch.") +
      h2("What provider-agnostic actually means in practice") +
      p("It doesn't mean building your own abstraction layer for its own sake — it means isolating provider-specific request/response shapes behind a thin internal interface, so swapping a model for an evaluation or a cost optimization is a config change, not a rewrite across a dozen files.") +
      ul([
        "One internal interface for completions, regardless of underlying provider",
        "Provider-specific prompt formatting isolated to a single adapter layer",
        "Evaluation harness that can run the same test set against multiple providers side by side",
      ]) +
      p("This isn't about chasing every new release — it's about not being locked out of a genuinely better or cheaper option a year from now because switching costs are too high.")
  },
  {
    kind: "blog",
    id: "b12",
    title: "Vector Databases 101: Choosing the Right Retrieval Stack",
    slug: "vector-databases-101-choosing-retrieval-stack",
    excerpt: "The vector database matters less than the chunking and re-ranking strategy around it.",
    coverImage: img("vector-db"),
    author: authors.tanvir,
    categories: [cat("AI Development", "ai-development")],
    tags: [tag("RAG", "rag"), tag("Vector Databases", "vector-databases")],
    status: "published",
    featured: false,
    publishedAt: "2026-01-28T09:00:00.000Z",
    readingTimeMinutes: 6,
    content:
      p("Teams building their first RAG pipeline often spend their initial planning meetings debating which vector database to use, when the bigger lever for output quality sits elsewhere: how the source content gets chunked, and whether there's a re-ranking step after the initial retrieval.") +
      h2("What actually moves the needle") +
      p("Chunk size and overlap determine whether the retrieved context actually contains the full answer, or a fragment missing crucial detail. Hybrid search — combining semantic similarity with traditional keyword matching — consistently outperforms semantic-only retrieval on real-world content with proper nouns, product names, and specific figures. A re-ranking step after initial retrieval, even a lightweight one, reliably improves the relevance of what actually gets passed to the model.") +
      ul([
        "Tune chunk size to your content's structure, not a default value",
        "Use hybrid (semantic + keyword) search, not semantic-only",
        "Add a re-ranking step before final context assembly",
        "Pick a vector database based on operational fit (managed vs. self-hosted, existing infra) — most production-grade options perform similarly at moderate scale",
      ]) +
      p("Get the retrieval pipeline right and most vector database choices become an infrastructure decision, not an accuracy one.")
  },
  {
    kind: "blog",
    id: "b13",
    title: "From Prototype to Production: A SaaS Launch Checklist",
    slug: "prototype-to-production-saas-launch-checklist",
    excerpt: "The gap between 'it works on my machine' and 'ready for a paying enterprise customer' is bigger than it looks.",
    coverImage: img("saas-checklist"),
    author: authors.rakib,
    categories: [cat("Custom Software", "custom-software")],
    tags: [tag("SaaS", "saas"), tag("Launch", "launch")],
    status: "published",
    featured: false,
    publishedAt: "2026-01-14T09:00:00.000Z",
    readingTimeMinutes: 7,
    content:
      p("We've taken enough SaaS prototypes across the production line to know the checklist rarely changes, even though every product looks different on the surface.") +
      h2("The non-negotiables before your first enterprise customer") +
      ul([
        "Multi-tenant data isolation enforced at the query layer, verified with tests, not just code review",
        "Role-based access control with at least an admin/member distinction per organization",
        "Billing and metering wired to your actual pricing model, including failed-payment recovery",
        "Audit logging on sensitive actions, even if no customer has asked for it yet",
        "A status page and incident communication plan, however lightweight",
        "Backup and restore tested end-to-end, not just configured",
      ]) +
      h2("What usually gets skipped, and shouldn't") +
      p("Failed-payment recovery (dunning) and audit logging are the two most commonly skipped items on early launches — and the two most likely to surface as urgent problems the moment you land a real enterprise customer whose security team actually reads your architecture doc.") +
      p("None of this needs to be built perfectly on day one. It needs to exist, tested, before the first customer whose trust you can't afford to lose.")
  },
  {
    kind: "blog",
    id: "b14",
    title: "Reducing Support Ticket Volume with Grounded AI Assistants",
    slug: "reducing-support-tickets-grounded-ai-assistants",
    excerpt: "Deflection only works if the assistant is honest about what it doesn't know.",
    coverImage: img("support-deflection"),
    author: authors.tanvir,
    categories: [cat("AI Development", "ai-development")],
    tags: [tag("Customer Support", "customer-support"), tag("RAG", "rag")],
    status: "published",
    featured: false,
    publishedAt: "2025-12-20T09:00:00.000Z",
    readingTimeMinutes: 5,
    content:
      p("Support deflection tools get a bad reputation because early versions optimized for one metric — deflection rate — at the cost of customer trust, confidently answering questions they had no business answering.") +
      h2("What we optimize for instead") +
      p("Deflection rate matters, but only alongside resolution accuracy and honest escalation. A bot that deflects 60% of tickets by giving wrong answers half the time is worse for the business than one that deflects 40% correctly and escalates the rest cleanly, with full context, to a human agent.") +
      ul([
        "Ground every answer in current source documentation with visible citations",
        "Track resolution accuracy on escalated tickets separately from raw deflection rate",
        "Pass full conversation context to the human agent on escalation — no re-explaining from scratch",
        "Continuously surface top unanswered questions back to the content team",
      ]) +
      p("The support teams that see lasting gains treat the assistant as a continuously improving system fed by real usage data, not a one-time deployment.")
  },
  {
    kind: "blog",
    id: "b15",
    title: "Workflow Automation: Where AI Judgment Beats Deterministic Rules",
    slug: "ai-judgment-vs-deterministic-rules-automation",
    excerpt: "The best automations mix both — knowing which parts need which is the actual skill.",
    coverImage: img("workflow-automation"),
    author: authors.nusrat,
    categories: [cat("AI Development", "ai-development")],
    tags: [tag("Workflow Automation", "workflow-automation")],
    status: "published",
    featured: false,
    publishedAt: "2025-12-05T09:00:00.000Z",
    readingTimeMinutes: 5,
    content:
      p("A common mistake in automation projects is treating 'AI' and 'rules-based logic' as competing approaches, when the best systems combine both deliberately — deterministic rules for anything with a clear, unambiguous answer, and model-based judgment reserved for genuinely ambiguous cases.") +
      h2("A simple test we apply") +
      p("If a rule can be written in a sentence that covers every case correctly, write the rule — it will be faster, cheaper, and more predictable than a model call. Reserve AI judgment for steps where the 'correct' answer genuinely depends on context that a fixed rule can't capture — reading a freeform note, assessing severity from a photo, judging whether two records refer to the same entity.") +
      ul([
        "Deterministic rules for clear-cut classification and routing",
        "AI judgment for unstructured input and genuinely ambiguous decisions",
        "A logged handoff point between the two, so you can audit which path a case took",
      ]) +
      p("Automations that lean entirely on AI for tasks a simple rule would solve are usually slower, more expensive, and less predictable than they need to be — and that's a common, avoidable mistake.")
  },
  {
    kind: "blog",
    id: "b16",
    title: "Next.js App Router in Production: Lessons from Real Client Launches",
    slug: "nextjs-app-router-production-lessons",
    excerpt: "Server components change more about your architecture than most teams expect going in.",
    coverImage: img("nextjs-lessons"),
    author: authors.rakib,
    categories: [cat("Custom Software", "custom-software")],
    tags: [tag("Next.js", "nextjs"), tag("Engineering", "engineering")],
    status: "published",
    featured: false,
    publishedAt: "2025-11-20T09:00:00.000Z",
    readingTimeMinutes: 6,
    content:
      p("The App Router's server-components-by-default model is a genuine architectural shift, not just a new file-naming convention — and teams migrating from the Pages Router underestimate how much it changes data-fetching patterns.") +
      h2("What consistently trips teams up") +
      p("The most common mistake we see is over-using 'use client' out of habit, pushing data fetching back to the client and losing the streaming and caching benefits server components provide by default. The second is not planning cache invalidation (revalidateTag/revalidatePath) as a first-class part of the architecture, leading to stale content bugs discovered in production.") +
      ul([
        "Default to server components; add 'use client' only where interactivity genuinely requires it",
        "Design your cache tags and revalidation triggers before writing the mutation endpoints that need them",
        "Use Suspense boundaries deliberately around genuinely slow data, not everywhere by default",
        "Keep Mongoose (and other Node-only libraries) out of any code path that could run on the Edge runtime",
      ]) +
      p("Teams that treat the App Router as 'the same app with a new folder structure' end up fighting the framework. Teams that rethink their data-fetching model around it tend to ship faster, more cacheable applications.")
  },
  {
    kind: "blog",
    id: "b17",
    title: "Designing Dashboards People Actually Use Every Day",
    slug: "designing-dashboards-people-use-every-day",
    excerpt: "The dashboards that get abandoned all make the same mistake: they show everything and prioritize nothing.",
    coverImage: img("dashboards"),
    author: authors.farzana,
    categories: [cat("Custom Software", "custom-software")],
    tags: [tag("Dashboards", "dashboards"), tag("UX", "ux")],
    status: "published",
    featured: false,
    publishedAt: "2025-11-08T09:00:00.000Z",
    readingTimeMinutes: 5,
    content:
      p("A dashboard opened once a quarter for a board meeting has completely different design requirements than one opened forty times a day by an operations team. Most failed internal dashboards were designed like the former and used like the latter.") +
      h2("What daily-use dashboards need that reporting dashboards don't") +
      p("Speed matters more than completeness — every additional second of load time is a daily-use dashboard's biggest enemy. The most important number needs to be visible without scrolling or clicking, and filters used repeatedly need to be saved, not re-configured each session.") +
      ul([
        "Sub-second load times for the default view — cache aggressively",
        "The single most decision-relevant metric above the fold, always",
        "Saved filters and views per user, not just per dashboard",
        "Clear visual distinction between 'needs your attention now' and 'informational'",
      ]) +
      p("We test daily-use dashboards by asking the actual future user to find one specific number under time pressure, not by admiring the polish in a design review — that's the real usability bar.")
  },
  {
    kind: "blog",
    id: "b18",
    title: "The Economics of AI Agents: Cost, Latency, and ROI",
    slug: "economics-of-ai-agents-cost-latency-roi",
    excerpt: "An agent that saves an hour of manual work but costs more than an hour of labor per run isn't a win.",
    coverImage: img("agent-economics"),
    author: authors.nusrat,
    categories: [cat("AI Development", "ai-development")],
    tags: [tag("AI Agents", "ai-agents"), tag("ROI", "roi")],
    status: "published",
    featured: false,
    publishedAt: "2025-10-25T09:00:00.000Z",
    readingTimeMinutes: 6,
    content:
      p("It's easy to get excited about what an agent can technically do and lose track of whether it's actually cheaper than the process it's replacing, once you account for every model call in a multi-step task.") +
      h2("The math we run before building any agent") +
      p("Multi-step agents often call a model several times per completed task — once to plan, once or more to execute each tool call, once to verify the result. We model the fully-loaded cost per completed task against the fully-loaded cost of the manual process it replaces, including the human review time for escalations, before recommending an agent-based approach over a simpler automation.") +
      ul([
        "Estimate model calls per completed task realistically, including retries and verification steps",
        "Include human review/escalation time in the 'cost of the agent,' not just inference cost",
        "Compare against the fully-loaded cost of the current manual process, not just the visible labor cost",
        "Set a maximum cost-per-task ceiling in code, not just as a monitoring alert",
      ]) +
      p("The best agent projects we've shipped have a clear, favorable cost comparison before a line of code is written — the technology should follow the economics, not the other way around.")
  },
  {
    kind: "blog",
    id: "b19",
    title: "Data Residency and Compliance for AI Systems in Regulated Industries",
    slug: "data-residency-compliance-ai-regulated-industries",
    excerpt: "Where your data goes matters as much as what the model does with it.",
    coverImage: img("data-residency"),
    author: authors.nusrat,
    categories: [cat("Cloud & DevOps", "cloud-devops")],
    tags: [tag("Compliance", "compliance"), tag("Healthcare", "healthcare")],
    status: "published",
    featured: false,
    publishedAt: "2025-10-10T09:00:00.000Z",
    readingTimeMinutes: 6,
    content:
      p("Healthcare, financial services, and legal clients ask a version of the same question early in every AI engagement: does our data leave our infrastructure, and if so, where does it go and who can see it?") +
      h2("Decisions that need to be made explicitly, not assumed") +
      p("Whether a model provider retains input data for training, whether inference happens in a specific geographic region, and whether an on-premises or private-cloud deployment is required instead of a shared API endpoint are all decisions that need to be made explicitly with the client's compliance and legal teams before architecture begins — not discovered during a security review after launch.") +
      ul([
        "Confirm the model provider's data-retention and training-usage policy in writing",
        "Verify inference region matches data residency requirements",
        "Evaluate private/dedicated deployment options for the most sensitive workloads",
        "Document the full data flow for the client's compliance and legal review, before go-live",
      ]) +
      p("None of this is exotic — it's a standard part of scoping any AI engagement in a regulated industry, and skipping it is the single most common reason we've seen an AI project get shelved after a late-stage legal review.")
  },
  {
    kind: "blog",
    id: "b20",
    title: "How We Structure Discovery for AI Engagements",
    slug: "how-we-structure-discovery-for-ai-engagements",
    excerpt: "The two weeks before we write any code determine whether the following twelve go smoothly.",
    coverImage: img("discovery"),
    author: authors.tanvir,
    categories: [cat("AI Development", "ai-development")],
    tags: [tag("Process", "process")],
    status: "published",
    featured: false,
    publishedAt: "2025-09-18T09:00:00.000Z",
    readingTimeMinutes: 5,
    content:
      p("Clients sometimes expect discovery to be a formality before the 'real work' starts. In our experience, discovery is where the real work of an AI engagement actually happens — everything after it is execution.") +
      h2("What a good discovery phase produces") +
      p("By the end of discovery, we have a concrete definition of what 'good enough' looks like for the AI system's output, a labeled sample of real data to prototype against, an agreed cost and latency budget, and a clear answer to what happens when the system is wrong. Any engagement that skips straight to building without these tends to discover expensive surprises mid-project instead.") +
      ul([
        "A concrete, example-based definition of acceptable output quality",
        "Real (or realistic) sample data, not synthetic placeholders, to prototype against",
        "An agreed cost-per-request and latency budget before architecture decisions are locked in",
        "A defined escalation path for low-confidence or incorrect outputs",
      ]) +
      p("Two weeks of rigorous discovery routinely saves months of rework later — it's the highest-leverage phase of any engagement we run, and we protect it accordingly even under timeline pressure.")
  },
];
