
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, MessageCircle, ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { landingContent } from "@/content/landing";

export function FAQSection() {
  const { faq } = landingContent;
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-gradient-to-b from-white via-violet-50/50 to-white px-4 py-24 sm:px-6 lg:px-8"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-32 h-72 w-72 rounded-full bg-violet-200/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-72 w-72 rounded-full bg-indigo-200/20 blur-3xl" />

      <div className="relative mx-auto max-w-4xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white px-5 py-2 text-xs font-bold uppercase tracking-wider text-violet-700 shadow-sm">
            <Sparkles className="h-3.5 w-3.5" />
            Got Questions?
          </span>

          <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Frequently Asked{" "}
            <span className="bg-gradient-to-r from-violet-700 to-purple-500 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            {faq.description}
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faq.items.map((item, index) => {
            const isOpen = activeIndex === index;
            const answerId = `faq-answer-${index}`;

            return (
              <motion.div
                key={item.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ y: -2 }}
                className={`group relative overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                  isOpen
                    ? "border-violet-300 shadow-xl shadow-violet-500/10"
                    : "border-slate-200 shadow-sm hover:border-violet-200 hover:shadow-lg hover:shadow-violet-500/5"
                }`}
              >
                {/* Active top accent */}
                <motion.div
                  initial={false}
                  animate={{
                    scaleX: isOpen ? 1 : 0,
                    opacity: isOpen ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-x-0 top-0 h-1 origin-left bg-gradient-to-r from-violet-500 to-purple-500"
                />

                {/* Question */}
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(isOpen ? null : index)
                  }
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  className="flex w-full items-center justify-between gap-5 px-5 py-6 text-left sm:px-7"
                >
                  <span
                    className={`text-base font-semibold transition-colors sm:text-lg ${
                      isOpen
                        ? "text-violet-800"
                        : "text-slate-800 group-hover:text-violet-700"
                    }`}
                  >
                    {item.question}
                  </span>

                  <motion.span
                    animate={{
                      rotate: isOpen ? 180 : 0,
                      backgroundColor: isOpen ? "#7c3aed" : "#f5f3ff",
                      color: isOpen ? "#ffffff" : "#7c3aed",
                    }}
                    transition={{ duration: 0.25 }}
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {isOpen ? (
                        <motion.span
                          key="minus"
                          initial={{ opacity: 0, scale: 0.5 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.5 }}
                        >
                          <Minus className="h-5 w-5" />
                        </motion.span>
                      ) : (
                        <motion.span
                          key="plus"
                          initial={{ opacity: 0, scale: 0.5 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.5 }}
                        >
                          <Plus className="h-5 w-5" />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.span>
                </button>

                {/* Answer */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={answerId}
                      key="answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        height: { duration: 0.35, ease: "easeInOut" },
                        opacity: { duration: 0.25 },
                      }}
                    >
                      <div className="border-t border-violet-100 bg-gradient-to-r from-violet-50/50 to-white px-5 py-6 sm:px-7">
                        <p className="max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-14 rounded-3xl border border-violet-100 bg-gradient-to-r from-violet-50 via-white to-indigo-50 p-8 text-center shadow-sm sm:p-10"
        >
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-violet-100 text-violet-700">
            <MessageCircle className="h-6 w-6" />
          </div>

          <h3 className="mt-5 text-xl font-bold text-slate-900">
            Still have questions?
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            We are here to help you make your interview preparation easier.
          </p>

          <Link
            href="#contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-500/30"
          >
            Contact Us
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
