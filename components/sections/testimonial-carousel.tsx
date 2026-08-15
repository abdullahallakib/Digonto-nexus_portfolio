"use client";
import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import type { Testimonial } from "@/types/testimonials";

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function TestimonialCarousel({ testimonials }: { testimonials: Testimonial[] }) {
  const [index, setIndex] = React.useState(0);
  const current = testimonials[index];
  if (!current) return null;

  const next = () => setIndex((i) => (i + 1) % testimonials.length);
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const meta = [current.authorTitle, current.authorCompany].filter(Boolean).join(", ");

  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 text-center">
      <Quote className="h-10 w-10 text-primary/30" />
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col items-center gap-6"
        >
          <p className="text-balance text-lg font-medium leading-relaxed sm:text-xl">&ldquo;{current.quote}&rdquo;</p>
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src={current.authorAvatar} alt={current.authorName} />
              <AvatarFallback>{initials(current.authorName)}</AvatarFallback>
            </Avatar>
            <div className="text-left">
              <p className="text-sm font-semibold">{current.authorName}</p>
              {meta && <p className="text-xs text-muted-foreground">{meta}</p>}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
      <div className="flex items-center gap-3">
        <Button variant="outline" size="icon" onClick={prev} aria-label="Previous testimonial">
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <div className="flex gap-1.5">
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              onClick={() => setIndex(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${i === index ? "w-6 bg-primary" : "w-1.5 bg-border"}`}
            />
          ))}
        </div>
        <Button variant="outline" size="icon" onClick={next} aria-label="Next testimonial">
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
