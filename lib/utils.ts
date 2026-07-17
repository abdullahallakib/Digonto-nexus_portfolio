import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind class names safely, resolving conflicts. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Convert a string into a URL-safe slug. */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Format an ISO date string into a readable display date. */
export function formatDate(iso: string, options?: Intl.DateTimeFormatOptions): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    ...options,
  });
}

/** Estimate reading time in minutes for a block of HTML/plain text. */
export function readingTime(content: string): number {
  const words = content.replace(/<[^>]*>/g, " ").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/** Truncate a string to a maximum length, breaking on a word boundary. */
export function truncate(input: string, maxLength = 160): string {
  if (input.length <= maxLength) return input;
  const clipped = input.slice(0, maxLength);
  return clipped.slice(0, clipped.lastIndexOf(" ")) + "…";
}

/** Format a number range as a currency string, e.g. "$90k – $130k". */
export function formatSalaryRange(min?: number, max?: number, currency = "USD"): string | null {
  if (!min || !max) return null;
  const symbol = currency === "USD" ? "$" : currency + " ";
  const fmt = (n: number) => (n >= 1000 ? `${Math.round(n / 1000)}k` : `${n}`);
  return `${symbol}${fmt(min)} – ${symbol}${fmt(max)}`;
}

/** Human-readable labels for employment type enum values. */
export function employmentTypeLabel(value: string): string {
  const map: Record<string, string> = {
    full_time: "Full-time",
    part_time: "Part-time",
    contract: "Contract",
    internship: "Internship",
  };
  return map[value] ?? value;
}

/** Human-readable labels for work-mode enum values. */
export function workModeLabel(value: string): string {
  const map: Record<string, string> = {
    remote: "Remote",
    hybrid: "Hybrid",
    onsite: "On-site",
  };
  return map[value] ?? value;
}
