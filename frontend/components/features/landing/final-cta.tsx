
"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function FinalCTA() {
  return (
    <section
      id="contact"
      className="px-4 py-20 sm:px-6 lg:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 px-6 py-16 text-center shadow-2xl shadow-violet-500/20 sm:px-12"
      >
        {/* Background decoration */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-purple-300/20 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-2xl">

          <span className="inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold text-white">
            YOUR NEXT OPPORTUNITY STARTS HERE
          </span>

          <h2 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Ready to practise?
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-violet-100 sm:text-lg">
            Start your interview preparation and build
            the confidence to crack your next interview.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/signup"
              className="rounded-full bg-white px-8 py-3.5 text-sm font-bold text-violet-700 shadow-lg transition hover:-translate-y-1 hover:bg-violet-50"
            >
              Start Your Interview →
            </Link>

            <Link
              href="/login"
              className="rounded-full border border-white/40 px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Login
            </Link>
          </div>

        </div>
      </motion.div>
    </section>
  );
}
