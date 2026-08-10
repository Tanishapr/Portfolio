import { motion } from "framer-motion";
import {
  Search,
  Database,
  Lightbulb,
  Rocket,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Understand",
    description:
      "Start by understanding the problem, the available data, and what a useful outcome should look like.",
  },
  {
    number: "02",
    icon: Database,
    title: "Prepare",
    description:
      "Clean, explore, and structure the data before choosing a modelling or analytical approach.",
  },
  {
    number: "03",
    icon: Lightbulb,
    title: "Build",
    description:
      "Experiment with appropriate analytical or machine-learning techniques and evaluate the results.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Deliver",
    description:
      "Turn the result into something understandable, practical, and usable.",
  },
];

function Approach() {
  return (
    <section
      id="approach"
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
            05 / Approach
          </p>

          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            From messy data to{" "}
            <span className="text-zinc-500">useful outcomes.</span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-500">
            I prefer a practical approach: understand the problem first,
            then choose the technology that actually helps solve it.
          </p>
        </motion.div>

        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="group relative rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.15]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                    <Icon
                      size={17}
                      className="text-zinc-500 transition-colors group-hover:text-white"
                    />
                  </div>

                  <span className="text-xs text-zinc-700">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-7 font-medium text-white">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-zinc-500">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Approach;