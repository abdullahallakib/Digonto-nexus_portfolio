"use client";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";
import type { CaseStudyMetric } from "@/types/content";

export function CaseStudyMetrics({ results }: { results: CaseStudyMetric[] }) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
    >
      {results.map((r) => (
        <motion.div key={r.label} variants={staggerItem} className="rounded-xl border border-border bg-card p-6 text-center">
          <p className="font-mono text-3xl font-semibold text-primary">{r.value}</p>
          <p className="mt-1.5 text-sm font-medium">{r.label}</p>
          {r.improvement && <p className="mt-0.5 text-xs text-muted-foreground">{r.improvement}</p>}
        </motion.div>
      ))}
    </motion.div>
  );
}
