import { z } from "zod";

export const jobApplicationSchema = z.object({
  jobId: z.string().min(1),
  applicantName: z.string().min(2, "Please enter your full name").max(100),
  applicantEmail: z.string().email("Please enter a valid email address"),
  applicantPhone: z.string().max(30).optional().or(z.literal("")),
  resumeUrl: z.string().url("Please attach your resume"),
  coverLetter: z.string().max(3000).optional().or(z.literal("")),
  portfolioLinks: z.array(z.string().url()).optional(),
  honeypot: z.string().max(0).optional(),
});

export type JobApplicationValues = z.infer<typeof jobApplicationSchema>;
