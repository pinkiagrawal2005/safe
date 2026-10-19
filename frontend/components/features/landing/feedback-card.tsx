import { landingContent } from "@/content/landing";
import { cn } from "@/lib/cn";
import { FloatingCard } from "./floating-card";

export function FeedbackCard({ delay }: { delay?: number }) {
  const { title, items, caption } = landingContent.floatingCards.feedback;

  return (
    <FloatingCard delay={delay}>
      <p className="text-sm font-semibold text-slate-900">{title}</p>
      <ul className="mt-3 flex flex-col gap-2">
        {items.map((item) => (
          <li
            key={item.label}
            className="flex items-center gap-2 text-xs text-slate-600"
          >
            <span
              className={cn(
                "grid h-4 w-4 place-items-center rounded-full text-[9px] font-bold text-white",
                item.tone === "positive" ? "bg-emerald-500" : "bg-amber-500",
              )}
            >
              {item.tone === "positive" ? "\u2713" : "!"}
            </span>
            {item.label}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-slate-500">{caption}</p>
    </FloatingCard>
  );
}
