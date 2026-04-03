import SectionContent, { Heading, SubList, InfoBox, CodeBlock } from "../SectionContent";

export default function Section1() {
  return (
    <SectionContent>
      <p>
        From the outside, Claude Code looks like a polished CLI. Inside, it is much bigger: a <CodeBlock>785KB main.tsx</CodeBlock> entry point, a custom React terminal UI built with Ink, a 54-tool execution layer, an 80+ slash command system, a multi-agent orchestration engine, a background memory system called <strong className="text-white">Dream</strong>, and even a hidden Tamagotchi-style companion.
      </p>

      <Heading>At its core, Claude Code is:</Heading>
      <SubList items={[
        "An agentic coding assistant that can read, write, search, browse, and execute",
        "A multi-agent coordinator that can spawn and manage parallel workers",
        "A persistent memory system that consolidates learning across sessions",
        "A plugin platform with marketplace, hooks, and extensions",
        "An MCP client supporting stdio, SSE, and WebSocket transports",
        "A bridge to claude.ai with JWT auth and remote sessions",
        "A tool operating system whose visible surface is only a filtered slice of the real codebase",
      ]} />

      <Heading>Key facts</Heading>
      <SubList items={[
        "Built with Bun bundler + TypeScript",
        "Uses React (Ink) for terminal UI rendering",
        "Uses Commander.js for CLI argument parsing",
        "Uses GrowthBook for runtime feature flagging",
        "Internal project codename: Tengu",
        "Leak surfaced on March 31, 2026 through a shipped .map sourcemap file",
      ]} />

      <InfoBox title="Key takeaway">
        Claude Code is not just a coding CLI. It is a full terminal-native AI runtime with tools, permissions, memory, orchestration, plugins, commands, and hidden internal systems.
      </InfoBox>
    </SectionContent>
  );
}