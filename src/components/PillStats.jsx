import { motion } from "framer-motion";

const stats = [
  { label: "main.tsx", value: "785KB", color: "from-cyan-400 to-blue-500" },
  { label: "Tools", value: "54", color: "from-purple-400 to-pink-500" },
  { label: "Commands", value: "80+", color: "from-pink-500 to-rose-500" },
  { label: "Buddy Species", value: "18", color: "from-emerald-400 to-cyan-400" },
  { label: "Beta Headers", value: "13+", color: "from-amber-400 to-orange-500" },
];

export default function PillStats() {
  return (
    <section className="py-12 px-4">
      <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-3 md:gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
            className="flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-sm px-5 py-2.5"
          >
            <span className={`text-lg md:text-xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent font-mono`}>
              {stat.value}
            </span>
            <span className="text-xs md:text-sm text-white/50">{stat.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}