"use client";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { staggerContainer, staggerItem } from "@/lib/animations";

export function Hero() {
  const dashboardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: dashboardRef,
    offset: ["start 95%", "start 40%"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 55,
    damping: 20,
    mass: 0.6,
  });
  const dashboardY = useTransform(smoothProgress, [0, 1], [110, 0]);
  const dashboardRotateY = useTransform(smoothProgress, [0, 1], [26, 0]);

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-30 overflow-hidden">
        <Image
          src="/images/hero-bg.png"
          alt=""
          fill
          aria-hidden
          className="object-cover opacity-[0.16] [mask-image:radial-gradient(ellipse_55%_45%_at_50%_28%,transparent_10%,black_90%)] dark:opacity-[0.09]"
        />
      </div>
      <div className="absolute inset-0 -z-20 bg-background/60" />
      <div className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black,transparent)]" />
      <div className="absolute inset-0 -z-10 bg-gradient-mesh opacity-70" />

      <div className="container-nexus flex flex-col items-center gap-8 py-28 text-center lg:py-36">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6"
        >
          <motion.h1
            variants={staggerItem}
            className="max-w-4xl text-balance text-display font-semibold leading-[1.05] tracking-tight"
          >
            Software Built to Last.{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Engineered to Scale.
            </span>
          </motion.h1>

          <motion.p
            variants={staggerItem}
            className="max-w-2xl text-balance text-body-lg text-muted-foreground"
          >
            Digonto Nexus designs, builds, and operates AI systems and custom
            software — from RAG pipelines to full SaaS platforms — for teams
            who need it to actually work in production, not just demo well.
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

        <div ref={dashboardRef} className="perspective-dashboard relative mt-8 w-full max-w-5xl">
          <motion.div
            style={{
              y: dashboardY,
              rotateY: dashboardRotateY,
              transformStyle: "preserve-3d",
            }}
            className="relative"
          >
            <div className="absolute inset-x-8 -top-4 -z-10 h-24 rounded-full bg-primary/20 blur-3xl" />
            <div className="rounded-2xl border border-border bg-card/60 p-2 shadow-2xl shadow-primary/10 backdrop-blur">
              <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border/60 bg-gradient-to-br from-primary/10 via-accent/10 to-transparent">
                <Image
                  src="/product-dashboard-preview.png"
                  alt="Product Dashboard Preview"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
