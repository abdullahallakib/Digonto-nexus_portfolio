import "server-only";
import { team } from "@/lib/data/team";

export async function getAboutPageTeam() {
  return team.filter((t) => t.showOnAboutPage !== false).sort((a, b) => a.name.localeCompare(b.name));
}

export async function getPersonBySlug(slug: string) {
  return team.find((t) => t.slug === slug) ?? null;
}
