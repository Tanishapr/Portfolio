function Footer() {
    return (
      <footer className="border-t border-white/[0.06] px-6 py-8 sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-xs text-zinc-600 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Tanisha Priya. All rights reserved.
          </p>
  
          <p>
            Built with React, Tailwind CSS & Framer Motion.
          </p>
        </div>
      </footer>
    );
  }
  
  export default Footer;