import Link from "next/link";
import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/page-container";
import { Card } from "@/components/ui/card";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "New interview · MockInterview AI" };

export default function NewInterviewPage() {
  return (
    <PageContainer width="3xl" className="flex flex-col gap-6 py-10">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold">Set up your interview</h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Tell the interviewer what you want to practice.
        </p>
      </div>

      <Card className="flex flex-col gap-5">
        <Field
          label="Target role"
          htmlFor="role"
          hint="Required. For example: Backend Engineer."
        >
          <Input id="role" placeholder="Backend Engineer" />
        </Field>

        <Field label="Interview type" htmlFor="type">
          <Select id="type" defaultValue="technical">
            <option value="technical">Technical</option>
            <option value="behavioral">Behavioral</option>
            <option value="system-design">System design</option>
          </Select>
        </Field>

        <Field label="Difficulty" htmlFor="difficulty">
          <Select id="difficulty" defaultValue="medium">
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </Select>
        </Field>

        <Field
          label="Job description"
          htmlFor="jd"
          hint="Optional. Paste the job description to tailor the questions."
        >
          <Textarea id="jd" placeholder="Paste the job description here..." />
        </Field>

        <div className="flex justify-end">
          <Link href="/interviews/1" className={buttonVariants()}>
            Start interview
          </Link>
        </div>
      </Card>
    </PageContainer>
  );
}
