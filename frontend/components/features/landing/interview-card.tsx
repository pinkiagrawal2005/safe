import { landingContent } from "@/content/landing";
import { FloatingCard } from "./floating-card";

export function InterviewCard({ delay }: { delay?: number }) {
  const { title, badge, quote } = landingContent.floatingCards.interview;

  return (
    <FloatingCard delay={delay}>
      <div className="flex items-center gap-2">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 text-[10px] font-bold text-white">
          AI
        </span>
        <span className="text-xs font-medium text-slate-600">{badge}</span>
      </div>
      <div className="mt-3 rounded-2xl rounded-tl-sm border border-slate-200 bg-slate-50 px-3 py-2">
        <p className="text-sm text-slate-700">&ldquo;{quote}&rdquo;</p>
      </div>
      <p className="mt-2 text-xs font-medium text-slate-500">{title}</p>
    </FloatingCard>
  );
}
