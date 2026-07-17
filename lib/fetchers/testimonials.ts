import "server-only";
import { testimonials } from "@/lib/data/testimonials";

export async function getFeaturedTestimonials(limit = 6) {
  return testimonials.filter((t) => t.featured).slice(0, limit);
}

export async function getAllTestimonials() {
  return testimonials;
}
