"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

/**
 * A glassy card that slides + fades in on scroll, floats gently forever,
 * and lifts slightly on hover. Positioning is handled by the parent wrapper
 * so this component owns its transform entirely.
 */
export function FloatingCard({
  delay = 0,
  className,
  children,
}: {
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 48, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: "easeOut", delay }}
    >
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay }}
        whileHover={{ scale: 1.03 }}
        className={cn(
          "rounded-2xl border border-slate-200/70 bg-white/80 p-4 shadow-xl shadow-purple-500/5 backdrop-blur-xl transition-shadow hover:shadow-2xl hover:shadow-purple-500/10",
          className,
        )}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
