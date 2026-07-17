"use client";
import * as React from "react";
import { motion } from "framer-motion";
import { JobFilterBar } from "@/components/features/careers/job-filter-bar";
import { JobCard } from "@/components/features/careers/job-card";
import { staggerContainer, staggerItem } from "@/lib/animations";
import type { Job } from "@/types/careers";

export function CareersExplorer({ jobs, departments }: { jobs: Job[]; departments: string[] }) {
  const [active, setActive] = React.useState("All");
  const filtered = active === "All" ? jobs : jobs.filter((j) => j.department === active);

  return (
    <div className="flex flex-col gap-8">
      <JobFilterBar departments={departments} active={active} onChange={setActive} />
      <motion.div key={active} variants={staggerContainer} initial="hidden" animate="visible" className="flex flex-col gap-4">
        {filtered.map((job) => (
          <motion.div key={job.id} variants={staggerItem}>
            <JobCard job={job} />
          </motion.div>
        ))}
      </motion.div>
      {filtered.length === 0 && <p className="py-16 text-center text-muted-foreground">No open roles in this department right now.</p>}
    </div>
  );
}
