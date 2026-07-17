"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/types/services";
import { staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";

export function ServicesGrid({ services, showAll = false }: { services: Service[]; showAll?: boolean }) {
  const list = showAll ? services : services.slice(0, 6);
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
    >
      {list.map((service) => {
        const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[service.icon] ?? Icons.Sparkles;
        return (
          <motion.div key={service.id} variants={staggerItem}>
            <Link
              href={`/services/${service.slug}`}
              className="group flex h-full flex-col gap-4 rounded-xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
              <div>
                <h3 className="text-h4 font-semibold">{service.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{service.summary}</p>
              </div>
            </Link>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
