export default function SectionContent({ children }) {
    return (
      <div className="prose prose-invert max-w-none text-sm md:text-base leading-relaxed text-white/70 space-y-4">
        {children}
      </div>
    );
  }
  
  export function Heading({ children }) {
    return (
      <h3 className="text-base md:text-lg font-semibold text-white mt-6 mb-2">{children}</h3>
    );
  }
  
  export function SubList({ items }) {
    return (
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 list-none pl-0">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2 text-white/60 text-sm">
            <span className="text-cyan-400 mt-0.5 shrink-0">›</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    );
  }
  
  export function CodeBlock({ children }) {
    return (
      <code className="inline bg-white/[0.06] text-cyan-300 px-1.5 py-0.5 rounded text-xs font-mono">
        {children}
      </code>
    );
  }
  
  export function InfoBox({ title, children, variant = "default" }) {
    const borderColor = variant === "warning" ? "border-amber-500/30" : variant === "success" ? "border-emerald-500/30" : "border-purple-500/30";
    return (
      <div className={`border-l-2 ${borderColor} bg-white/[0.02] rounded-r-lg p-4 my-4`}>
        {title && <p className="text-white font-semibold text-sm mb-1">{title}</p>}
        <div className="text-white/60 text-sm">{children}</div>
      </div>
    );
  }