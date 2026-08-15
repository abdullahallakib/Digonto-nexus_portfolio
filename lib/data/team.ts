import type { PersonSummary } from "@/types/content";

export interface TeamMember extends PersonSummary {
  roles: ("team_member" | "author" | "staff")[];
  showOnAboutPage?: boolean;
}

export const team: TeamMember[] = [
  {
    id: "p1",
    name: "Md. Abdullah",
    slug: "md-abdullah",
    title: "Co-Founder & Lead Software Engineer, AI & Systems",
    avatar: "/images/team/md-abdullah.jpeg",
    bio: "Abdullah leads software architecture, AI integration, system development, and technical direction at Digonto Nexus.",
    roles: ["team_member", "staff"],
  },
  {
    id: "p2",
    name: "Md. Mahfuz",
    slug: "md-mahfuz",
    title: "Co-Founder & Full-Stack Software Engineer, Product & Solutions",
    avatar: "/images/team/md-mahfuz.jpeg",
    bio: "Mahfuz builds scalable full-stack solutions and leads product development and technical implementation.",
    roles: ["team_member", "staff"],
  },
  {
    id: "p3",
    name: "Md. Mishkat",
    slug: "md-mishkat",
    title: "Supportive Software Engineer",
    bio: "Mishkat supports development, testing, debugging, and project implementation.",
    roles: ["team_member", "staff"],
  },
  {
    id: "p4",
    name: "Md. Rakib",
    slug: "md-rakib",
    title: "Marketing",
    bio: "Rakib supports marketing, brand growth, client outreach, and digital promotion.",
    roles: ["team_member", "staff"],
  },
];
