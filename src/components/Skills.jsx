import { motion } from "framer-motion";
import {
  BarChart3,
  Brain,
  Code2,
  Database,
  Wrench,
} from "lucide-react";

const skillGroups = [
  {
    icon: BarChart3,
    title: "Data & Analytics",
    description: "Working with data from preparation to insight.",
    skills: [
      "Python",
      "SQL",
      "Pandas",
      "NumPy",
      "Data Preprocessing",
      "ETL",
    ],
  },
  {
    icon: Brain,
    title: "Machine Learning",
    description: "Building and evaluating predictive models.",
    skills: [
      "Scikit-learn",
      "XGBoost",
      "Regression",
      "Classification",
      "Model Evaluation",
      "SHAP",
    ],
  },
  {
    icon: Brain,
    title: "AI & Deep Learning",
    description: "Exploring modern AI applications.",
    skills: [
      "PyTorch",
      "TensorFlow",
      "CNN",
      "NLP",
      "BERT",
      "YOLOv8",
      "Seq2Seq",
    ],
  },
  {
    icon: Code2,
    title: "Development",
    description: "Building applications around data and AI.",
    skills: [
      "React.js",
      "Node.js",
      "JavaScript",
      "Streamlit",
      "PostgreSQL",
      "HTML/CSS",
    ],
  },
  {
    icon: Wrench,
    title: "Tools",
    description: "Tools I use throughout the development workflow.",
    skills: ["Git", "GitHub", "Jupyter", "VS Code"],
  },
];

function Skills() {
  return (
    <section
      id="skills"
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
            02 / Skills
          </p>

          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Tools I use to turn{" "}
            <span className="text-zinc-500">ideas into solutions.</span>
          </h2>
        </motion.div>

        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                whileHover={{ y: -4 }}
                className={`rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 transition-all duration-300 hover:border-white/[0.15] hover:bg-white/[0.04] ${
                  index === 0 ? "lg:col-span-2" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                    <Icon size={18} className="text-zinc-400" />
                  </div>

                  <div>
                    <h3 className="font-medium text-white">
                      {group.title}
                    </h3>

                    <p className="mt-0.5 text-xs text-zinc-600">
                      {group.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/[0.07] bg-black/20 px-2.5 py-1.5 text-xs text-zinc-400 transition-colors hover:border-white/15 hover:text-zinc-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;