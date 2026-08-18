"use client";
import { motion } from "framer-motion";
import { Bot, ShieldCheck, Users, TrendingUp } from "lucide-react";
import { staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";

const pillars = [
  {
    icon: Bot,
    title: "AI-first, not AI-washed",
    description: "We reach for AI when it moves a real metric — RAG, agents, and automation built to solve a specific business problem, not add a chatbot for its own sake.",
  },
  {
    icon: ShieldCheck,
    title: "Production-first architecture",
    description: "Every system ships with monitoring, evaluation, and rollback plans from day one — built for the team that inherits it in year three, not just the demo.",
  },
  {
    icon: Users,
    title: "Direct access to engineers",
    description: "You work directly with the people building your system — no account layer relaying messages between you and the work.",
  },
  {
    icon: TrendingUp,
    title: "Built for the long term",
    description: "Engagements don't end at launch. We stay on to measure against the outcomes that mattered at kickoff, and tune from there.",
  },
];

export function WhyUs() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
    >
      {pillars.map((pillar) => (
        <motion.div key={pillar.title} variants={staggerItem} className="flex flex-col gap-3 rounded-xl border border-border bg-card p-6">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <pillar.icon className="h-5 w-5" />
          </span>
          <h3 className="font-semibold">{pillar.title}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">{pillar.description}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}
