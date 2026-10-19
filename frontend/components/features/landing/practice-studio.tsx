"use client";

import { motion } from "framer-motion";
import { landingContent } from "@/content/landing";

const ICON_PATHS: Record<string, string> = {
  role: "M12 3l7 3.5v5c0 4.2-2.8 7.6-7 9-4.2-1.4-7-4.8-7-9v-5L12 3z",
  company: "M4 21V6a2 2 0 012-2h7a2 2 0 012 2v15M15 21V10h3a2 2 0 012 2v9M4 21h16M8 8h3M8 12h3M8 16h3",
  upload: "M12 16V4m0 0L8 8m4-4l4 4M4 20h16",
};

export function PracticeStudio() {
  const { studio } = landingContent;

  return (
    <section id="resources" className="px-4 pb-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            {studio.title}
          </h2>
          <p className="mt-3 text-slate-600">{studio.description}</p>
        </motion.div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {studio.items.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, ease: "easeOut", delay: index * 0.1 }}
              className="rounded-2xl border border-slate-200/70 bg-white/80 p-6 shadow-xl shadow-purple-500/5 backdrop-blur-xl"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 text-white">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <path d={ICON_PATHS[item.icon]} />
                </svg>
              </span>
              <h3 className="mt-4 font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-1.5 text-sm text-slate-600">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
