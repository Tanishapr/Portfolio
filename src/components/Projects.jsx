import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import { projects } from "../data/projects";

function Projects() {
  return (
    <section
      id="projects"
      className="relative border-t border-white/[0.06] px-6 py-28 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
              03 / Projects
            </p>

            <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Selected work{" "}
              <span className="text-zinc-500">
                and things I've built.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-6 text-zinc-500 md:text-right">
            A selection of projects across machine learning, AI,
            data analytics, and application development.
          </p>
        </motion.div>

        {/* Projects */}
        <div className="grid gap-5">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;