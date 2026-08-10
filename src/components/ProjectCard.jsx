import { motion } from "framer-motion";
import { ArrowUpRight, GitBranch } from "lucide-react";

function ProjectCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
      }}
      className="group overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.025] transition-all duration-500 hover:-translate-y-1 hover:border-white/[0.15] hover:bg-white/[0.04]"
    >
      {/* Project image */}
      <div className="relative aspect-[16/9] overflow-hidden bg-[#101014]">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} project screenshot`}
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="text-sm text-zinc-700">
              Project preview
            </span>
          </div>
        )}

        {/* Image overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />

        {/* Number */}
        <span className="absolute left-5 top-5 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-[10px] font-medium tracking-widest text-zinc-300 backdrop-blur-md">
          {project.number}
        </span>

        {/* Category */}
        <span className="absolute right-5 top-5 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-[10px] text-zinc-300 backdrop-blur-md">
          {project.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-medium tracking-tight text-white">
              {project.title}
            </h3>

            <p className="mt-3 max-w-xl text-sm leading-6 text-zinc-500">
              {project.description}
            </p>
          </div>

          {/* Result */}
          <div className="hidden shrink-0 text-right sm:block">
            <p className="text-[10px] uppercase tracking-widest text-zinc-600">
              Result
            </p>

            <p className="mt-1 text-sm font-medium text-zinc-300">
              {project.result}
            </p>
          </div>
        </div>

        {/* Mobile result */}
        <div className="mt-5 sm:hidden">
          <p className="text-[10px] uppercase tracking-widest text-zinc-600">
            Result
          </p>

          <p className="mt-1 text-sm font-medium text-zinc-300">
            {project.result}
          </p>
        </div>

        {/* Technologies */}
        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-lg border border-white/[0.07] bg-black/20 px-2.5 py-1.5 text-[11px] text-zinc-500"
            >
              {technology}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="mt-7 flex items-center gap-3 border-t border-white/[0.06] pt-5">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="group/link flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-zinc-300 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.07] hover:text-white"
          >
            <GitBranch size={15} />
            GitHub
            <ArrowUpRight
              size={13}
              className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
            />
          </a>

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-medium text-black transition-all duration-300 hover:-translate-y-0.5"
            >
              Live Demo
              <ArrowUpRight size={13} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default ProjectCard;