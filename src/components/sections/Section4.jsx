import SectionContent, { Heading, SubList, InfoBox, CodeBlock } from "../SectionContent";

export default function Section4() {
  return (
    <SectionContent>
      <Heading>Startup sequence</Heading>
      <div className="space-y-1 font-mono text-xs text-white/60 bg-white/[0.03] rounded-lg p-4 border border-white/[0.06]">
        {[
          "profileCheckpoint('main_tsx_entry')",
          "startMdmRawRead() → MDM subprocesses in parallel",
          "startKeychainPrefetch() → OAuth and API key prefetch in parallel",
          "Heavy imports load",
          "init() → migrations, settings, GrowthBook, analytics",
          "Trust dialog and setup screens run",
          "Main loop begins",
        ].map((step, i) => (
          <div key={i} className="flex items-start gap-2">
            <span className="text-emerald-400 shrink-0">{i + 1}.</span>
            <span>{step}</span>
          </div>
        ))}
      </div>

      <Heading>Prompt architecture</Heading>
      <p>The system prompt is not one string. It is assembled from cached sections:</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-3">
        <div className="bg-white/[0.03] border border-white/[0.06] rounded-lg p-3">
          <p className="text-white font-semibold text-xs mb-2">Static sections</p>
          <SubList items={["intro", "system info", "tools", "style", "output efficiency"]} />
        </div>
        <div className="bg-white/[0.03] border border-white/[0.06] rounded-lg p-3">
          <p className="text-white font-semibold text-xs mb-2">Dynamic sections</p>
          <SubList items={["session guidance", "memory", "environment info", "language", "MCP instructions", "scratchpad"]} />
        </div>
      </div>

      <InfoBox variant="warning">
        There is a function called <CodeBlock>DANGEROUS_uncachedSystemPromptSection()</CodeBlock> — that name alone says a lot about how carefully they manage prompt caching.
      </InfoBox>

      <Heading>Build behavior</Heading>
      <p>Claude Code uses Bun's <CodeBlock>feature()</CodeBlock> system for compile-time gating. Examples: <CodeBlock>feature('KAIROS')</CodeBlock>, <CodeBlock>feature('BUDDY')</CodeBlock>, <CodeBlock>feature('COORDINATOR_MODE')</CodeBlock></p>

      <Heading>Token and cost management</Heading>
      <SubList items={[
        "Uses tokenCountWithEstimation()",
        "Watches for a 200K token threshold",
        "Tracks price via calculateUSDCost()",
        "Supports large context betas including 1M token headers",
      ]} />
    </SectionContent>
  );
}