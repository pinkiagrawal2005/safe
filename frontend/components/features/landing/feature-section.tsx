
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BriefcaseBusiness,
  MessageCircle,
  ClipboardCheck,
  Building2,
  FileText,
  Mic,
  Brain,
  ChartNoAxesCombined,
  ArrowRight,
  Users,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const featureGroups = [
  {
    tab: "Jobs & Skills",
    heading: "Get ready for your next step.",
    cards: [
      {
        title: "Job interviews",
        description: "Practice for your role with realistic AI-powered interviews.",
        icon: BriefcaseBusiness,
        preview: "role",
        label: "AI INTERVIEW",
        detail: "Frontend Developer",
        href: "/new",
      },
      {
        title: "Communication",
        description: "Speak clearly and confidently in every interview.",
        icon: MessageCircle,
        preview: "voice",
        label: "VOICE PRACTICE",
        detail: "Speak naturally",
        href: "/new",
      },
      {
        title: "Skill assessments",
        description: "Test your technical knowledge and problem-solving skills.",
        icon: ClipboardCheck,
        preview: "quiz",
        label: "SAMPLE QUESTION",
        detail: "What is the output of this code?",
        href: "/new",
      },
      {
        title: "Company rounds",
        description: "Prepare for interviews at your target companies.",
        icon: Building2,
        preview: "companies",
        label: "TARGET COMPANIES",
        detail: "Google · Microsoft · TCS",
        href: "/new",
      },
    ],
  },
  {
    tab: "Interview Practice",
    heading: "Practice with confidence.",
    cards: [
      {
        title: "Role-based practice",
        description: "Prepare for interviews based on your selected job role.",
        icon: BriefcaseBusiness,
        preview: "role",
        label: "SELECT YOUR ROLE",
        detail: "Software Engineer",
        href: "/new",
      },
      {
        title: "AI Mock Interviews",
        description: "Experience realistic interview conversations with AI.",
        icon: Brain,
        preview: "voice",
        label: "AI INTERVIEWER",
        detail: "Let's practise together",
        href: "/new",
      },
      {
        title: "Technical questions",
        description: "Improve your understanding through skill-based questions.",
        icon: ClipboardCheck,
        preview: "quiz",
        label: "TECHNICAL ROUND",
        detail: "Test your knowledge",
        href: "/new",
      },
      {
        title: "Company preparation",
        description: "Get familiar with company-specific interview rounds.",
        icon: Building2,
        preview: "companies",
        label: "COMPANY PRACTICE",
        detail: "Prepare for your dream company",
        href: "/new",
      },
    ],
  },
  {
    tab: "Career Growth",
    heading: "Build skills. Track progress.",
    cards: [
      {
        title: "Resume analysis",
        description: "Discover your resume strengths and improvement areas.",
        icon: FileText,
        preview: "resume",
        label: "RESUME ANALYSIS",
        detail: "Resume insights",
        href: "/dashboard",
      },
      {
        title: "Voice improvement",
        description: "Build better communication and speaking confidence.",
        icon: Mic,
        preview: "voice",
        label: "SPEAKING PRACTICE",
        detail: "Improve your delivery",
        href: "/new",
      },
      {
        title: "Performance reports",
        description: "Understand your scores and identify areas to improve.",
        icon: ChartNoAxesCombined,
        preview: "report",
        label: "YOUR PERFORMANCE",
        detail: "Interview progress",
        href: "/dashboard",
      },
      {
        title: "Learning progress",
        description: "Track your preparation and keep improving every day.",
        icon: Sparkles,
        preview: "quiz",
        label: "SKILL PROGRESS",
        detail: "Keep moving forward",
        href: "/dashboard",
      },
    ],
  },
];

function CardPreview({
  type,
  label,
  detail,
}: {
  type: string;
  label: string;
  detail: string;
}) {
  return (
    <div className="relative flex h-[190px] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-violet-50 via-indigo-50 to-blue-50 p-5">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold tracking-widest text-violet-700">
          {label}
        </span>
        <Sparkles className="h-4 w-4 text-violet-500" />
      </div>

      {type === "voice" && (
        <div className="rounded-xl bg-white/90 p-4 shadow-sm">
          <p className="text-sm font-semibold text-slate-700">{detail}</p>
          <div className="mt-4 flex h-9 items-center justify-center gap-1">
            {[12, 24, 34, 18, 30, 14, 26, 36, 17, 28, 12, 22].map(
              (height, index) => (
                <span
                  key={index}
                  style={{ height }}
                  className="w-1 rounded-full bg-violet-500"
                />
              )
            )}
          </div>
          <p className="mt-2 text-center text-xs text-violet-600">
            Voice practice preview
          </p>
        </div>
      )}

      {type === "role" && (
        <div className="rounded-xl bg-white/90 p-4 shadow-sm">
          <div className="flex items-center gap-2">
            <BriefcaseBusiness className="h-5 w-5 text-violet-600" />
            <span className="text-sm font-semibold text-slate-700">
              {detail}
            </span>
          </div>
          <div className="mt-4 space-y-2">
            <div className="h-2 w-full rounded-full bg-violet-100" />
            <div className="h-2 w-3/4 rounded-full bg-violet-100" />
            <div className="h-2 w-1/2 rounded-full bg-violet-100" />
          </div>
        </div>
      )}

      {type === "quiz" && (
        <div className="rounded-xl bg-white/90 p-4 shadow-sm">
          <p className="text-sm font-semibold text-slate-700">{detail}</p>
          <div className="mt-3 space-y-2">
            {["Option A", "Option B", "Option C"].map((option, index) => (
              <div
                key={option}
                className={`rounded-lg px-3 py-2 text-xs ${
                  index === 1
                    ? "bg-violet-100 text-violet-700"
                    : "bg-slate-50 text-slate-500"
                }`}
              >
                {option}
              </div>
            ))}
          </div>
        </div>
      )}

      {type === "companies" && (
        <div className="grid grid-cols-2 gap-3">
          {["Google", "Microsoft", "TCS", "Infosys"].map((company, index) => (
            <div
              key={company}
              className="flex h-14 items-center justify-center rounded-xl bg-white/90 text-sm font-bold text-slate-600 shadow-sm"
            >
              {company}
            </div>
          ))}
        </div>
      )}

      {type === "resume" && (
        <div className="rounded-xl bg-white/90 p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <FileText className="h-8 w-8 text-violet-600" />
            <div>
              <p className="text-sm font-semibold text-slate-700">{detail}</p>
              <p className="text-xs text-slate-400">Resume insights preview</p>
            </div>
          </div>
          <div className="mt-4 h-2 rounded-full bg-violet-100">
            <div className="h-2 w-3/4 rounded-full bg-violet-500" />
          </div>
        </div>
      )}

      {type === "report" && (
        <div className="rounded-xl bg-white/90 p-4 shadow-sm">
          <div className="flex items-center gap-2">
            <ChartNoAxesCombined className="h-6 w-6 text-violet-600" />
            <span className="text-sm font-semibold text-slate-700">
              {detail}
            </span>
          </div>
          <div className="mt-4 flex h-12 items-end gap-2">
            {[35, 55, 42, 75, 60, 90, 70].map((height, index) => (
              <div
                key={index}
                style={{ height: `${height}%` }}
                className="flex-1 rounded-t-md bg-violet-400"
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function FeatureSection() {
  const [activeTab, setActiveTab] = useState(0);
  const activeGroup = featureGroups[activeTab];

  return (
    <section
      id="features"
      className="bg-white px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-4xl font-semibold tracking-tight text-[#29343B] sm:text-5xl"
        >
          {activeGroup.heading.split(" ").slice(0, -2).join(" ")}{" "}
          <span className="bg-gradient-to-r from-violet-700 to-violet-500 bg-clip-text text-transparent">
            {activeGroup.heading.split(" ").slice(-2).join(" ")}
          </span>
        </motion.h2>

        <div className="mt-12 flex justify-center">
          <div className="flex flex-wrap justify-center rounded-full border border-violet-100 bg-white p-1 shadow-lg shadow-violet-100/60">
            {featureGroups.map((group, index) => (
              <button
                key={group.tab}
                onClick={() => setActiveTab(index)}
                className={`rounded-full px-5 py-3 text-sm font-semibold transition-all ${
                  activeTab === index
                    ? "bg-gradient-to-r from-violet-500 to-violet-700 text-white shadow-lg shadow-violet-300/50"
                    : "text-slate-600 hover:text-violet-700"
                }`}
              >
                {group.tab}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {activeGroup.cards.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group rounded-[22px] border border-slate-200 p-2.5 transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100/70"
                >
                  <CardPreview
                    type={item.preview}
                    label={item.label}
                    detail={item.detail}
                  />

                  <div className="px-3 pb-3 pt-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Icon className="h-5 w-5 text-violet-600" />
                        <h3 className="font-semibold text-slate-800">
                          {item.title}
                        </h3>
                      </div>
                      <ArrowRight className="h-5 w-5 text-violet-400 transition-transform group-hover:translate-x-1" />
                    </div>

                    <p className="mt-3 text-sm leading-6 text-slate-500">
                      {item.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </motion.div>
        </AnimatePresence>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 rounded-full border border-violet-200 px-5 py-3 text-sm font-semibold text-violet-700 transition hover:bg-violet-50"
          >
            Build a resume <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-full border border-violet-200 px-5 py-3 text-sm font-semibold text-violet-700 transition hover:bg-violet-50"
          >
            Check your progress <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="/new"
            className="inline-flex items-center gap-2 rounded-full border border-violet-200 px-5 py-3 text-sm font-semibold text-violet-700 transition hover:bg-violet-50"
          >
            Create your own interview <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
