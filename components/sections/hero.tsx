"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black,transparent)]" />
      <div className="absolute inset-0 -z-10 bg-gradient-mesh opacity-70" />

      <div className="container-nexus flex flex-col items-center gap-8 py-28 text-center lg:py-36">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6"
        >
          <motion.div
            variants={staggerItem}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-medium text-accent backdrop-blur"
          >
            <Sparkles className="h-3.5 w-3.5" />
            AI-native engineering, built for production
          </motion.div>

          <motion.h1
            variants={staggerItem}
            className="max-w-4xl text-balance text-display font-semibold leading-[1.05] tracking-tight"
          >
            Building AI-Powered Software for Modern Businesses
          </motion.h1>

          <motion.p
            variants={staggerItem}
            className="max-w-2xl text-balance text-body-lg text-muted-foreground"
          >
            Digonto Nexus designs, builds, and operates production-grade AI
            systems and custom software — from RAG pipelines to full SaaS
            platforms — for teams who need it to actually work, not just demo
            well.
          </motion.p>

          <motion.div
            variants={staggerItem}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <Button asChild size="lg">
              <Link href="/contact">
                Start a Project <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/portfolio">See Our Work</Link>
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="mt-8 w-full max-w-5xl rounded-2xl border border-border bg-card/60 p-2 shadow-2xl backdrop-blur"
        >
          <div className="relative aspect-video w-full overflow-hidden rounded-xl border bg-gradient-to-br from-primary/10 via-accent/10 to-transparent">
            <Image
              src="/product-dashboard-preview.png"
              alt="Product Dashboard Preview"
              fill
              className="object-cover"
              priority
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
