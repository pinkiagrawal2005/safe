import Link from "next/link";
import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/page-container";
import { Card } from "@/components/ui/card";
import { Field, Input } from "@/components/ui/field";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "Log in · MockInterview AI" };

export default function LoginPage() {
  return (
    <PageContainer width="md" className="flex flex-col gap-6 py-14">
      <div className="flex flex-col gap-1 text-center">
        <h1 className="text-2xl font-semibold">Welcome back</h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Log in to continue practicing.
        </p>
      </div>

      <Card className="flex flex-col gap-4">
        <Field label="Email" htmlFor="email">
          <Input
            id="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
          />
        </Field>
        <Field label="Password" htmlFor="password">
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            autoComplete="current-password"
          />
        </Field>
        <Link href="/dashboard" className={buttonVariants()}>
          Log in
        </Link>
        <p className="text-center text-xs text-zinc-500 dark:text-zinc-400">
          Demo only — authentication is not wired up yet.
        </p>
      </Card>

      <p className="text-center text-sm text-zinc-600 dark:text-zinc-400">
        No account?{" "}
        <Link href="/signup" className="font-medium text-brand">
          Sign up
        </Link>
      </p>
    </PageContainer>
  );
}
