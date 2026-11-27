
"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/field";
import { buttonVariants } from "@/components/ui/button";

type Question = {
  question_id: string;
  question_type: string;
  question_text: string;
  options?: unknown;
  marks?: number;
  difficulty_level?: string;
  topic?: string;
};

type Attempt = {
  question_id: string;
};

type InterviewRoomProps = {
  interviewId: string;
};

export function InterviewRoom({ interviewId }: InterviewRoomProps) {
  const searchParams = useSearchParams();
  const requestedSessionId = searchParams.get("sessionId");

  const started = useRef(false);

  const [role, setRole] = useState("Software Engineer");
  const [sessionId, setSessionId] = useState("");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [finished, setFinished] = useState(false);
  const [error, setError] = useState("");

  async function initializeInterview() {
    try {
      setLoading(true);
      setError("");

      const interviewResponse = await fetch(
        `/api/interviews/${interviewId}`,
        { cache: "no-store" },
      );

      const interviewData = await interviewResponse.json();

      if (!interviewResponse.ok) {
        throw new Error(interviewData.message || "Unable to fetch interview");
      }

      const interview = interviewData.interview;
      setRole(interview.job_role || interview.title || "Software Engineer");

      let activeSessionId = requestedSessionId;

      // RESUME EXISTING SESSION
      if (activeSessionId) {
        const sessionResponse = await fetch(
          `/api/interviews/${interviewId}/sessions/${activeSessionId}`,
          { cache: "no-store" },
        );

        const sessionData = await sessionResponse.json();

        if (!sessionResponse.ok) {
          throw new Error(sessionData.message || "Unable to fetch session");
        }

        setSessionId(activeSessionId);

        if (sessionData.session?.status?.toLowerCase() === "completed") {
          setFinished(true);
          return;
        }

        // Fetch existing questions
        const questionsResponse = await fetch(
          `/api/interviews/${interviewId}/sessions/${activeSessionId}/questions`,
          { cache: "no-store" },
        );

        const questionsData = await questionsResponse.json();

        if (!questionsResponse.ok) {
          throw new Error(questionsData.message || "Unable to fetch questions");
        }

        const existingQuestions: Question[] = questionsData.questions || [];

        // Fetch already submitted answers
        const attemptsResponse = await fetch(
          `/api/interviews/${interviewId}/sessions/${activeSessionId}/attempts`,
          { cache: "no-store" },
        );

        const attemptsData = await attemptsResponse.json();

        if (!attemptsResponse.ok) {
          throw new Error(attemptsData.message || "Unable to fetch attempts");
        }

        const answeredIds = new Set(
          (attemptsData.attempts || []).map(
            (attempt: Attempt) => attempt.question_id,
          ),
        );

        const nextIndex = existingQuestions.findIndex(
          (question) => !answeredIds.has(question.question_id),
        );

        setQuestions(existingQuestions);

        if (nextIndex === -1) {
          setFinished(true);
        } else {
          setIndex(nextIndex);
        }

        return;
      }

      // CREATE NEW SESSION
      const sessionResponse = await fetch(
        `/api/interviews/${interviewId}/sessions`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ session_type: "MOCK" }),
        },
      );

      const sessionData = await sessionResponse.json();

      if (!sessionResponse.ok) {
        throw new Error(sessionData.message || "Unable to create session");
      }

      activeSessionId = sessionData.session?.id;

      if (!activeSessionId) {
        throw new Error("Session ID was not returned by backend");
      }

      setSessionId(activeSessionId);

      // Generate questions for new session only
      const generateResponse = await fetch(
        `/api/interviews/${interviewId}/sessions/${activeSessionId}/generate-questions`,
        { method: "POST" },
      );

      const generateData = await generateResponse.json();

      if (!generateResponse.ok) {
        throw new Error(generateData.message || "Unable to generate questions");
      }

      const generatedQuestions = generateData.questions || [];

      if (!generatedQuestions.length) {
        throw new Error("No questions were generated");
      }

      setQuestions(generatedQuestions);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (started.current) return;

    started.current = true;
    void initializeInterview();
  }, [interviewId, requestedSessionId]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!answer.trim() || !sessionId || !questions[index]) return;

    try {
      setSubmitting(true);
      setError("");

      const currentQuestion = questions[index];

      const response = await fetch(
        `/api/interviews/${interviewId}/sessions/${sessionId}/questions/${currentQuestion.question_id}/attempts`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ user_answer: answer.trim() }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to submit answer");
      }

      setAnswer("");

      const nextIndex = questions.findIndex(
        (question, questionIndex) =>
          questionIndex > index &&
          question.question_id !== currentQuestion.question_id,
      );

      if (index === questions.length - 1) {
        const endResponse = await fetch(
          `/api/interviews/${interviewId}/sessions/${sessionId}/end`,
          { method: "PATCH" },
        );

        const endData = await endResponse.json();

        if (!endResponse.ok) {
          throw new Error(endData.message || "Unable to end interview");
        }

        setFinished(true);
      } else {
        setIndex(nextIndex === -1 ? index + 1 : nextIndex);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <Card className="py-10 text-center">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Preparing your interview...
        </p>
      </Card>
    );
  }

  if (error && questions.length === 0) {
    return (
      <Card className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold">Unable to start interview</h2>
        <p className="text-sm text-red-500">{error}</p>
        <button
          type="button"
          onClick={() => {
            started.current = false;
            void initializeInterview();
          }}
          className={buttonVariants()}
        >
          Try again
        </button>
      </Card>
    );
  }

  if (finished) {
    return (
      <Card className="flex flex-col items-center gap-4 text-center">
        <h2 className="text-xl font-semibold">Interview complete!</h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Your answers have been saved successfully.
        </p>
        <Link
          href={`/interviews/${interviewId}/results?sessionId=${sessionId}`}
          className={buttonVariants()}
        >
          View report
        </Link>
      </Card>
    );
  }

  const currentQuestion = questions[index];

  if (!currentQuestion) return null;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold">{role} interview</h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Question {index + 1} of {questions.length}
        </p>
      </div>

      <Card>
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium dark:bg-zinc-800">
            {currentQuestion.question_type}
          </span>
          {currentQuestion.topic && (
            <span className="text-xs text-zinc-500">
              {currentQuestion.topic}
            </span>
          )}
        </div>

        <p className="text-lg leading-8">{currentQuestion.question_text}</p>

        {Array.isArray(currentQuestion.options) && (
          <ul className="mt-4 list-inside list-disc space-y-2 text-sm">
            {currentQuestion.options.map((option, optionIndex) => (
              <li key={optionIndex}>{String(option)}</li>
            ))}
          </ul>
        )}
      </Card>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <Textarea
          value={answer}
          onChange={(event) => setAnswer(event.target.value)}
          placeholder="Type your answer here..."
          aria-label="Your answer"
        />

        {error && <p className="text-sm text-red-500">{error}</p>}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={!answer.trim() || submitting}
            className={buttonVariants()}
          >
            {submitting
              ? "Submitting..."
              : index === questions.length - 1
                ? "Finish interview"
                : "Submit answer"}
          </button>
        </div>
      </form>
    </div>
  );
}
