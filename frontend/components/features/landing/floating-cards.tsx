"use client";

import { cn } from "@/lib/cn";
import { ResumeCard } from "./resume-card";
import { CommunicationCard } from "./communication-card";
import { CompaniesCard } from "./companies-card";
import { InterviewCard } from "./interview-card";
import { SkillsCard } from "./skills-card";
import { FeedbackCard } from "./feedback-card";

/**
 * On large screens the wrapper uses `display: contents` so each card becomes a
 * direct child of the hero's relative container and can be absolutely placed
 * around the illustration. Below `lg` the wrapper is a normal responsive grid.
 */
const position = {
  resume: "lg:left-0 lg:top-0",
  communication: "lg:left-0 lg:top-1/2 lg:-translate-y-1/2",
  companies: "lg:left-0 lg:bottom-0",
  interview: "lg:right-0 lg:top-0",
  skills: "lg:right-0 lg:top-1/2 lg:-translate-y-1/2",
  feedback: "lg:right-0 lg:bottom-0",
} as const;

export function FloatingCards() {
  return (
    <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-0 lg:contents">
      <div className={cn("lg:absolute lg:w-[264px]", position.resume)}>
        <ResumeCard delay={0.05} />
      </div>
      <div className={cn("lg:absolute lg:w-[264px]", position.communication)}>
        <CommunicationCard delay={0.12} />
      </div>
      <div className={cn("lg:absolute lg:w-[264px]", position.companies)}>
        <CompaniesCard delay={0.19} />
      </div>
      <div className={cn("lg:absolute lg:w-[264px]", position.interview)}>
        <InterviewCard delay={0.26} />
      </div>
      <div className={cn("lg:absolute lg:w-[264px]", position.skills)}>
        <SkillsCard delay={0.33} />
      </div>
      <div className={cn("lg:absolute lg:w-[264px]", position.feedback)}>
        <FeedbackCard delay={0.4} />
      </div>
    </div>
  );
}
