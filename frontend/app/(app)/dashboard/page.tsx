import Link from "next/link";
import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/page-container";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "Dashboard · MockInterview AI" };

// TEMPORARY placeholder data — replaced by the mock service layer in the next step.
const interviews = [
  {
    id: "1",
    role: "Backend Engineer",
    type: "Technical",
    difficulty: "Medium",
    date: "2026-10-01",
    status: "in_progress",
    score: null,
  },
  {
    id: "2",
    role: "Full-Stack Engineer",
    type: "System design",
    difficulty: "Hard",
    date: "2026-09-24",
    status: "completed",
    score: 72,
  },
  {
    id: "3",
    role: "Frontend Engineer",
    type: "Behavioral",
    difficulty: "Easy",
    date: "2026-09-12",
    status: "completed",
    score: 85,
  },
] as const;

export default function DashboardPage() {
  return (
    <PageContainer className="flex flex-col gap-8 py-10">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold">Your interviews</h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Resume an interview in progress or review a past report.
          </p>
        </div>
        <Link href="/interviews/new" className={buttonVariants()}>
          Start new interview
        </Link>
      </div>

      <div className="flex flex-col gap-4">
        {interviews.map((interview) => (
          <Card
            key={interview.id}
            className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-3">
                <h2 className="font-semibold">{interview.role}</h2>
                {interview.status === "completed" ? (
                  <Badge tone="success">Score {interview.score}</Badge>
                ) : (
                  <Badge tone="warning">In progress</Badge>
                )}
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                {interview.type} · {interview.difficulty} · {interview.date}
              </p>
            </div>
            <Link
              href={
                interview.status === "completed"
                  ? `/interviews/${interview.id}/results`
                  : `/interviews/${interview.id}`
              }
              className={buttonVariants({ variant: "secondary", size: "sm" })}
            >
              {interview.status === "completed" ? "View report" : "Resume"}
            </Link>
          </Card>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <button
          type="button"
          className={buttonVariants({ variant: "secondary", size: "sm" })}
          disabled
        >
          Previous
        </button>
        <span className="text-sm text-zinc-600 dark:text-zinc-400">
          Page 1 of 1
        </span>
        <button
          type="button"
          className={buttonVariants({ variant: "secondary", size: "sm" })}
          disabled
        >
          Next
        </button>
      </div>
    </PageContainer>
  );
}
