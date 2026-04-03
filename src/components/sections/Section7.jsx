import SectionContent, { Heading, InfoBox } from "../SectionContent";
import ClickableTag from "../ClickableTag";

const commandDefs = {
  "/add-dir": "Add a directory to Claude Code's working context. Subsequent reads and searches will include this path.",
  "/advisor": "Launches an advisor-mode agent that reviews your work and offers suggestions without making direct edits.",
  "/agents": "Lists all registered agents and their status. In coordinator mode, shows the active agent swarm.",
  "/branch": "Shows the current git branch or switches context to a different branch for the session.",
  "/btw": "Short for 'by the way' — appends a background note to the assistant context without triggering a full response.",
  "/chrome": "Launches a headless Chrome browser session for web automation tasks.",
  "/clear": "Clears the current conversation context. Equivalent to starting a fresh session without closing the terminal.",
  "/color": "Toggles or configures the color theme for the terminal UI.",
  "/compact": "Summarizes and compresses conversation history to reduce context size while preserving key state.",
  "/config": "Opens the Claude Code configuration interface. Set API keys, model preferences, permissions, and editor settings.",
  "/copy": "Copies the last assistant response to the system clipboard.",
  "/desktop": "Enables or manages the Desktop mode / Computer Use context (Chicago feature).",
  "/context": "Shows the current context window status — tokens used, sections, cache hit rate.",
  "/cost": "Displays token usage and USD cost for the current session and last request.",
  "/diff": "Shows a git diff of current working changes.",
  "/doctor": "Runs a diagnostic check on Claude Code's configuration, API connectivity, and environment.",
  "/effort": "Sets the reasoning effort level (low / medium / high). Higher effort = more thorough but slower responses.",
  "/exit": "Exits Claude Code cleanly, running any registered session-end hooks before shutdown.",
  "/fast": "Enables Fast Mode (Penguin Mode internally) — uses a faster, cheaper model for quick tasks.",
  "/files": "Shows a tree of files in the current working context.",
  "/heapdump": "Dumps the Node.js heap for memory profiling. Used internally for performance debugging.",
  "/help": "Shows available commands and their descriptions.",
  "/ide": "Connects or configures the IDE integration (VS Code / JetBrains plugin).",
  "/init": "Initializes Claude Code in a new project — creates CLAUDE.md, sets up memory, detects stack.",
  "/keybindings": "Shows or customizes keyboard shortcuts for the terminal UI.",
  "/install-github-app": "Guides through installing the Claude Code GitHub App for PR review and CI workflows.",
  "/install-slack-app": "Guides through installing the Claude Code Slack integration.",
  "/mcp": "Manages MCP (Model Context Protocol) server connections — list, add, remove, inspect.",
  "/memory": "Opens or edits the MEMORY.md file — the persistent memory store across sessions.",
  "/mobile": "Switches to mobile-optimized output mode for narrow terminals.",
  "/model": "Sets the active model (claude-opus, claude-sonnet, etc.) for the current session.",
  "/output-style": "Configures response formatting — verbose, concise, markdown, plain text.",
  "/remote-env": "Shows environment variables available in the remote CCR session (Bridge Mode).",
  "/plugin": "Manages plugins — list, install, remove, and reload marketplace or local plugins.",
  "/pr-comments": "Shows and replies to comments on the current pull request.",
  "/release-notes": "Shows Claude Code's latest release notes and changelog.",
  "/reload-plugins": "Reloads all registered plugins without restarting the session.",
  "/rename": "Renames the current session for easy identification in session history.",
  "/resume": "Resumes the most recent session or a specific session by ID.",
  "/session": "Shows session info — ID, start time, model, cost, and token usage.",
  "/skills": "Lists all registered skills (custom agent workflows) available in the current project.",
  "/stats": "Displays aggregate usage stats — total sessions, tokens, cost, and tool call counts.",
  "/status": "Shows Claude Code's current operational status — active tools, permissions, MCP connections.",
  "/statusline": "Toggles the persistent status line at the bottom of the terminal UI.",
  "/stickers": "Shows collectible sticker unlocks earned from usage milestones.",
  "/tag": "Tags the current session or a specific message for later reference or export.",
  "/theme": "Sets the terminal color theme (dark, light, high-contrast, custom).",
  "/feedback": "Opens the feedback submission flow for reporting bugs or suggestions to Anthropic.",
  "/review": "Runs a code review on the current diff or a specified PR.",
  "/ultrareview": "Deep code review with Opus — more thorough and slower than /review.",
  "/rewind": "Reverts the conversation to a previous checkpoint, undoing the last N turns.",
  "/security-review": "Runs a security-focused code review, checking for common vulnerabilities.",
  "/terminal-setup": "Runs the terminal setup wizard — font, color support, key bindings.",
  "/upgrade": "Upgrades Claude Code to the latest version via npm.",
  "/extra-usage": "Shows extended usage breakdown including per-tool stats and cache performance.",
  "/rate-limit-options": "Shows options for handling rate limits — retry strategy, fallback models.",
  "/usage": "Shows current session token/cost usage in a compact summary.",
  "/insights": "Shows usage insights and trends across sessions.",
  "/vim": "Toggles vim keybindings mode in the terminal input.",
  "/thinkback": "Replays the agent's internal reasoning trace (thinking blocks) for the last response.",
  "/thinkback-play": "Plays back a saved thinking trace interactively, step by step.",
  "/permissions": "Shows and manages tool permissions for the current session.",
  "/plan": "Enters Plan Mode — the agent drafts a plan for review before executing.",
  "/privacy-settings": "Manages telemetry and data privacy preferences.",
  "/hooks": "Lists and manages lifecycle hooks (pre-tool, post-tool, session-start, etc.).",
  "/export": "Exports the current session as JSON, Markdown, or HTML.",
  "/sandbox-toggle": "Enables or disables sandbox mode for bash execution.",
  "/logout": "Logs out the current user and clears stored credentials.",
  "/login": "Initiates the OAuth login flow for claude.ai or API key setup.",
  "/passes": "Shows available subscription passes and Max/Pro tier features.",
  "/tasks": "Shows the async task board — status, progress, and results of all active tasks.",
  "/init-verifiers": "Sets up plan verification hooks (CLAUDE_CODE_VERIFY_PLAN feature).",
  "/buddy": "Opens the BUDDY companion UI — shows your virtual pet, stats, and evolution history. (Feature-gated)",
  "/proactive": "Toggles KAIROS proactive mode — Claude watches your activity and acts without prompting. (Feature-gated)",
  "/brief": "Toggles Brief Mode — Claude sends concise status updates instead of full responses. (Feature-gated)",
  "/assistant": "Configures the ambient assistant persona and proactivity level. (Feature-gated)",
  "/bridge": "Connects to a remote claude.ai session via Bridge Mode (requires subscription). (Feature-gated)",
  "/remote-control-server": "Starts the remote control server for external tool integrations. (Feature-gated)",
  "/voice": "Enables Voice Mode for speech input/output. (Feature-gated)",
  "/force-snip": "Forces a context snip (history compression) immediately. (Feature-gated)",
  "/workflows": "Lists and executes registered workflow scripts. (Feature-gated)",
  "/remote-setup": "Configures remote CCR session settings. (Feature-gated)",
  "/peers": "Shows peer agents in the current swarm. (Feature-gated)",
  "/fork": "Forks the current session into a parallel branch. (Feature-gated)",
  "/subscribe-pr": "Subscribes to real-time PR events via SubscribePRTool. (Feature-gated)",
  "/ultraplan": "Offloads complex planning to a remote Opus session with browser approval UI. Returns a teleport-style handoff. (Feature-gated)",
  "/torch": "Internal flame/burn tool — details redacted from public source. (Feature-gated)",
  "/backfill-sessions": "Backfills session metadata for older sessions missing analytics data. (Internal)",
  "/break-cache": "Forces a prompt cache bust for testing cache invalidation behavior. (Internal)",
  "/bughunter": "Launches an internal bug-hunting agent that proactively scans for issues. (Internal)",
  "/commit": "Creates a git commit using the full safety protocol with attribution handling. (Internal)",
  "/commit-push-pr": "Commits, pushes, and creates a pull request in one step. (Internal)",
  "/ctx-viz": "Visualizes the context window — renders a breakdown chart of all prompt sections. (Internal)",
  "/good-claude": "Marks the last response as high quality for internal training feedback. (Internal)",
  "/issue": "Creates or views GitHub issues via the gh CLI. (Internal)",
  "/mock-limits": "Simulates rate limit conditions for testing retry and fallback behavior. (Internal)",
  "/bridge-kick": "Force-disconnects a stuck Bridge Mode session. (Internal)",
  "/version": "Shows the exact build version, commit hash, and build timestamp. (Internal)",
  "/reset-limits": "Resets usage counters and rate limit state for testing. (Internal)",
  "/onboarding": "Re-runs the new user onboarding flow. (Internal)",
  "/share": "Generates a shareable link to the current session (Anthropic infra only). (Internal)",
  "/summary": "Generates a compact summary of the current session for handoff or archiving. (Internal)",
  "/teleport": "Teleports context from a remote planning session (ULTRAPLAN result) into the local session. (Internal)",
  "/ant-trace": "Enables Anthropic-internal distributed tracing for performance analysis. (Internal)",
  "/perf-issue": "Files a performance issue report with profiling data attached. (Internal)",
  "/env": "Shows the full resolved environment variable state. (Internal)",
  "/oauth-refresh": "Force-refreshes the OAuth token for the current session. (Internal)",
  "/debug-tool-call": "Replays the last tool call with full debug output. (Internal)",
  "/agents-platform": "Shows the agents platform connection status and registered agent types. (Internal)",
  "/autofix-pr": "Automatically fixes CI failures on a PR using the autofix workflow. (Internal)",
};

const publicCommands = ["/add-dir","/advisor","/agents","/branch","/btw","/chrome","/clear","/color","/compact","/config","/copy","/desktop","/context","/cost","/diff","/doctor","/effort","/exit","/fast","/files","/heapdump","/help","/ide","/init","/keybindings","/install-github-app","/install-slack-app","/mcp","/memory","/mobile","/model","/output-style","/remote-env","/plugin","/pr-comments","/release-notes","/reload-plugins","/rename","/resume","/session","/skills","/stats","/status","/statusline","/stickers","/tag","/theme","/feedback","/review","/ultrareview","/rewind","/security-review","/terminal-setup","/upgrade","/extra-usage","/rate-limit-options","/usage","/insights","/vim","/thinkback","/thinkback-play","/permissions","/plan","/privacy-settings","/hooks","/export","/sandbox-toggle","/logout","/login","/passes","/tasks","/init-verifiers"];
const featureGated = ["/buddy","/proactive","/brief","/assistant","/bridge","/remote-control-server","/voice","/force-snip","/workflows","/remote-setup","/peers","/fork","/subscribe-pr","/ultraplan","/torch"];
const internal = ["/backfill-sessions","/break-cache","/bughunter","/commit","/commit-push-pr","/ctx-viz","/good-claude","/issue","/mock-limits","/bridge-kick","/version","/reset-limits","/onboarding","/share","/summary","/teleport","/ant-trace","/perf-issue","/env","/oauth-refresh","/debug-tool-call","/agents-platform","/autofix-pr"];

export default function Section7() {
  return (
    <SectionContent>
      <p>A second control surface hiding in plain sight. Claude Code has <strong className="text-white">80+ slash commands</strong>. Click any command to see what it does.</p>

      {[
        { title: "Public commands", cmds: publicCommands, color: "emerald" },
        { title: "Feature-gated", cmds: featureGated, color: "purple" },
        { title: "Internal-only", cmds: internal, color: "red" },
      ].map((group) => (
        <div key={group.title} className="mt-4">
          <p className={`text-xs font-semibold uppercase tracking-wider mb-2 ${
            group.color === "emerald" ? "text-emerald-400" :
            group.color === "purple" ? "text-purple-400" : "text-red-400"
          }`}>{group.title}</p>
          <div className="flex flex-wrap gap-1.5">
            {group.cmds.map((c) => (
              <ClickableTag key={c} label={c} definition={commandDefs[c]} color={group.color} />
            ))}
          </div>
        </div>
      ))}

      <p className="text-xs text-white/30 mt-4 italic">↑ Click any command to see its definition</p>

      <InfoBox>
        Claude Code does not just have tools. It has a second interaction model built around commands, settings, toggles, diagnostics, workflows, and remote-safe controls.
      </InfoBox>
    </SectionContent>
  );
}