"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { NAV_LINKS } from "@/lib/constants";
import { staggerContainer, staggerItem } from "@/lib/animations";

export function MobileNav() {
  return (
    <motion.nav variants={staggerContainer} initial="hidden" animate="visible" className="mt-8 flex flex-col gap-1">
      {NAV_LINKS.map((link) => (
        <motion.div key={link.label} variants={staggerItem}>
          <Link href={link.href} className="block rounded-lg px-3 py-3 text-base font-medium hover:bg-secondary">
            {link.label}
          </Link>
          {link.children && (
            <div className="ml-3 flex flex-col border-l border-border pl-3">
              {link.children.map((child) => (
                <Link key={child.href} href={child.href} className="rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground">
                  {child.label}
                </Link>
              ))}
            </div>
          )}
        </motion.div>
      ))}
      <motion.div variants={staggerItem} className="mt-4 px-3">
        <Button asChild className="w-full">
          <Link href="/contact">Let&rsquo;s Talk</Link>
        </Button>
      </motion.div>
    </motion.nav>
  );
}
