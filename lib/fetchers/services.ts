import "server-only";
import { services, serviceCategories } from "@/lib/data/services";
import { industries } from "@/lib/data/industries";
import type { Service } from "@/types/services";

export async function getAllServices(): Promise<Service[]> {
  return [...services].sort((a, b) => a.order - b.order);
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  return services.find((s) => s.slug === slug) ?? null;
}

export async function getServicesByCategory() {
  const grouped: Record<string, Service[]> = {};
  for (const cat of serviceCategories) grouped[cat] = [];
  for (const s of services) grouped[s.category]?.push(s);
  return grouped;
}

export async function getAllIndustries() {
  return industries;
}
