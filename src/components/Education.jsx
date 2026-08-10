import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

function Education() {
  return (
    <section
      id="education"
      className="relative border-t border-white/[0.06] px-6 py-24 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
              Education
            </p>

            <h2 className="text-3xl font-semibold tracking-tight text-white">
              Academic{" "}
              <span className="text-zinc-500">foundation.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-7"
          >
            <div className="flex gap-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                <GraduationCap size={19} className="text-zinc-400" />
              </div>

              <div>
                <p className="text-xs uppercase tracking-widest text-zinc-600">
                  2022 — 2026
                </p>

                <h3 className="mt-2 text-lg font-medium text-white">
                  B.Tech in Computer Science & Engineering
                </h3>

                <p className="mt-1 text-sm text-zinc-500">
                  Health Informatics
                </p>

                <p className="mt-4 text-sm text-zinc-500">
                  VIT Bhopal University
                </p>

                <div className="mt-5 inline-flex rounded-full border border-white/10 px-3 py-1.5 text-xs text-zinc-400">
                  CGPA: 8.86 / 10
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Education;