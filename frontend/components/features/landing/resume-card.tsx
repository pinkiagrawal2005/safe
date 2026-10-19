import { landingContent } from "@/content/landing";
import { FloatingCard } from "./floating-card";

export function ResumeCard({ delay }: { delay?: number }) {
  const { title, subtitle, bars } = landingContent.floatingCards.resume;

  return (
    <FloatingCard delay={delay}>
      <p className="text-sm font-semibold text-slate-900">{title}</p>
      <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>
      <div className="mt-3 flex flex-col gap-2.5">
        {bars.map((bar) => (
          <div key={bar.label}>
            <div className="flex items-center justify-between text-[11px] text-slate-500">
              <span>{bar.label}</span>
              <span>{bar.value}%</span>
            </div>
            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
                style={{ width: `${bar.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </FloatingCard>
  );
}
