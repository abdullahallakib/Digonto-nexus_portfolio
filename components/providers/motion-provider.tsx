"use client";
import * as React from "react";
import { MotionConfig } from "framer-motion";
import { easeOut } from "@/lib/animations";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.25, ease: easeOut }}>
      {children}
    </MotionConfig>
  );
}
