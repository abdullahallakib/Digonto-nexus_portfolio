"use client";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { viewportOnce } from "@/lib/animations";

/** Wraps Framer Motion's useInView with project-standard viewport defaults. */
export function useRevealInView() {
  const ref = useRef(null);
  const inView = useInView(ref, viewportOnce);
  return { ref, inView };
}
