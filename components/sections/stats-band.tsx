"use client";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";

const stats = [
  { value: "60+", label: "AI & software engagements delivered" },
  { value: "94%", label: "Average client retention past year one" },
  { value: "3.2x", label: "Average operational efficiency gain" },
  { value: "12", label: "Industries served, from fintech to manufacturing" },
];

export function StatsBand() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="grid gap-8 rounded-2xl border border-border bg-card p-8 sm:grid-cols-2 lg:grid-cols-4 lg:p-12"
    >
      {stats.map((stat) => (
        <motion.div key={stat.label} variants={staggerItem} className="text-center lg:text-left">
          <p className="font-mono text-4xl font-semibold text-primary">{stat.value}</p>
          <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}
