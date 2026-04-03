import { useState, useRef, useEffect } from "react";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export default function ClickableTag({ label, definition, color = "default" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const colorMap = {
    emerald: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20 hover:bg-emerald-500/20",
    cyan: "bg-cyan-500/10 text-cyan-300 border-cyan-500/20 hover:bg-cyan-500/20",
    amber: "bg-amber-500/10 text-amber-300 border-amber-500/20 hover:bg-amber-500/20",
    purple: "bg-purple-500/10 text-purple-300 border-purple-500/20 hover:bg-purple-500/20",
    pink: "bg-pink-500/10 text-pink-300 border-pink-500/20 hover:bg-pink-500/20",
    red: "bg-red-500/10 text-red-300 border-red-500/20 hover:bg-red-500/20",
    default: "bg-white/[0.04] text-white/60 border-white/[0.06] hover:bg-white/[0.08] hover:text-white/80",
  };

  useEffect(() => {
    if (!open) return;
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  return (
    <span ref={ref} className="relative inline-block">
      <button
        onClick={() => setOpen(!open)}
        className={`text-[11px] font-mono px-2.5 py-1 rounded border transition-all cursor-pointer ${colorMap[color] || colorMap.default} ${open ? "ring-1 ring-white/20" : ""}`}
      >
        {label}
      </button>

      <AnimatePresence>
        {open && definition && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className="absolute z-50 left-0 top-full mt-2 w-72 sm:w-80 bg-[#1a1a1a] border border-white/[0.12] rounded-xl shadow-2xl shadow-black/60 p-4"
            style={{ minWidth: "260px" }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-white font-mono">{label}</span>
              <button onClick={() => setOpen(false)} className="text-white/30 hover:text-white/70 transition-colors">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs text-white/60 leading-relaxed whitespace-pre-line">{definition}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
}