import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react";

export default function AccordionSection({ number, title, subtitle, icon: Icon, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-white/[0.06] last:border-b-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 md:gap-5 py-5 md:py-6 px-1 text-left group transition-colors hover:bg-white/[0.02] rounded-lg"
      >
        <span className="text-xs font-mono text-white/20 w-6 md:w-8 shrink-0 text-right">
          {String(number).padStart(2, "0")}
        </span>
        {Icon && (
          <div className="hidden md:flex w-9 h-9 rounded-lg bg-gradient-to-br from-purple-500/20 to-cyan-500/20 items-center justify-center shrink-0">
            <Icon className="w-4 h-4 text-cyan-400" />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <h2 className="text-base md:text-xl font-bold text-white group-hover:text-cyan-300 transition-colors truncate">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs md:text-sm text-white/40 mt-0.5 truncate">{subtitle}</p>
          )}
        </div>
        <motion.div
          animate={{ rotate: open ? 90 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0"
        >
          <ChevronRight className="w-5 h-5 text-white/30" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="pl-10 md:pl-[4.5rem] pr-2 pb-6 md:pb-8">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}