
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";

type Evaluation = {
  score?: number;
  strengths?: string[];
  improvements?: string[];
  feedback?: string;
};

type Attempt = {
  attempt_id?: string;
  id?: string;
  user_answer?: string | null;
  score?: number | string | null;
  evaluation?: Evaluation | null;
  questions?: {
    question_text?: string;
    question_type?: string;
    topic?: string;
  } | null;
};

type Feedback = {
  id?: string;
  feedback_id?: string;
  rating?: number;
  comment?: string;
};

type Props = {
  interviewId: string;
};

export function InterviewResults({ interviewId }: Props) {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("sessionId");

  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [feedback, setFeedback] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadResults() {
      if (!sessionId) {
        setError("Session ID is missing from the URL.");
        setLoading(false);
        return;
      }

      try {
        const [attemptResponse, feedbackResponse] = await Promise.all([
          fetch(
            `/api/interviews/${interviewId}/sessions/${sessionId}/attempts`,
            { cache: "no-store" },
          ),
          fetch(
            `/api/interviews/${interviewId}/sessions/${sessionId}/feedback`,
            { cache: "no-store" },
          ),
        ]);

        const attemptData = await attemptResponse.json();
        const feedbackData = await feedbackResponse.json();

        if (!attemptResponse.ok) {
          throw new Error(attemptData.message || "Unable to load report");
        }

        setAttempts(attemptData.attempts || []);

        if (feedbackResponse.ok) {
          const savedFeedback: Feedback[] =
            feedbackData.feedback || [];

          setFeedback(savedFeedback);

          if (savedFeedback.length > 0) {
            setRating(savedFeedback[0].rating || 0);
            setComment(savedFeedback[0].comment || "");
          }
        }
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong",
        );
      } finally {
        setLoading(false);
      }
    }

    void loadResults();
  }, [interviewId, sessionId]);

  const evaluatedAttempts = attempts.filter((attempt) => {
    const score = Number(attempt.score);
    return attempt.score !== null &&
      attempt.score !== undefined &&
      Number.isFinite(score);
  });

  const overallScore =
    evaluatedAttempts.length > 0
      ? Math.round(
          evaluatedAttempts.reduce(
            (total, attempt) => total + Number(attempt.score),
            0,
          ) / evaluatedAttempts.length,
        )
      : null;

  async function submitFeedback() {
    if (!sessionId || (!rating && !comment.trim())) {
      setError("Please provide a rating or comment.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const existingFeedback = feedback[0];
      const feedbackId =
        existingFeedback?.id ?? existingFeedback?.feedback_id;

      const isUpdating = Boolean(feedbackId);

      const url = isUpdating
        ? `/api/interviews/${interviewId}/sessions/${sessionId}/feedback/${feedbackId}`
        : `/api/interviews/${interviewId}/sessions/${sessionId}/feedback`;

      const response = await fetch(url, {
        method: isUpdating ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...(rating ? { rating } : {}),
          ...(comment.trim() ? { comment: comment.trim() } : {}),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save feedback");
      }

      const savedFeedback = data.feedback ?? data;

      setFeedback([savedFeedback]);
      setMessage(
        isUpdating
          ? "Your feedback has been updated."
          : "Thank you! Your feedback has been saved.",
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong",
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <Card className="py-10 text-center">
        Loading your interview report...
      </Card>
    );
  }

  if (!sessionId || (error && attempts.length === 0)) {
    return (
      <Card className="flex flex-col gap-3">
        <h2 className="font-semibold">Unable to load report</h2>
        <p className="text-sm text-red-500">{error}</p>
        <Link href="/dashboard" className={buttonVariants()}>
          Back to dashboard
        </Link>
      </Card>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Interview #{interviewId}
        </p>
        <h1 className="text-2xl font-semibold">
          Performance report
        </h1>
      </div>

      <Card className="flex flex-col items-center gap-2 text-center">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Overall score
        </p>

        <p className="text-5xl font-semibold">
          {overallScore === null ? "—" : overallScore}
          <span className="text-2xl text-zinc-400">/100</span>
        </p>

        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {evaluatedAttempts.length} of {attempts.length} answers evaluated
        </p>
      </Card>

      <Card className="flex flex-col gap-3">
        <h2 className="font-semibold">Interview summary</h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Total questions answered: {attempts.length}
        </p>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          AI evaluated answers: {evaluatedAttempts.length}
        </p>
      </Card>

      <div className="flex flex-col gap-4">
        <h2 className="font-semibold">Question-by-question evaluation</h2>

        {attempts.length === 0 ? (
          <Card>No submitted answers found.</Card>
        ) : (
          attempts.map((attempt, index) => {
            const evaluation = attempt.evaluation;
            const score =
              attempt.score === null || attempt.score === undefined
                ? null
                : Number(attempt.score);

            return (
              <Card
                key={attempt.attempt_id ?? attempt.id ?? index}
                className="flex flex-col gap-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm text-zinc-500">
                    Question {index + 1}
                  </p>

                  <div className="flex items-center gap-2">
                    {attempt.questions?.question_type && (
                      <Badge tone="brand">
                        {attempt.questions.question_type}
                      </Badge>
                    )}
                    <Badge tone={score === null ? "neutral" : "success"}>
                      {score === null ? "Not evaluated" : `${score}/100`}
                    </Badge>
                  </div>
                </div>

                <p className="font-medium">
                  {attempt.questions?.question_text || "Question unavailable"}
                </p>

                {attempt.questions?.topic && (
                  <p className="text-xs text-zinc-500">
                    Topic: {attempt.questions.topic}
                  </p>
                )}

                <div className="rounded-lg bg-zinc-100 p-4 dark:bg-zinc-800">
                  <p className="mb-2 text-xs font-semibold uppercase text-zinc-500">
                    Your answer
                  </p>
                  <p className="whitespace-pre-wrap text-sm">
                    {attempt.user_answer || "No answer recorded"}
                  </p>
                </div>

                {evaluation && (
                  <div className="flex flex-col gap-4">
                    {evaluation.strengths?.length ? (
                      <div>
                        <h3 className="mb-2 text-sm font-semibold text-green-600">
                          Strengths
                        </h3>
                        <ul className="list-inside list-disc space-y-1 text-sm">
                          {evaluation.strengths.map((item, itemIndex) => (
                            <li key={itemIndex}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    {evaluation.improvements?.length ? (
                      <div>
                        <h3 className="mb-2 text-sm font-semibold text-amber-600">
                          Areas to improve
                        </h3>
                        <ul className="list-inside list-disc space-y-1 text-sm">
                          {evaluation.improvements.map((item, itemIndex) => (
                            <li key={itemIndex}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    {evaluation.feedback && (
                      <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-700">
                        <h3 className="mb-2 text-sm font-semibold">
                          AI feedback
                        </h3>
                        <p className="text-sm leading-6">
                          {evaluation.feedback}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {score === null && (
                  <p className="text-sm text-amber-600">
                    AI evaluation is not available for this answer.
                  </p>
                )}
              </Card>
            );
          })
        )}
      </div>

      <Card className="flex flex-col gap-4">
        <div>
          <h2 className="text-lg font-semibold">Share your feedback</h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            How was your mock interview experience?
          </p>
        </div>

        <div>
          <p className="mb-2 text-sm font-medium">
            Rate your experience
          </p>

          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                aria-label={`Rate ${star} out of 5`}
                className={`text-3xl ${
                  star <= rating ? "text-yellow-500" : "text-zinc-400"
                }`}
              >
                ★
              </button>
            ))}
          </div>
        </div>

        <textarea
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          maxLength={1000}
          rows={4}
          placeholder="Share your experience..."
          className="w-full rounded-lg border border-zinc-300 bg-transparent p-3 text-sm outline-none focus:border-zinc-500 dark:border-zinc-700"
        />

        <p className="text-right text-xs text-zinc-500">
          {comment.length}/1000
        </p>

        {error && <p className="text-sm text-red-500">{error}</p>}
        {message && <p className="text-sm text-green-600">{message}</p>}

        <button
          type="button"
          onClick={submitFeedback}
          disabled={saving || (!rating && !comment.trim())}
          className={buttonVariants()}
        >
          {saving
            ? "Saving..."
            : feedback.length > 0
              ? "Update feedback"
              : "Submit feedback"}
        </button>
      </Card>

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
    </div>
  );
}

