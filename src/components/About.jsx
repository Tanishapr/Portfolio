import { motion } from "framer-motion";
import { Database, Brain, Code2, BarChart3 } from "lucide-react";

const focusAreas = [
  {
    icon: Database,
    number: "01",
    title: "Data Analytics",
    description:
      "Working with data to uncover patterns, generate insights, and support better decisions.",
  },
  {
    icon: Brain,
    number: "02",
    title: "Machine Learning",
    description:
      "Building and evaluating predictive models for practical problems.",
  },
  {
    icon: Code2,
    number: "03",
    title: "AI Applications",
    description:
      "Exploring NLP, computer vision, and intelligent applications.",
  },
  {
    icon: BarChart3,
    number: "04",
    title: "Data Products",
    description:
      "Turning analytical and machine-learning workflows into usable applications.",
  },
];

function About() {
  return (
    <section
      id="about"
      className="relative border-t border-white/[0.06] px-6 py-28 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
            01 / About
          </p>

          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            A little about{" "}
            <span className="text-zinc-500">what I do.</span>
          </h2>
        </motion.div>

        {/* Main content */}
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          {/* About text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-lg leading-8 text-zinc-300">
              I'm a Computer Science graduate specializing in Health
              Informatics, with hands-on experience across data analytics,
              machine learning, NLP, computer vision, and application
              development.
            </p>

            <p className="mt-6 leading-7 text-zinc-500">
              During my Data Analyst internship, I worked with real-world
              datasets and machine-learning workflows involving text
              preprocessing, sentiment analysis, object detection, and ETL.
            </p>

            <p className="mt-6 leading-7 text-zinc-500">
              My projects have allowed me to explore problems ranging from
              predictive analytics and medical AI to financial inclusion and
              explainable machine learning.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {[
                "Problem Solving",
                "Data Driven",
                "Continuous Learning",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-zinc-400"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Focus cards */}
          <div className="grid gap-3 sm:grid-cols-2">
            {focusAreas.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                  whileHover={{ y: -4 }}
                  className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 transition-colors duration-300 hover:border-white/[0.15] hover:bg-white/[0.04]"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                      <Icon
                        size={18}
                        className="text-zinc-400 transition-colors group-hover:text-white"
                      />
                    </div>

                    <span className="text-xs text-zinc-700">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-medium text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-zinc-500">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;