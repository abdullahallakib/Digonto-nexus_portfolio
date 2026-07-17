import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().min(2, "Please enter your full name").max(100),
  email: z.string().email("Please enter a valid email address"),
  company: z.string().max(150).optional().or(z.literal("")),
  budgetRange: z.string().optional(),
  message: z.string().min(20, "Tell us a bit more — at least 20 characters").max(2000),
  servicesInterested: z.array(z.string()).optional(),
  honeypot: z.string().max(0).optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
