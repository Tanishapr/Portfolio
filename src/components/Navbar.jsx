import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full">
      <nav className="mx-auto mt-4 max-w-6xl px-4 sm:px-6">
        <div className="rounded-2xl border border-white/10 bg-[#0b0b0f]/80 px-4 py-3 shadow-2xl shadow-black/20 backdrop-blur-xl">
          
          <div className="flex items-center justify-between">
            
            {/* Logo */}
            <a
              href="#home"
              className="group flex items-center gap-2"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-sm font-bold text-black transition-transform duration-300 group-hover:rotate-6">
                TP
              </span>

              <span className="hidden text-sm font-medium text-white sm:block">
                Tanisha Priya
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden items-center gap-7 md:flex">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm text-zinc-400 transition-colors duration-200 hover:text-white"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Resume */}
            <a
              href="public/TanishaPriyaResume.pdf"
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:border-white/20 hover:bg-white/[0.08] md:flex"
            >
              Resume
              <ArrowUpRight size={15} />
            </a>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-lg p-2 text-zinc-300 transition hover:bg-white/5 hover:text-white md:hidden"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <div className="mt-4 border-t border-white/10 pt-4 md:hidden">
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="rounded-xl px-3 py-3 text-sm text-zinc-400 transition hover:bg-white/5 hover:text-white"
                  >
                    {link.name}
                  </a>
                ))}

                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 flex items-center justify-between rounded-xl bg-white px-3 py-3 text-sm font-medium text-black"
                >
                  Resume
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;