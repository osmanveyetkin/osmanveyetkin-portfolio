"use client";

import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "framer-motion";

export function SectionDivider({ className }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className={cn("flex flex-col items-center gap-4 py-12", className)}>
      {/* Animated gradient line - outplane style */}
      <motion.div
        className="animated-gradient-line w-full max-w-xs"
        initial={!prefersReducedMotion ? { scaleX: 0 } : undefined}
        whileInView={!prefersReducedMotion ? { scaleX: 1 } : undefined}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
      />
    </div>
  );
}
