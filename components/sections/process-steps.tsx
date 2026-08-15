"use client";
import { motion } from "framer-motion";
import { Search, PenTool, Code2, Rocket, LineChart } from "lucide-react";
import { staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";

const steps = [
  { icon: Search, title: "Discovery", description: "We map the problem, the data, and the definition of success before writing a line of code." },
  { icon: PenTool, title: "Architecture", description: "We design the system — data model, AI approach, and infrastructure — matched to your scale." },
  { icon: Code2, title: "Build", description: "Iterative delivery in scoped sprints, with working software in your hands from week one." },
  { icon: Rocket, title: "Launch", description: "Production deployment with monitoring, evaluation, and rollback plans in place from day one." },
  { icon: LineChart, title: "Iterate", description: "We keep measuring against the outcomes that mattered at kickoff, and tune from there." },
];

export function ProcessSteps() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5"
    >
      {steps.map((step, i) => (
        <motion.div key={step.title} variants={staggerItem} className="card-hover relative flex flex-col gap-3 rounded-xl border border-border bg-card p-6">
          <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <step.icon className="h-5 w-5" />
          </span>
          <h3 className="font-semibold">{step.title}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}
