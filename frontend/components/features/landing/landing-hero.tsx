"use client";

import { motion } from "framer-motion";
import { landingContent } from "@/content/landing";
import { fadeUp, staggerParent } from "@/components/motion/variants";
import { StudentIllustration } from "./student-illustration";
import { FloatingCards } from "./floating-cards";
import Link from "next/link";

export function LandingHero() {
  const { hero } = landingContent;

  return (
    <section
      id="use-cases"
      className="relative overflow-hidden px-4 pb-20 pt-16 sm:px-6 lg:px-8"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-80 bg-gradient-to-b from-violet-100/70 to-transparent" />

      <motion.div
        variants={staggerParent}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center"
      >
        <motion.span
          variants={fadeUp}
          className="rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700"
        >
          {hero.eyebrow}
        </motion.span>
        <motion.h1
          variants={fadeUp}
          className="mt-5 text-4xl font-semibold tracking-tight text-slate-900 sm:text-6xl"
        >
          {hero.titleLead}{" "}
          <span className="text-violet-600">{hero.titleHighlight}</span>
        </motion.h1>
        <motion.p
          variants={fadeUp}
          className="mt-5 max-w-xl text-base text-slate-600 sm:text-lg"
        >
          {hero.subtitle}
        </motion.p>
      </motion.div>
      
      <motion.div
  variants={fadeUp}
  className="mt-7 flex flex-wrap justify-center gap-4"
>
  <Link
    href="/signup"
    className="rounded-full bg-violet-600 px-7 py-3
    text-sm font-semibold text-white shadow-lg
    shadow-violet-500/20 transition hover:bg-violet-700"
  >
    Start Practising →
  </Link>

  <Link
    href="#resources"
    className="rounded-full border border-slate-300
    bg-white px-7 py-3 text-sm font-semibold
    text-slate-700 transition hover:bg-slate-50"
  >
    Explore Features
  </Link>
</motion.div>

      <div className="relative z-10 mx-auto mt-14 max-w-6xl lg:h-[640px]">
        <div className="mx-auto w-full max-w-[340px] lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2">
          <StudentIllustration />
        </div>
        <FloatingCards />
      </div>
    </section>
  );
}
