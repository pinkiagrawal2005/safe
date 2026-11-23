"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { landingContent } from "@/content/landing";
import { fadeUp, staggerParent } from "@/components/motion/variants";
import { cn } from "@/lib/cn";

export function FaqSection() {
  const { faq } = landingContent;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="pricing" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerParent}
          className="text-center"
        >
          <motion.h2
            variants={fadeUp}
            className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
          >
            Frequently asked questions
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-3 text-slate-600"
          >
            Everything you need to know before your first mock interview.
          </motion.p>
        </motion.div>

        <div className="mt-10 flex flex-col gap-3">
          {faq.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={item.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.08 }}
                className="overflow-hidden rounded-2xl border border-slate-200/70 bg-white/80 shadow-xl shadow-purple-500/5 backdrop-blur-xl"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-base font-medium text-slate-900">
                    {item.question}
                  </span>
                  <span
                    className={cn(
                      "grid h-6 w-6 shrink-0 place-items-center rounded-full bg-violet-50 text-violet-600 transition-transform",
                      isOpen && "rotate-45",
                    )}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      className="h-3.5 w-3.5"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    >
                      <p className="px-5 pb-5 text-sm leading-6 text-slate-600">
                        {item.answer}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
