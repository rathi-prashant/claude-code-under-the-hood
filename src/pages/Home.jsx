import TopBar from "../components/TopBar";
import HeroSection from "../components/HeroSection";
import PillStats from "../components/PillStats";
import AccordionSection from "../components/AccordionSection";
import Section1 from "../components/sections/Section1";
import Section2 from "../components/sections/Section2";
import Section3 from "../components/sections/Section3";
import Section4 from "../components/sections/Section4";
import Section5 from "../components/sections/Section5";
import Section6 from "../components/sections/Section6";
import Section7 from "../components/sections/Section7";
import Section8 from "../components/sections/Section8";
import Section9 from "../components/sections/Section9";
import { Section10, Section11, Section12, Section13, Section14, Section15 } from "../components/sections/Section10to15";
import {
  Terminal, Bug, Layers, Zap, Sparkles, Wrench,
  Command, Flag, Shield, Tag, BookOpen, Briefcase,
  Telescope, AlertTriangle, Info,
} from "lucide-react";

const sections = [
  { title: "What Claude Code Really Is", subtitle: "Not a wrapper. A full AI operating system in your terminal.", icon: Terminal, content: Section1, defaultOpen: true },
  { title: "How the Leak Happened", subtitle: "An accidental full-source release through a sourcemap.", icon: Bug, content: Section2 },
  { title: "Architecture Overview", subtitle: "Modular. Layered. Feature-gated to the bone.", icon: Layers, content: Section3 },
  { title: "How It Works", subtitle: "Startup in 135ms. Modular cached prompts. Dead code eliminated at build time.", icon: Zap, content: Section4 },
  { title: "The Secret Features", subtitle: "The showstopper section.", icon: Sparkles, content: Section5 },
  { title: "Complete Tool Registry", subtitle: "Source of truth: getAllBaseTools().", icon: Wrench, content: Section6 },
  { title: "Slash Commands Registry", subtitle: "A second control surface hiding in plain sight.", icon: Command, content: Section7 },
  { title: "Feature Flags & Beta Headers", subtitle: "What is hidden, unreleased, and removed from public builds.", icon: Flag, content: Section8 },
  { title: "Security & Permission System", subtitle: "Four permission modes. Risk classification. Named safety ownership.", icon: Shield, content: Section9 },
  { title: "Internal Codenames & Culture", subtitle: "Animal names, hidden projects, and internal lore everywhere.", icon: Tag, content: Section10 },
  { title: "Developer Quick Reference", subtitle: "50+ CLI flags, hooks everywhere, plugins from marketplace or session.", icon: BookOpen, content: Section11 },
  { title: "Real Use Cases", subtitle: "From solo coding to multi-agent engineering.", icon: Briefcase, content: Section12 },
  { title: "What Is Coming Next", subtitle: "Future and unreleased systems found in the code.", icon: Telescope, content: Section13 },
  { title: "Safety and Limitations", subtitle: "Powerful, but not unlimited.", icon: AlertTriangle, content: Section14 },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white">
      <TopBar />
      <HeroSection />
      <PillStats />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pb-24">
        <div className="border border-white/[0.06] rounded-2xl bg-white/[0.01] backdrop-blur-sm overflow-hidden">
          {sections.map((s, i) => {
            const Content = s.content;
            return (
              <AccordionSection
                key={i}
                number={i + 1}
                title={s.title}
                subtitle={s.subtitle}
                icon={s.icon}
                defaultOpen={s.defaultOpen}
              >
                <Content />
              </AccordionSection>
            );
          })}
        </div>
      </main>
    </div>
  );
}