"use client";
import * as React from "react";
import { motion } from "framer-motion";
import { PortfolioFilterBar } from "@/components/features/portfolio/portfolio-filter-bar";
import { PortfolioCard } from "@/components/features/portfolio/portfolio-card";
import { staggerContainer, staggerItem } from "@/lib/animations";
import type { PortfolioProject } from "@/types/content";

export function PortfolioExplorer({ projects }: { projects: PortfolioProject[] }) {
  const industries = React.useMemo(
    () => Array.from(new Set(projects.map((p) => p.industry).filter(Boolean))) as string[],
    [projects]
  );
  const [active, setActive] = React.useState("All");

  const filtered = active === "All" ? projects : projects.filter((p) => p.industry === active);

  return (
    <div className="flex flex-col gap-8">
      <PortfolioFilterBar industries={industries} active={active} onChange={setActive} />
      <motion.div
        key={active}
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filtered.map((project) => (
          <motion.div key={project.id} variants={staggerItem}>
            <PortfolioCard project={project} />
          </motion.div>
        ))}
      </motion.div>
      {filtered.length === 0 && <p className="py-16 text-center text-muted-foreground">No projects match that filter yet.</p>}
    </div>
  );
}
