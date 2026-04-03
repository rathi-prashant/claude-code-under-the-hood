import SectionContent, { Heading, SubList, InfoBox, CodeBlock } from "../SectionContent";

export default function Section5() {
  return (
    <SectionContent>
      <p className="text-lg text-white/80 font-semibold">The showstopper section.</p>

      {/* BUDDY */}
      <div className="mt-4 border border-pink-500/20 bg-pink-500/[0.03] rounded-xl p-4 md:p-5">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-2xl">🐾</span>
          <h3 className="text-lg font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">BUDDY — Tamagotchi Pet System</h3>
        </div>
        <p className="text-white/60 text-sm mb-3">A full virtual companion system hidden in the codebase.</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-3">
          {["18 species", "Deterministic gacha", "1% legendary rarity", "1% shiny chance", "ASCII sprites", "Hats & eye styles"].map((f) => (
            <div key={f} className="bg-white/[0.04] rounded px-2.5 py-1.5 text-xs text-white/70">{f}</div>
          ))}
        </div>
        <p className="text-white/60 text-sm"><strong className="text-white">5 stats:</strong> Debugging · Patience · Chaos · Wisdom · Snark</p>
        <InfoBox variant="default">
          Buddy bones and rarity are generated from hashed identity values, so users cannot fake rare pets by editing config.
        </InfoBox>
      </div>

      {/* KAIROS */}
      <div className="mt-4 border border-cyan-500/20 bg-cyan-500/[0.03] rounded-xl p-4 md:p-5">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-2xl">👁</span>
          <h3 className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">KAIROS — Always-On Claude</h3>
        </div>
        <p className="text-white/60 text-sm mb-3">A persistent assistant that does not wait for you to type.</p>
        <SubList items={[
          "Watches and logs activity",
          "Acts proactively",
          "Receives regular <tick> prompts",
          "Maintains append-only daily logs",
          "Uses a 15-second blocking budget",
          "Stays concise in Brief Mode",
        ]} />
        <p className="text-white/50 text-xs mt-3"><strong className="text-white">Exclusive tools:</strong> SendUserFileTool · PushNotificationTool · SubscribePRTool</p>
      </div>

      {/* ULTRAPLAN */}
      <div className="mt-4 border border-amber-500/20 bg-amber-500/[0.03] rounded-xl p-4 md:p-5">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-2xl">🧠</span>
          <h3 className="text-lg font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">ULTRAPLAN — 30-Minute Remote Planning</h3>
        </div>
        <p className="text-white/60 text-sm mb-3">Offloads complex planning to a remote CCR session using Opus 4.6. Polls every 3 seconds, has browser approval UI, and sends results back through a teleport-style handoff.</p>
      </div>

      {/* DREAM */}
      <div className="mt-4 border border-emerald-500/20 bg-emerald-500/[0.03] rounded-xl p-4 md:p-5">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-2xl">💤</span>
          <h3 className="text-lg font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Dream System — Claude Literally Dreams</h3>
        </div>
        <p className="text-white/60 text-sm mb-3">A background memory consolidation engine.</p>
        <Heading>Three-gate trigger</Heading>
        <SubList items={["24 hours since last dream", "5+ sessions since last dream", "Lock acquired"]} />
        <Heading>Four phases</Heading>
        <SubList items={["Orient", "Gather Recent Signal", "Consolidate", "Prune and Index"]} />
        <InfoBox>
          Keeps MEMORY.md under roughly 200 lines / 25KB. Dream subagent gets read-only bash access. This is not chat history — it is active memory maintenance.
        </InfoBox>
      </div>

      {/* UNDERCOVER */}
      <div className="mt-4 border border-red-500/20 bg-red-500/[0.03] rounded-xl p-4 md:p-5">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-2xl">🕶</span>
          <h3 className="text-lg font-bold bg-gradient-to-r from-red-400 to-pink-400 bg-clip-text text-transparent">Undercover Mode — "Do Not Blow Your Cover"</h3>
        </div>
        <SubList items={[
          "Removes internal naming from commits",
          "Strips AI branding and codenames",
          "Blocks obvious attribution",
          "Auto-activates for Anthropic employees unless repo is clearly internal",
        ]} />
        <InfoBox variant="warning">
          No force-OFF if the system is unsure. This strongly suggests internal teams actively use Claude Code in public open-source repositories.
        </InfoBox>
      </div>

      {/* COORDINATOR */}
      <div className="mt-4 border border-purple-500/20 bg-purple-500/[0.03] rounded-xl p-4 md:p-5">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-2xl">🤖</span>
          <h3 className="text-lg font-bold bg-gradient-to-r from-purple-400 to-violet-400 bg-clip-text text-transparent">Coordinator Mode — Multi-Agent Swarm</h3>
        </div>
        <Heading>Workflow</Heading>
        <div className="flex flex-wrap gap-2">
          {["Research", "Synthesis", "Implementation", "Verification"].map((s, i) => (
            <span key={s} className="flex items-center gap-1.5">
              <span className="bg-purple-500/20 text-purple-300 text-xs font-mono px-2.5 py-1 rounded-full">{s}</span>
              {i < 3 && <span className="text-white/20">→</span>}
            </span>
          ))}
        </div>
        <SubList items={[
          "Launches workers in parallel",
          "Uses shared scratchpad",
          "Passes XML-style task notifications",
          "Supports agent teams and swarm panes",
          "Color-coded team layouts",
        ]} />
      </div>
    </SectionContent>
  );
}