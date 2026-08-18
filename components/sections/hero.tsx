"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Bot, Database, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { staggerContainer, staggerItem } from "@/lib/animations";

const serviceItems = [
  { icon: Bot, label: "AI Agents" },
  { icon: Database, label: "RAG Systems" },
  { icon: Layers, label: "Custom SaaS" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-mesh">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute right-0 top-24 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="container-nexus grid items-center gap-16 py-24 lg:grid-cols-2 lg:py-32">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start gap-6"
        >
          <motion.span
            variants={staggerItem}
            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card/70 px-4 py-1.5 text-xs font-medium text-foreground shadow-sm backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            AI &amp; Software Engineering Studio
          </motion.span>

          <motion.h1
            variants={staggerItem}
            className="text-balance text-display font-semibold leading-[1.05] tracking-tight text-foreground"
          >
            Software Built to Last.{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Engineered to Scale.
            </span>
          </motion.h1>

          <motion.p
            variants={staggerItem}
            className="max-w-lg text-balance text-body-lg text-muted-foreground"
          >
            Digonto Nexus designs, builds, and operates AI systems and custom
            software — from RAG pipelines to full SaaS platforms — for teams
            who need it to actually work in production.
          </motion.p>

          <motion.div variants={staggerItem} className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/contact">
                Start a Project <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-border bg-card/70 text-foreground hover:bg-card hover:border-primary/40"
            >
              <Link href="/portfolio">See Our Work</Link>
            </Button>
          </motion.div>

          <motion.div
            variants={staggerItem}
            className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            {serviceItems.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-sm font-medium text-foreground">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-card/80 text-primary shadow-sm">
                  <Icon className="h-4 w-4" />
                </span>
                {label}
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          className="relative mx-auto w-full max-w-lg lg:max-w-none"
        >
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
            className="relative aspect-[595/420] w-full"
          >
            <Image
              src="/images/hero-illustration.png"
              alt="Team collaborating around an analytics dashboard and mobile app"
              fill
              priority
              className="object-contain drop-shadow-2xl"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
