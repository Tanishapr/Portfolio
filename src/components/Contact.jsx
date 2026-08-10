import { motion } from "framer-motion";
import {
    ArrowUpRight,
    Mail,
    GitBranch,
    UserRound,
  } from "lucide-react";

function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.06] px-6 py-32 sm:px-10 lg:px-16"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.025] blur-[120px]" />

      <div className="relative mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
            06 / Contact
          </p>

          <h2 className="text-4xl font-semibold tracking-[-0.03em] text-white sm:text-6xl">
            Let's build something{" "}
            <span className="text-zinc-500">useful.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-zinc-500 sm:text-base">
            I'm open to opportunities in data analytics, machine learning,
            AI, and related roles. If you have an interesting problem or
            opportunity, I'd be happy to connect.
          </p>

          <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=priyatanisha99@gmail.com"
  target="_blank"
  rel="noreferrer"
          >
            <Mail size={16} />
            Get in touch
            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>

          <div className="mt-12 flex justify-center gap-3">
            <a
              href="https://github.com/Tanishapr"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-500 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.07] hover:text-white"
            >
              <GitBranch size={17} />
            </a>

            <a
              href="https://www.linkedin.com/in/tanisha-priy00b5b324ba-/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-500 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.07] hover:text-white"
            >
              <UserRound size={17} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;