import type { PersonSummary } from "@/types/content";

export interface TeamMember extends PersonSummary {
  roles: ("team_member" | "author" | "staff")[];
}

export const team: TeamMember[] = [
  {
    id: "p1",
    name: "Arif Rahman Chowdhury",
    slug: "arif-rahman-chowdhury",
    title: "Founder & CEO",
    avatar: "https://i.pravatar.cc/400?img=12",
    bio: "Arif founded Digonto Nexus to help mid-market and enterprise teams ship AI systems that hold up in production, not just in demos. Previously led engineering teams building data infrastructure at scale.",
    roles: ["team_member", "staff"],
    socialLinks: { linkedin: "https://linkedin.com", github: "https://github.com" },
  },
  {
    id: "p2",
    name: "Nusrat Jahan Prova",
    slug: "nusrat-jahan-prova",
    title: "CTO & Principal Architect",
    avatar: "https://i.pravatar.cc/400?img=45",
    bio: "Nusrat leads technical architecture across every engagement, with a focus on systems that are as maintainable in year five as they are on launch day.",
    roles: ["team_member", "staff", "author"],
    socialLinks: { linkedin: "https://linkedin.com", github: "https://github.com" },
  },
  {
    id: "p3",
    name: "Tanvir Ahmed Khan",
    slug: "tanvir-ahmed-khan",
    title: "Head of AI Engineering",
    avatar: "https://i.pravatar.cc/400?img=33",
    bio: "Tanvir designs the retrieval, evaluation, and agent architectures behind our AI engagements, with a research background in applied machine learning.",
    roles: ["team_member", "staff", "author"],
    socialLinks: { linkedin: "https://linkedin.com" },
  },
  {
    id: "p4",
    name: "Farzana Islam Meem",
    slug: "farzana-islam-meem",
    title: "Head of Product Design",
    avatar: "https://i.pravatar.cc/400?img=47",
    bio: "Farzana leads design across the studio, translating complex technical systems into interfaces that stay out of the user's way.",
    roles: ["team_member", "staff", "author"],
    socialLinks: { linkedin: "https://linkedin.com" },
  },
  {
    id: "p5",
    name: "Rakib Hasan Emon",
    slug: "rakib-hasan-emon",
    title: "Senior Full-Stack Engineer",
    avatar: "https://i.pravatar.cc/400?img=51",
    bio: "Rakib builds the full-stack systems behind our client platforms, from data modeling through production deployment.",
    roles: ["team_member", "staff", "author"],
  },
  {
    id: "p6",
    name: "Sadia Afrin Nova",
    slug: "sadia-afrin-nova",
    title: "DevOps Lead",
    avatar: "https://i.pravatar.cc/400?img=44",
    bio: "Sadia owns infrastructure and delivery pipelines across client engagements, keeping deploys boring and systems observable.",
    roles: ["team_member", "staff"],
  },
  {
    id: "p7",
    name: "Mahin Sarkar",
    slug: "mahin-sarkar",
    title: "Engagement Director",
    avatar: "https://i.pravatar.cc/400?img=14",
    bio: "Mahin partners with clients from discovery through delivery, keeping every engagement anchored to measurable business outcomes.",
    roles: ["team_member", "staff"],
  },
  {
    id: "p8",
    name: "Ishrat Zahan Trisha",
    slug: "ishrat-zahan-trisha",
    title: "Talent & Culture Lead",
    avatar: "https://i.pravatar.cc/400?img=48",
    bio: "Ishrat runs hiring and team growth at Digonto Nexus, building a culture engineers choose to stay in.",
    roles: ["team_member", "staff"],
  },
];
