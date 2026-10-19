import { landingContent } from "@/content/landing";
import { FloatingCard } from "./floating-card";

const LOGO_STYLES: Record<string, string> = {
  Google: "from-blue-500 to-emerald-500",
  Microsoft: "from-sky-500 to-indigo-500",
  TCS: "from-indigo-500 to-violet-500",
};

export function CompaniesCard({ delay }: { delay?: number }) {
  const { title, caption, items } = landingContent.floatingCards.companies;

  return (
    <FloatingCard delay={delay}>
      <p className="text-sm font-semibold text-slate-900">{title}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
          >
            <span
              className={`h-4 w-4 rounded-full bg-gradient-to-br ${
                LOGO_STYLES[item] ?? "from-indigo-500 to-violet-500"
              }`}
            />
            {item}
          </span>
        ))}
      </div>
      <p className="mt-3 text-xs text-slate-500">{caption}</p>
    </FloatingCard>
  );
}
