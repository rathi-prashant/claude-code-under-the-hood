import SectionContent, { Heading, InfoBox } from "../SectionContent";
import ClickableTag from "../ClickableTag";

const compileFlagDefs = {
  PROACTIVE: "Enables KAIROS proactive mode. Claude watches your activity and acts without being prompted. Sends <tick> events on a timer. Gated behind this flag in public builds.",
  KAIROS: "The always-on ambient assistant system. Includes proactive tick loop, daily append-only logs, Brief Mode, and exclusive tools (SendUserFileTool, PushNotificationTool, SubscribePRTool).",
  BRIDGE_MODE: "Enables Bridge Mode — connecting local Claude Code to a remote claude.ai CCR session. Enables ULTRAPLAN, browser approval UI, and JWT-authenticated cloud handoffs.",
  DAEMON: "Background daemon mode. Claude Code runs as a persistent process, enabling scheduled tasks, file watchers, and ambient monitoring without an active terminal session.",
  VOICE_MODE: "Voice interaction layer. Wraps the standard interaction loop with speech input/output. Details sparse in source — appears to gate microphone access and audio rendering.",
  COORDINATOR_MODE: "Multi-agent orchestration. Spawns parallel Research → Synthesis → Implementation → Verification workers with shared scratchpad, XML task bus, and color-coded terminal panes.",
  BUDDY: "The Tamagotchi virtual companion system. 18 species, deterministic gacha rarity (bones hashed from identity), 1% legendary/shiny chance, ASCII sprites, hats, 5 personality stats.",
  TRANSCRIPT_CLASSIFIER: "ML-based transcript classification layer that feeds into the risk scoring system. Used to decide whether a tool call needs user approval based on predicted intent.",
  WORKFLOW_SCRIPTS: "Predefined multi-step workflow automation. Chains agent steps with conditional logic. Exposed via /workflows command and WorkflowTool.",
  HISTORY_SNIP: "Context window compression feature. Trims conversation history intelligently to stay under token limits while preserving key state. Exposed via /force-snip.",
  EXPERIMENTAL_SKILL_SEARCH: "Vector search over registered skills and tools. When many tools are available (e.g. with many MCP servers), this helps Claude find the right tool without listing all of them in the prompt.",
};

const betaHeaderDefs = {
  "redact-thinking": "Strips internal <thinking> blocks from the API response. Used to hide chain-of-thought reasoning from the client. Experimental — behavior may differ by model version.",
  "afk-mode": "Away-From-Keyboard mode. Reduces proactive prompting and output verbosity when the user is detected as inactive. Part of KAIROS infrastructure.",
  "advisor-tool": "Enables the Advisor agent — a review-only subagent that analyzes work and suggests improvements without making direct edits. Accessible via /advisor.",
  "fast-mode": "Unlocks the Fast Mode (Penguin Mode) tier — a faster, cheaper model for quick tasks. Not available on all providers. Toggleable via /fast.",
  "token-efficient-tools": "Experimental tool schema compression. Reduces the token cost of injecting tool definitions into the prompt by using a compact representation.",
  "task-budgets": "Per-task token and cost budget enforcement. Allows coordinator to set hard limits on individual worker agents before they are spawned.",
  "prompt-caching-scope": "Fine-grained control over which prompt sections are eligible for caching. Allows tuning the cache hit rate for different session patterns.",
  "summarize-connector-text": "Automatically summarizes long text returned by MCP connectors before including it in the context. Prevents connector responses from overflowing the context window.",
};

export default function Section8() {
  return (
    <SectionContent>
      <Heading>Compile-time flags</Heading>
      <p>These are eliminated from public builds when disabled. Click to learn more:</p>
      <div className="flex flex-wrap gap-1.5 mt-2">
        {Object.entries(compileFlagDefs).map(([flag, def]) => (
          <ClickableTag key={flag} label={flag} definition={def} color="purple" />
        ))}
      </div>

      <Heading>Beta API headers</Heading>
      <p>Unreleased and experimental headers found in the code. Click to learn more:</p>
      <div className="flex flex-wrap gap-1.5 mt-2">
        {Object.entries(betaHeaderDefs).map(([h, def]) => (
          <ClickableTag key={h} label={h} definition={def} color="cyan" />
        ))}
      </div>

      <div className="mt-3">
        <ClickableTag label="cli-internal-2026-02-09" definition="An internal-only API header that unlocks Anthropic-employee features in the API. Not documented publicly. Signals to the backend that the request is from an internal Claude Code build." color="red" />
      </div>

      <InfoBox>
        This section shows how much of Claude Code lives behind staged rollout systems instead of the visible product surface.
      </InfoBox>
    </SectionContent>
  );
}