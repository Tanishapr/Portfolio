import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-32 sm:px-10 lg:px-16"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-purple-500/10 blur-[140px]" />

      {/* Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        
        {/* Left side */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-zinc-600" />
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
              Data • AI • Analytics
            </span>
          </div>

          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
            Turning data into{" "}
            <span className="bg-gradient-to-r from-white via-zinc-300 to-zinc-500 bg-clip-text text-transparent">
              useful,
            </span>{" "}
            intelligent solutions.
          </h1>

          <p className="mt-7 max-w-xl text-base leading-7 text-zinc-400 sm:text-lg">
            I'm Tanisha Priya, a Computer Science graduate focused on
            Data Analytics and AI/ML. I build data-driven applications,
            predictive models, and practical AI solutions.
          </p>

          {/* <div className="mt-9 flex flex-wrap gap-3"> */}
            {/* <a
              href="#projects"
              className="group flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-medium text-black transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-white/10"
            >
              View Projects
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.07]"
            >
              Download Resume
            </a>
          </div> */}

          {/* Technologies */}
          <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-zinc-500">
            <span>Python</span>
            <span>SQL</span>
            <span>Machine Learning</span>
            <span>PyTorch</span>
            <span>TensorFlow</span>
            <span>PostgreSQL</span>
          </div>
        </motion.div>

        {/* Right visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative mx-auto h-[380px] w-full max-w-[440px]"
        >
          {/* Outer circle */}
          <div className="absolute inset-10 rounded-full border border-white/10" />

          <div className="absolute inset-20 rounded-full border border-white/[0.06]" />

          {/* Connection lines */}
          <div className="absolute left-1/2 top-1/2 h-[1px] w-[260px] -translate-x-1/2 rotate-[-30deg] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          <div className="absolute left-1/2 top-1/2 h-[1px] w-[260px] -translate-x-1/2 rotate-[30deg] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          <div className="absolute left-1/2 top-1/2 h-[220px] w-[1px] -translate-x-1/2 -translate-y-1/2 rotate-[40deg] bg-gradient-to-b from-transparent via-white/20 to-transparent" />

          {/* Center node */}
          <motion.div
            animate={{
              scale: [1, 1.08, 1],
              boxShadow: [
                "0 0 0 rgba(255,255,255,0)",
                "0 0 35px rgba(255,255,255,0.12)",
                "0 0 0 rgba(255,255,255,0)",
              ],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute left-1/2 top-1/2 z-10 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#111116]"
          >
            <div className="text-center">
              <div className="text-xs font-semibold text-white">DATA</div>
              <div className="mt-1 text-[9px] uppercase tracking-widest text-zinc-500">
                → insight
              </div>
            </div>
          </motion.div>

          {/* Nodes */}
          {[
            { label: "ML", x: "8%", y: "22%", delay: 0 },
            { label: "SQL", x: "78%", y: "18%", delay: 0.5 },
            { label: "AI", x: "82%", y: "70%", delay: 1 },
            { label: "NLP", x: "10%", y: "72%", delay: 1.5 },
          ].map((node) => (
            <motion.div
              key={node.label}
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: node.delay,
                ease: "easeInOut",
              }}
              style={{ left: node.x, top: node.y }}
              className="absolute flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-xs font-medium text-zinc-300 backdrop-blur-sm"
            >
              {node.label}
            </motion.div>
          ))}

          {/* Floating data points */}
          <motion.div
            animate={{ opacity: [0.2, 0.8, 0.2] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute right-[25%] top-[45%] h-1.5 w-1.5 rounded-full bg-white"
          />

          <motion.div
            animate={{ opacity: [0.8, 0.2, 0.8] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="absolute bottom-[25%] left-[35%] h-1.5 w-1.5 rounded-full bg-white"
          />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-zinc-600 transition hover:text-zinc-300"
        aria-label="Scroll to about"
      >
        <ArrowDown size={18} />
      </motion.a>
    </section>
  );
}

export default Hero;