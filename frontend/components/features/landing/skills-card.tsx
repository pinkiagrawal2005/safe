import { landingContent } from "@/content/landing";
import { cn } from "@/lib/cn";
import { FloatingCard } from "./floating-card";

export function SkillsCard({ delay }: { delay?: number }) {
  const { title, options } = landingContent.floatingCards.skills;

  return (
    <FloatingCard delay={delay}>
      <p className="text-sm font-semibold text-slate-900">{title}</p>
      <div className="mt-3 flex flex-col gap-2">
        {options.map((option) => (
          <div
            key={option.key}
            className={cn(
              "flex items-center gap-2 rounded-xl border px-3 py-2 text-xs",
              option.selected
                ? "border-violet-300 bg-violet-50 text-violet-800 ring-1 ring-violet-200"
                : "border-slate-200 bg-white text-slate-600",
            )}
          >
            <span
              className={cn(
                "grid h-5 w-5 place-items-center rounded-full text-[10px] font-semibold",
                option.selected
                  ? "bg-violet-500 text-white"
                  : "bg-slate-100 text-slate-500",
              )}
            >
              {option.key}
            </span>
            <span className="font-medium">{option.label}</span>
          </div>
        ))}
      </div>
    </FloatingCard>
  );
}
