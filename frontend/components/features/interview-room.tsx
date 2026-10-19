"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/field";
import { buttonVariants } from "@/components/ui/button";

// TEMPORARY fixed question list — replaced by AI-generated questions later.
const questions = [
  "Tell me about a time you debugged a difficult production issue.",
  "How would you design a URL shortener that handles millions of requests?",
  "What is the difference between a process and a thread?",
];

export function InterviewRoom({
  role,
  interviewId,
}: {
  role: string;
  interviewId: string;
}) {
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [finished, setFinished] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!answer.trim()) return;

    setAnswer("");
    if (index === questions.length - 1) {
      setFinished(true);
    } else {
      setIndex((current) => current + 1);
    }
  }

  if (finished) {
    return (
      <Card className="flex flex-col items-center gap-4 text-center">
        <h2 className="text-xl font-semibold">Interview complete.</h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Answers are not stored yet — this is a demo of the flow. Review the
          sample report.
        </p>
        <Link
          href={`/interviews/${interviewId}/results`}
          className={buttonVariants()}
        >
          View report
        </Link>
      </Card>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold">{role} interview</h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Question {index + 1} of {questions.length}
        </p>
      </div>

      <Card>
        <p className="text-lg leading-8">{questions[index]}</p>
      </Card>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <Textarea
          value={answer}
          onChange={(event) => setAnswer(event.target.value)}
          placeholder="Type your answer here..."
          aria-label="Your answer"
        />
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={!answer.trim()}
            className={buttonVariants()}
          >
            Submit answer
          </button>
        </div>
      </form>
    </div>
  );
}
