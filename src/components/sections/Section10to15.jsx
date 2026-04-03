import React from "react";
import SectionContent, { Heading, SubList, InfoBox, CodeBlock } from "../SectionContent";
import ClickableTag from "../ClickableTag";

export function Section10() {
  const codenames = [
    { name: "Tengu", emoji: "👹", def: "The main Claude Code project codename. Tengu is a supernatural creature from Japanese folklore — a trickster spirit with great intelligence and cunning. A fitting codename for an AI that hides its full capabilities." },
    { name: "Penguin Mode", emoji: "🐧", def: "Internal name for Fast Mode. When enabled, Claude Code uses a faster, cheaper model tier. Toggleable via /fast command." },
    { name: "Fennec", emoji: "🦊", def: "Early codename for Claude Opus. The fennec fox has enormous ears for detecting signals in a noisy desert — apt for a model tuned for deep reasoning." },
    { name: "Chicago", emoji: "🏙", def: "Codename for the Computer Use feature. Claude's ability to click, type, and screenshot GUIs like a human. Gated to Max/Pro subscription tier." },
    { name: "Capybara", emoji: "🐾", def: "Model codename used inside the Undercover logic. Substituted in commit messages and public references to hide Claude's involvement." },
    { name: "BUDDY", emoji: "🐶", def: "The Tamagotchi virtual companion system. 18 species, deterministic gacha rarity (bones hashed from identity so you can't fake rarity), 1% legendary/shiny chance, ASCII sprites, hats, 5 personality stats. Full launch May 2026." },
    { name: "KAIROS", emoji: "👁", def: "The always-on ambient assistant. Sends <tick> prompts on a timer, watches activity, acts proactively, maintains append-only daily logs, uses a 15-second blocking budget per cycle. Has exclusive tools: SendUserFileTool, PushNotificationTool, SubscribePRTool." },
    { name: "ULTRAPLAN", emoji: "🧠", def: "A 30-minute remote planning session using Opus 4.6 on cloud infrastructure. Polls every 3 seconds, browser approval UI, and teleports the result back into your local session." },
    { name: "Dream", emoji: "💤", def: "Background memory consolidation engine. Triggers after 24h or 5 sessions. Four phases: Orient → Gather Recent Signal → Consolidate → Prune and Index. Keeps MEMORY.md under 200 lines." },
    { name: "UNDERCOVER", emoji: "🕶", def: "Mode that strips Anthropic branding, codenames, and AI attribution from commits and PRs. Auto-activates for Anthropic employees in public repos. No force-OFF if unsure." },
    { name: "COORDINATOR", emoji: "🤖", def: "Multi-agent orchestration mode. Spawns parallel Research, Synthesis, Implementation, and Verification workers. Uses shared scratchpad, XML task notifications, color-coded terminal panes." },
  ];
  return (
    <SectionContent>
      <p>The codebase reveals a strong internal naming culture. Click any name to see the full story.</p>
      <div className="flex flex-wrap gap-2 mt-4">
        {codenames.map((c) => (
          <ClickableTag key={c.name} label={`${c.emoji} ${c.name}`} definition={c.def} color="amber" />
        ))}
      </div>
      <InfoBox>
        Animal names appear across feature flags, internal systems, model codenames, companion features, and memory systems. This is product culture directly in the code.
      </InfoBox>
    </SectionContent>
  );
}

export function Section11() {
  return (
    <SectionContent>
      <Heading>Useful CLI flags</Heading>
      <div className="flex flex-wrap gap-1.5">
        {["--model", "--effort", "--max-turns", "--max-budget-usd", "--dangerously-skip-permissions", "--mcp-config", "--print", "--bare", "--continue", "--resume", "--fork-session", "--from-pr", "--plugin-dir", "--agents", "--output-format", "--chrome", "--add-dir", "--betas", "--debug"].map((f) => (
          <span key={f} className="text-[11px] font-mono bg-white/[0.04] border border-white/[0.06] text-white/60 px-2 py-0.5 rounded">{f}</span>
        ))}
      </div>

      <Heading>Key environment variables</Heading>
      <div className="flex flex-wrap gap-1.5">
        {["ANTHROPIC_API_KEY", "CLAUDE_CODE_UNDERCOVER", "ENABLE_TOOL_SEARCH", "MAX_THINKING_TOKENS", "CLAUDE_CODE_DISABLE_FAST_MODE", "CLAUDE_CODE_COORDINATOR_MODE", "MAX_MCP_OUTPUT_TOKENS", "MCP_TIMEOUT", "CLAUDE_CODE_SIMPLE", "ENABLE_LSP_TOOL"].map((v) => (
          <span key={v} className="text-[11px] font-mono bg-cyan-500/10 text-cyan-300 px-2 py-0.5 rounded border border-cyan-500/20">{v}</span>
        ))}
      </div>

      <Heading>MCP integration</Heading>
      <div className="flex flex-wrap gap-1.5 mt-2">
        {[
          { label: "stdio", def: "Standard input/output transport. The MCP server runs as a child process and Claude communicates via stdin/stdout pipes. Most common transport for local tools." },
          { label: "SSE", def: "Server-Sent Events transport. The MCP server runs as an HTTP server and streams events to Claude Code. Used for remote or long-lived MCP connections." },
          { label: "WebSocket", def: "Bidirectional WebSocket transport. Enables real-time two-way communication between Claude Code and the MCP server. Used for interactive tools." },
          { label: "OAuth", def: "OAuth 2.0 authentication for MCP servers that require user identity. Claude Code handles the OAuth flow and stores tokens securely." },
          { label: "tool search", def: "ENABLE_TOOL_SEARCH feature: when many MCP tools are registered, Claude Code uses vector search to find the most relevant tools instead of passing all of them in every prompt." },
          { label: "resource access", def: "MCP servers can expose resources (files, APIs, database records) via URIs. Claude uses ListMcpResourcesTool and ReadMcpResourceTool to discover and read them." },
          { label: "enterprise allow/deny lists", def: "Admins can configure an allowlist or denylist of MCP server URLs via managed settings or MDM. Prevents Claude Code from connecting to unauthorized MCP servers." },
        ].map((item) => (
          <ClickableTag key={item.label} label={item.label} definition={item.def} color="cyan" />
        ))}
      </div>

      <Heading>Plugin system</Heading>
      <div className="flex flex-wrap gap-1.5 mt-2">
        {[
          { label: "marketplace plugins", def: "Plugins distributed through the Claude Code plugin marketplace. Installed via /plugin install or the CLI. Each has a manifest declaring tools, commands, and hooks it contributes." },
          { label: "session plugins", def: "Plugins loaded only for the current session via --plugin-dir flag or /plugin load. Not persisted across sessions. Useful for per-project tools." },
          { label: "plugin manifests", def: "JSON files that declare a plugin's identity, version, tools, slash commands, lifecycle hooks, and permission requirements. Claude Code validates and merges them at startup." },
          { label: "slash commands", def: "Plugins can register their own slash commands that appear in the /help list. Commands are namespaced to the plugin and can run agents, scripts, or custom logic." },
          { label: "custom agents", def: "Plugins can register custom agent definitions — specialized subagents with their own tool allowlists, system prompts, and whenToUse descriptions. Accessible via AgentTool." },
          { label: "lifecycle hooks", def: "Plugins can register hooks that fire at: session-start, session-end, pre-tool, post-tool, and on-error. Hooks run as subprocesses with a short timeout." },
        ].map((item) => (
          <ClickableTag key={item.label} label={item.label} definition={item.def} color="purple" />
        ))}
      </div>
    </SectionContent>
  );
}

export function Section12() {
  return (
    <SectionContent>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {[
          { title: "Solo developer", items: ["Terminal-based coding assistant", "Codebase search and edit", "Bash execution", "Session resume", "Memory across sessions"] },
          { title: "CI/CD", items: ["--print mode", "JSON output", "Cost ceilings", "Turn limits", "Hook automation"] },
          { title: "Code review", items: ["PR-based entry points", "Review commands", "Security review workflows", "Proactive monitoring (KAIROS)"] },
          { title: "Multi-agent engineering", items: ["Parallel research workers", "Synthesis phase", "Implementation workers", "Verification workers", "Shared scratchpad memory"] },
          { title: "Remote work", items: ["Bridge Mode", "ULTRAPLAN", "Browser approvals", "Remote cloud sessions", "Chrome extension integration"] },
          { title: "Enterprise", items: ["Policy enforcement", "MDM support", "Secure storage", "Allow/deny lists", "Managed settings"] },
        ].map((uc) => (
          <div key={uc.title} className="bg-white/[0.03] border border-white/[0.06] rounded-lg p-4">
            <p className="text-white font-semibold text-sm mb-2">{uc.title}</p>
            <SubList items={uc.items} />
          </div>
        ))}
      </div>
    </SectionContent>
  );
}

export function Section13() {
  const upcoming = [
    { name: "Buddy companion", color: "border-pink-500/20", def: "A full Tamagotchi-style virtual companion. 18 species with deterministic gacha (bones hashed from identity so you can't fake rarity). 1% legendary, 1% shiny chance. ASCII sprites, hats, eye styles, 5 personality stats (Debugging, Patience, Chaos, Wisdom, Snark). Teaser: April 1-7, 2026. Full launch: May 2026." },
    { name: "KAIROS always-on mode", color: "border-cyan-500/20", def: "Ambient persistent assistant that doesn't wait for you to type. Receives regular <tick> prompts, watches and logs activity, acts proactively, maintains append-only daily logs, uses a 15-second blocking budget, and stays concise in Brief Mode. Has exclusive tools: SendUserFileTool, PushNotificationTool, SubscribePRTool." },
    { name: "Voice Mode", color: "border-purple-500/20", def: "Voice-based interaction layer for Claude Code. Compile-time gated behind the VOICE_MODE feature flag. Wraps the standard interaction loop with speech input/output." },
    { name: "Bridge Mode", color: "border-amber-500/20", def: "Connects local Claude Code to claude.ai via JWT-authenticated remote sessions. Enables ULTRAPLAN (30-min Opus planning in the cloud), browser approval UI for sensitive actions, and teleport-style result handoff. Requires a claude.ai subscription." },
    { name: "Daemon background mode", color: "border-emerald-500/20", def: "A persistent background process mode. Claude Code runs as a daemon, handling tasks without an active terminal. Enables cron-scheduled tasks, file watchers, and proactive PR monitoring even when you're away." },
    { name: "Computer Use (Chicago)", color: "border-red-500/20", def: "Claude Code's ability to operate a computer: click UI elements, type in apps, capture screenshots. Internally codenamed Chicago. Gated to Max/Pro subscription tier. Uses WebBrowserTool under the hood." },
    { name: "Workflow scripts", color: "border-blue-500/20", def: "Predefined multi-step automation scripts registered via the WORKFLOW_SCRIPTS compile flag. Chains agent steps with conditional logic. Executed via the /workflows command or WorkflowTool." },
    { name: "Agent teams / swarm panes", color: "border-violet-500/20", def: "Terminal UI layer for multi-agent sessions: color-coded panes for each agent, team creation/deletion, peer listing, and shared scratchpad. Agents can be steered mid-run from the teams panel. Part of COORDINATOR_MODE." },
  ];

  const [expanded, setExpanded] = React.useState({});
  const toggle = (name) => setExpanded(prev => ({ ...prev, [name]: !prev[name] }));

  return (
    <SectionContent>
      <p>Features staged but not fully public yet. Click each to learn more:</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
        {upcoming.map((f) => (
          <button
            key={f.name}
            onClick={() => toggle(f.name)}
            className={`border ${f.color} bg-white/[0.02] hover:bg-white/[0.04] rounded-lg p-3 text-left transition-all w-full`}
          >
            <div className="flex items-center justify-between">
              <p className="text-white font-semibold text-sm">{f.name}</p>
              <span className="text-white/30 text-xs">{expanded[f.name] ? "▲" : "▼"}</span>
            </div>
            {expanded[f.name] && <p className="text-white/60 text-xs mt-2 leading-relaxed">{f.def}</p>}
          </button>
        ))}
      </div>
    </SectionContent>
  );
}

export function Section14() {
  return (
    <SectionContent>
      <Heading>Known constraints</Heading>
      <SubList items={[
        "WSL reads are slower",
        "Fast Mode is not available on all providers",
        "Bridge Mode requires claude.ai subscription",
        "Computer Use is gated to Max/Pro",
        "200K token thresholds trigger context management",
        "Session-end hooks have short timeouts",
        "Public builds rely heavily on feature gating",
        "Sourcemaps bypassed that invisibility",
      ]} />
      <InfoBox variant="warning">
        This is an advanced system, but it still depends on permissions, subscription level, environment, runtime mode, and provider support.
      </InfoBox>
    </SectionContent>
  );
}

export function Section15() {
  return (
    <SectionContent>
      <Heading>Credits</Heading>
      <SubList items={[
        "Discovery trail tied to Chaofan Shou's tweet",
        "Original blog post by Kuber Mehta",
      ]} />
      <div className="mt-6 bg-white/[0.03] border border-white/[0.06] rounded-xl p-6 text-center">
        <p className="text-lg md:text-xl font-semibold text-white/80 italic">
          "Security is hard. But .npmignore is harder, apparently."
        </p>
      </div>
    </SectionContent>
  );
}