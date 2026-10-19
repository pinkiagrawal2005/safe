import { motion } from "framer-motion";
import { landingContent } from "@/content/landing";
import { FloatingCard } from "./floating-card";

const BARS = [10, 20, 32, 18, 26, 38, 22, 14, 28, 18, 12, 24];

export function CommunicationCard({ delay }: { delay?: number }) {
  const { title, subtitle } = landingContent.floatingCards.communication;

  return (
    <FloatingCard delay={delay}>
      <p className="text-sm font-semibold text-slate-900">{title}</p>
      <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>
      <div className="mt-3 flex h-10 items-center justify-center gap-1">
        {BARS.map((height, index) => (
          <motion.span
            key={index}
            className="w-1 origin-bottom rounded-full bg-gradient-to-t from-indigo-500 to-violet-400"
            style={{ height }}
            animate={{ scaleY: [0.35, 1, 0.5] }}
            transition={{
              duration: 1.4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 0.07,
            }}
          />
        ))}
      </div>
    </FloatingCard>
  );
}
