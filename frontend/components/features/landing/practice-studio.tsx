
"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const practiceOptions = [
  {
    label: "Role-Based Interviews",
    title: "Position-based interviews",
    description:
      "Start with high-intent roles across common interview rounds and hiring scenarios.",
    tags: ["Data Analyst", "Product Manager"],
    href: "/practice/role",
    background: "bg-[#F4EFF0]",
  },
  {
    label: "Company-Based Interviews",
    title: "Target-company practice",
    description:
      "Train against hiring patterns and interview styles seen across leading employers.",
    tags: ["TCS", "Google"],
    href: "/practice/company",
    background: "bg-[#F5EFF8]",
  },
  {
    label: "Custom Interviews",
    title: "Personalized Interview Experience",
    description:
      "Create practice from your hiring context, role brief, resume, or interview materials.",
    tags: ["JD-based", "Create your own"],
    href: "/practice/custom",
    background: "bg-[#EDF1FA]",
  },
  {
    label: "Post-Interview Analytics",
    title: "Post-interview analytics",
    description:
      "Review clear feedback reports after each completed simulation and practice round.",
    tags: ["Domain knowledge", "Articulation"],
    href: "/analytics",
    background: "bg-[#EDF7F3]",
  },
];

export function PracticeStudio() {
  return (
    <section
      id="resources"
      className="bg-white px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >
          <h2 className="text-3xl font-semibold tracking-tight text-[#29343B] sm:text-5xl">
            Job Interview{" "}
            <span className="bg-gradient-to-r from-violet-800 to-violet-500 bg-clip-text text-transparent">
              Practice Studio
            </span>
          </h2>

          <p className="mt-5 text-base leading-7 text-[#686868] sm:text-lg">
            Practice role-based, company-specific, and custom interviews
            with clear post-interview feedback.
          </p>
        </motion.div>

        {/* Practice Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {practiceOptions.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
              }}
              className={`flex min-h-[260px] flex-col rounded-[28px] border border-violet-200/70 ${item.background} p-7 sm:p-8`}
            >
              <div>
                <span className="inline-flex rounded-full bg-[#E7E2F8] px-4 py-1.5 text-xs font-semibold tracking-wide text-[#554B9C]">
                  {item.label}
                </span>

                <h3 className="mt-5 text-xl font-bold tracking-tight text-[#292D42]">
                  {item.title}
                </h3>

                <p className="mt-4 max-w-xl text-base leading-7 text-[#626D82]">
                  {item.description}
                </p>
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#D9DCE7] bg-white/85 px-3 py-2 text-sm font-medium text-[#626A7D]"
                  >
                    {tag}
                  </span>
                ))}

                <Link
                  href={item.href}
                  className="text-sm font-semibold text-violet-600 underline decoration-dotted underline-offset-4 transition-colors hover:text-violet-800"
                >
                  Explore more
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
