export interface Service {
  id: string;
  title: string;
  slug: string;
  category: "AI Development" | "Custom Software" | "Cloud & DevOps";
  icon: string;
  summary: string;
  description: string;
  deliverables: string[];
  order: number;
}

export interface Industry {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description: string;
}
