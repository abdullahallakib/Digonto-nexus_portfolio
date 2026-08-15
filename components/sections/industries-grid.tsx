"use client";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import type { Industry } from "@/types/services";
import { staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";

export function IndustriesGrid({ industries }: { industries: Industry[] }) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
    >
      {industries.map((industry) => {
        const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[industry.icon] ?? Icons.Building2;
        return (
          <motion.div
            key={industry.id}
            variants={staggerItem}
            className="card-hover flex flex-col gap-3 rounded-xl border border-border bg-card p-6"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
              <Icon className="h-5 w-5" />
            </span>
            <h3 className="font-semibold">{industry.name}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{industry.description}</p>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
