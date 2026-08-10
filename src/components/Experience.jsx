import { motion } from "framer-motion";
import { ArrowUpRight, Briefcase } from "lucide-react";

function Experience() {
  return (
    <section
      id="experience"
      className="relative border-t border-white/[0.06] px-6 py-28 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
            04 / Experience
          </p>

          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Where I've{" "}
            <span className="text-zinc-500">worked and learned.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 sm:p-8 lg:p-10"
        >
          {/* Timeline line */}
          <div className="absolute bottom-10 left-[39px] top-10 hidden w-px bg-white/[0.08] sm:block" />

          <div className="relative grid gap-8 sm:grid-cols-[60px_1fr]">
            {/* Icon */}
            <div className="relative z-10 hidden sm:block">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0b0b0f]">
                <Briefcase size={17} className="text-zinc-400" />
              </div>
            </div>

            {/* Content */}
            <div>
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <p className="text-xs uppercase tracking-widest text-zinc-600">
                    Sep 2024 — Dec 2024
                  </p>

                  <h3 className="mt-2 text-xl font-medium text-white">
                    Data Analyst Intern
                  </h3>

                  <p className="mt-1 text-sm text-zinc-500">
                    PreProd Corp
                  </p>
                </div>

                <span className="w-fit rounded-full border border-white/10 px-3 py-1 text-[10px] text-zinc-500">
                  Internship
                </span>
              </div>

              <p className="mt-7 max-w-3xl text-sm leading-7 text-zinc-400">
                Worked on data preprocessing, machine-learning workflows,
                natural language processing, computer vision, and ETL
                tasks across real-world datasets.
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {[
                  "Preprocessed 1,000+ text samples",
                  "Built Seq2Seq sentiment model using PyTorch",
                  "Experimented with BERT-based sentiment analysis",
                  "Developed YOLOv8 mask detection workflow",
                  "Worked on ETL and data preparation",
                  "Explored practical ML workflows",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex gap-3 rounded-xl border border-white/[0.06] bg-black/10 p-3"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-500" />

                    <span className="text-xs leading-5 text-zinc-500">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-2">
                {[
                  "Python",
                  "PyTorch",
                  "BERT",
                  "YOLOv8",
                  "NLP",
                  "ETL",
                ].map((technology) => (
                  <span
                    key={technology}
                    className="rounded-lg border border-white/[0.07] px-2.5 py-1.5 text-[11px] text-zinc-500"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-5 flex justify-end"
        >
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-2 text-xs text-zinc-500 transition hover:text-white"
          >
            More details in my resume
            <ArrowUpRight
              size={13}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default Experience;