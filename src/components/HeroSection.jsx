import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const HERO_IMAGE = "https://static.base44.io/img/e186546f9d90.png";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMAGE}
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f0f0f]/60 via-[#0f0f0f]/80 to-[#0f0f0f]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-sm md:text-base uppercase tracking-[0.3em] text-cyan-400 font-mono mb-6">
            Source Code Exposé
          </p>
          <h1 className="text-10xl sm:text-5xl md:text-7xl font-extrabold leading-[1.05] mb-6">
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
              Claude Code
            </span>
            <br />
            <span className="text-white">Under the Hood</span>
          </h1>
          <p className="text-base md:text-lg text-white/60 max-w-2xl mx-auto leading-relaxed">
            The entire source code leaked via an npm sourcemap —{" "}
            <span className="text-white/90">here is everything we found</span>
          </p>

          <div className="mt-10 flex justify-center">
            <a
              href="https://www.linkedin.com/in/prashantrathi1/"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center gap-4"
            >
              {/* Left line */}
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-white/20" />

              {/* Avatar + text block */}
              <div className="flex items-center gap-3 px-4 py-2 rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-md group-hover:border-white/[0.18] group-hover:bg-white/[0.06] transition-all duration-300">
                <div className="relative">
                  <img
                    src="https://media.base44.com/images/public/69ceda0dcf537aae99ad0c93/b2e2162da_1762943550547.jpeg"
                    alt="Prashant Rathi"
                    className="w-9 h-9 rounded-full object-cover ring-2 ring-white/10 group-hover:ring-white/25 transition-all duration-300"
                  />
                  <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-[#0077b5] rounded-full flex items-center justify-center">
                    <svg className="w-2 h-2 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                  </div>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-white/35 font-mono">Follow me on</p>
                  <p className="text-sm font-semibold text-white/85 group-hover:text-white transition-colors duration-200 leading-tight">Prashant Rathi</p>
                </div>
              </div>

              {/* Right line */}
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-white/20" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll CTA */}
      <motion.div
        className="absolute bottom-8 z-10 flex flex-col items-center gap-2 cursor-pointer"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: "smooth" })}
      >
        <span className="text-xs uppercase tracking-widest text-white/40 font-mono">
          Scroll to explore
        </span>
        <ChevronDown className="w-5 h-5 text-white/40" />
      </motion.div>
    </section>
  );
}