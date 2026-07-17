import "server-only";
import { jobs } from "@/lib/data/careers";
import type { Job } from "@/types/careers";

export async function getOpenJobs(): Promise<Job[]> {
  return jobs.filter((j) => j.status === "open");
}

export async function getJobBySlug(slug: string): Promise<Job | null> {
  return jobs.find((j) => j.slug === slug) ?? null;
}

export async function getDepartments(): Promise<string[]> {
  const open = await getOpenJobs();
  return Array.from(new Set(open.map((j) => j.department))).sort();
}
