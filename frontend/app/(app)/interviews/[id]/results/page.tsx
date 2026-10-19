import Link from "next/link";
import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/page-container";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Performance report · MockInterview AI",
};

// TEMPORARY static report — the same values are shown for every interview.
const OVERALL_SCORE = 72;

const skills = [
  { name: "Technical knowledge", score: 78 },
  { name: "Problem solving", score: 72 },
  { name: "Communication", score: 68 },
  { name: "Answer relevance", score: 74 },
];

const strengths = [
  "Clear explanation of your debugging process",
  "Good grasp of core backend concepts",
];

const weakAreas = [
  "Go deeper on scalability trade-offs",
  "Keep answers a little shorter and more structured",
];

const perQuestion = [
  {
    question: "Tell me about a time you debugged a difficult production issue.",
    score: 80,
    feedback: "Solid structure and a clear outcome.",
  },
  {
    question:
      "How would you design a URL shortener that handles millions of requests?",
    score: 70,
    feedback: "Mentioned caching but skipped sharding.",
  },
  {
    question: "What is the difference between a process and a thread?",
    score: 66,
    feedback: "Correct but brief — add an example.",
  },
];

export default async function ResultsPage(
  props: PageProps<"/interviews/[id]/results">,
) {
  const { id } = await props.params;

  return (
    <PageContainer width="3xl" className="flex flex-col gap-8 py-10">
      <div className="flex flex-col gap-1">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Interview #{id}
        </p>
        <h1 className="text-2xl font-semibold">Performance report</h1>
      </div>

      <Card className="flex flex-col items-center gap-2 text-center">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">Overall score</p>
        <p className="text-5xl font-semibold">
          {OVERALL_SCORE}
          <span className="text-2xl text-zinc-400">/100</span>
        </p>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Sample report — the same values are shown for every interview.
        </p>
      </Card>

      <Card className="flex flex-col gap-5">
        <h2 className="font-semibold">Skill breakdown</h2>
        {skills.map((skill) => (
          <div key={skill.name} className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-sm">
              <span>{skill.name}</span>
              <span className="text-zinc-600 dark:text-zinc-400">
                {skill.score}
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-black/[.06] dark:bg-white/[.08]">
              <div
                className="h-full rounded-full bg-brand"
                style={{ width: `${skill.score}%` }}
              />
            </div>
          </div>
        ))}
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="flex flex-col gap-3">
          <h2 className="font-semibold">Strengths</h2>
          <ul className="flex list-disc flex-col gap-2 pl-5 text-sm text-zinc-600 dark:text-zinc-400">
            {strengths.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Card>
        <Card className="flex flex-col gap-3">
          <h2 className="font-semibold">Weak areas</h2>
          <ul className="flex list-disc flex-col gap-2 pl-5 text-sm text-zinc-600 dark:text-zinc-400">
            {weakAreas.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="flex flex-col gap-4">
        <h2 className="font-semibold">Question-by-question</h2>
        {perQuestion.map((item) => (
          <Card key={item.question} className="flex flex-col gap-3">
            <div className="flex items-start justify-between gap-4">
              <p className="font-medium">{item.question}</p>
              <Badge tone="brand">{item.score}</Badge>
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {item.feedback}
            </p>
          </Card>
        ))}
      </div>

      <div className="flex flex-col justify-between gap-3 sm:flex-row">
        <Link
          href="/dashboard"
          className={buttonVariants({ variant: "secondary" })}
        >
          Back to dashboard
        </Link>
        <Link href="/interviews/new" className={buttonVariants()}>
          Practice again
        </Link>
      </div>
    </PageContainer>
  );
}
