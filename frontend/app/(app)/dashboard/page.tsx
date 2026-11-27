
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PageContainer } from "@/components/layout/page-container";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";

type Session = {
  id: string;
  status: string;
  started_at?: string;
  ended_at?: string | null;
};

type Interview = {
  interview_id: string;
  title?: string;
  job_role?: string;
  difficulty_level?: string;
  created_at?: string;
  sessions?: Session[];
};

export default function DashboardPage() {
  const [interviews, setInterviews] = useState<Interview[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchInterviews() {
      try {
        const response = await fetch("/api/interviews", {
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to fetch interviews");
        }

        const interviewList: Interview[] = Array.isArray(data)
          ? data
          : data.interviews || [];

        const interviewsWithSessions = await Promise.all(
          interviewList.map(async (interview) => {
            const sessionResponse = await fetch(
              `/api/interviews/${interview.interview_id}/sessions`,
              { cache: "no-store" },
            );

            if (!sessionResponse.ok) {
              return { ...interview, sessions: [] };
            }

            const sessionData = await sessionResponse.json();

            return {
              ...interview,
              sessions: sessionData.sessions || [],
            };
          }),
        );

        setInterviews(interviewsWithSessions);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to connect to the server.",
        );
      } finally {
        setLoading(false);
      }
    }

    void fetchInterviews();
  }, []);

  return (
    <PageContainer className="flex flex-col gap-8 py-10">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold">Your interviews</h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Resume an interview or review a past report.
          </p>
        </div>

        <Link href="/interviews/new" className={buttonVariants()}>
          Start new interview
        </Link>
      </div>

      {loading ? (
        <p className="text-sm text-zinc-500">Loading interviews...</p>
      ) : error ? (
        <p className="text-sm text-red-500">{error}</p>
      ) : interviews.length === 0 ? (
        <Card className="flex flex-col items-center gap-3 py-10 text-center">
          <h2 className="font-semibold">No interviews yet</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Start your first mock interview to see it here.
          </p>
          <Link href="/interviews/new" className={buttonVariants()}>
            Create interview
          </Link>
        </Card>
      ) : (
        <div className="flex flex-col gap-4">
          {interviews.map((interview) => {
            const latestSession = interview.sessions?.[0];

            const completed =
              latestSession?.status?.toLowerCase() === "completed";

            const inProgress =
              latestSession?.status?.toLowerCase() === "in_progress";

            const reportHref = latestSession
              ? `/interviews/${interview.interview_id}/results?sessionId=${latestSession.id}`
              : "#";

            const interviewHref = latestSession
              ? `/interviews/${interview.interview_id}?sessionId=${latestSession.id}`
              : `/interviews/${interview.interview_id}`;

            return (
              <Card
                key={interview.interview_id}
                className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <h2 className="font-semibold">
                      {interview.job_role ||
                        interview.title ||
                        "Mock Interview"}
                    </h2>

                    {completed ? (
                      <Badge tone="success">Completed</Badge>
                    ) : inProgress ? (
                      <Badge tone="warning">In progress</Badge>
                    ) : (
                      <Badge>Not started</Badge>
                    )}
                  </div>

                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    {interview.difficulty_level || "Not specified"}
                    {" · "}
                    {interview.created_at
                      ? new Date(interview.created_at).toLocaleDateString()
                      : "Date unavailable"}
                  </p>
                </div>

                <Link
                  href={completed ? reportHref : interviewHref}
                  className={buttonVariants({
                    variant: "secondary",
                    size: "sm",
                  })}
                >
                  {completed
                    ? "View report"
                    : inProgress
                      ? "Resume"
                      : "Start interview"}
                </Link>
              </Card>
            );
          })}
        </div>
      )}
    </PageContainer>
  );
}
