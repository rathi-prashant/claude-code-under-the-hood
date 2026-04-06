import { useEffect, useState } from "react";
import { Eye } from "lucide-react";
import { motion } from "framer-motion";

const STORAGE_KEY = "site_visitor_count";

export default function TopBar() {
  const [count, setCount] = useState(null);

  useEffect(() => {
    const prev = parseInt(localStorage.getItem(STORAGE_KEY) || "0", 10);
    const next = prev + 1;
    localStorage.setItem(STORAGE_KEY, String(next));
    setCount(next);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-3 pointer-events-none">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-[#0f0f0f]/70 backdrop-blur-md px-4 py-1.5"
      >
        <Eye className="w-3.5 h-3.5 text-cyan-400/70" strokeWidth={2} />
        <span className="text-[11px] uppercase tracking-[0.2em] text-white/35 font-mono">
          Visitors
        </span>
        <div className="w-px h-3 bg-white/10" />
        {count !== null ? (
          <span className="text-sm font-bold font-mono bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            {count.toLocaleString()}
          </span>
        ) : (
          <span className="text-sm font-bold font-mono text-white/20">—</span>
        )}
      </motion.div>
    </div>
  );
}
