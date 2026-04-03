import SectionContent, { Heading, SubList, InfoBox } from "../SectionContent";

export default function Section3() {
  return (
    <SectionContent>
      <p>Claude Code is built as a layered system with modular architecture, feature-gated to the bone.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 my-4">
        {[
          { name: "CLI Layer", desc: "Commander.js, 50+ flags, subcommands" },
          { name: "React Terminal UI", desc: "Ink-based renderer, permission dialogs, custom components" },
          { name: "Command Layer", desc: "80+ slash commands, remote-safe and bridge-safe subsets" },
          { name: "Agent Orchestration", desc: "Coordinator, worker agents, team and swarm modes" },
          { name: "Tool Registry", desc: "54 total tools, schema cache, runtime filtering, MCP merge" },
          { name: "Core Services", desc: "MCP client, plugin system, hooks, LSP, IDE integration" },
          { name: "Memory & Persistence", desc: "autoDream, MEMORY.md, session storage" },
          { name: "Security & Permissions", desc: "Risk classifier, protected files, trust system, path validation" },
          { name: "API & Transport", desc: "Anthropic API, Bedrock, Vertex, Foundry, remote CCR sessions" },
        ].map((layer) => (
          <div key={layer.name} className="bg-white/[0.03] border border-white/[0.06] rounded-lg p-3">
            <p className="text-white font-semibold text-sm">{layer.name}</p>
            <p className="text-white/50 text-xs mt-1">{layer.desc}</p>
          </div>
        ))}
      </div>

      <Heading>Tech stack</Heading>
      <div className="flex flex-wrap gap-2">
        {["Bun", "TypeScript", "React (Ink)", "Commander.js", "GrowthBook"].map((t) => (
          <span key={t} className="text-xs font-mono bg-purple-500/10 text-purple-300 px-2.5 py-1 rounded-full border border-purple-500/20">{t}</span>
        ))}
      </div>

      <Heading>Important architectural decisions</Heading>
      <SubList items={[
        "Compile-time elimination instead of only runtime flags",
        "Modular prompt construction with cached sections",
        "Multi-provider model support",
        "Process isolation for subagents and workers",
        "A filtered tool pool instead of one flat always-exposed tool list",
      ]} />
    </SectionContent>
  );
}