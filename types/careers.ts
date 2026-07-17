export interface Job {
  id: string;
  title: string;
  slug: string;
  department: string;
  location: string;
  employmentType: "full_time" | "part_time" | "contract" | "internship";
  workMode: "remote" | "hybrid" | "onsite";
  experienceLevel: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave: string[];
  salaryRange?: { min: number; max: number; currency: string };
  status: "open" | "closed" | "draft";
  postedAt: string;
  closingDate?: string;
}

export interface JobApplicationInput {
  jobId: string;
  applicantName: string;
  applicantEmail: string;
  applicantPhone?: string;
  resumeUrl: string;
  coverLetter?: string;
  portfolioLinks?: string[];
}
