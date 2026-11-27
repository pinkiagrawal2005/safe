
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PageContainer } from "@/components/layout/page-container";
import { Card } from "@/components/ui/card";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { buttonVariants } from "@/components/ui/button";

export default function NewInterviewPage() {
  const router = useRouter();

  const [role, setRole] = useState("");
  const [type, setType] = useState("Technical");
  const [difficulty, setDifficulty] = useState("Medium");
  const [jobDescription, setJobDescription] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/interviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: `${role.trim()} Interview`,
          job_role: role.trim(),
          difficulty_level: difficulty,
          question_types: [type],
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Unable to create interview");
        return;
      }

      const interviewId =
        data.interview?.interview_id ||
        data.interview_id ||
        data.id;

      if (interviewId) {
        router.push(`/interviews/${interviewId}`);
      } else {
        router.push("/dashboard");
        router.refresh();
      }
    } catch {
      setError("Unable to connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <PageContainer width="3xl" className="flex flex-col gap-6 py-10">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold">Set up your interview</h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Tell the interviewer what you want to practice.
        </p>
      </div>

      <Card className="flex flex-col gap-5">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <Field
            label="Target role"
            htmlFor="role"
            hint="Required. For example: Backend Engineer."
          >
            <Input
              id="role"
              placeholder="Backend Engineer"
              value={role}
              onChange={(event) => setRole(event.target.value)}
              required
            />
          </Field>

          <Field label="Interview type" htmlFor="type">
            <Select
              id="type"
              value={type}
              onChange={(event) => setType(event.target.value)}
            >
              <option value="Technical">Technical</option>
              <option value="HR">HR</option>
              <option value="Scenario-based">Scenario-based</option>
              <option value="Coding">Coding</option>
              <option value="MCQ">MCQ</option>
              <option value="System Design">System Design</option>
            </Select>
          </Field>

          <Field label="Difficulty" htmlFor="difficulty">
            <Select
              id="difficulty"
              value={difficulty}
              onChange={(event) => setDifficulty(event.target.value)}
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </Select>
          </Field>

          <Field
            label="Job description"
            htmlFor="jd"
            hint="Optional. This field is not saved by the current backend API yet."
          >
            <Textarea
              id="jd"
              placeholder="Paste the job description here..."
              value={jobDescription}
              onChange={(event) => setJobDescription(event.target.value)}
            />
          </Field>

          {error && (
            <p className="text-sm text-red-500">{error}</p>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className={buttonVariants()}
            >
              {loading ? "Creating..." : "Start interview"}
            </button>
          </div>
        </form>
      </Card>
    </PageContainer>
  );
}
