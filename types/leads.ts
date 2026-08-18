export type LeadType = "contact" | "quote_request" | "newsletter";

export interface LeadInput {
  type: LeadType;
  name?: string;
  email: string;
  company?: string;
  phone?: string;
  message?: string;
  budgetRange?: string;
  servicesInterested?: string[];
  utm?: { source?: string; medium?: string; campaign?: string };
}


