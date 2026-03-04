"use client";

import { motion } from "framer-motion";

export function SkillBadge({ skill }: { skill: string }) {
  return (
    <motion.span
      className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-muted-foreground/40 hover:text-foreground cursor-default"
      whileHover={{ scale: 1.05, y: -1 }}
      transition={{ duration: 0.15 }}
    >
      {skill}
    </motion.span>
  );
}
