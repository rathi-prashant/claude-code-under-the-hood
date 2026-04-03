import SectionContent, { Heading, SubList, InfoBox } from "../SectionContent";
import ClickableTag from "../ClickableTag";

const toolDefs = {
  AgentTool: "Launches a subagent (or forks the current agent) to handle a task in isolation. Use it to offload research, implementation, or verification work. The spawned agent inherits no conversation context unless you write a detailed prompt.\n\nKey parameter: subagent_type, prompt, name.",
  TaskOutputTool: "Emits structured output from a worker/subagent back to the coordinator. Used internally by the multi-agent orchestration layer to pass results through the task pipeline.",
  BashTool: "Executes shell commands in a persistent bash session. Has a configurable timeout (default ~2min, max ~10min). Supports background execution via run_in_background.\n\nSecurity: blocks destructive git commands, never skips hooks, protects .env and credential files. Uses sandbox on supported platforms.",
  GlobTool: "Fast file-pattern matching tool built on glob syntax (e.g. **/*.ts, src/**/*.tsx). Returns matching paths sorted by modification time. Preferred over bash `find` for file discovery.",
  GrepTool: "Powerful regex search built on ripgrep. Supports full regex syntax, glob file filters, and three output modes: content (matching lines), files_with_matches (paths only), count.\n\nNever invoke grep or rg directly via Bash — always use this tool.",
  ExitPlanModeV2Tool: "Exits Plan Mode and returns to normal execution mode. Signals to the coordinator that planning is complete and implementation can begin.",
  FileReadTool: "Reads files from the local filesystem. Returns up to 2000 lines by default (cat -n format with line numbers). Supports images (PNG, JPG), PDFs (up to 20 pages), and Jupyter notebooks (.ipynb).\n\nRequires absolute paths.",
  FileEditTool: "Makes targeted edits to existing files. Preferred over FileWriteTool when only part of a file needs changing. Uses old_string → new_string replacement with uniqueness validation.",
  FileWriteTool: "Creates or overwrites a file at an absolute path. Use for new files or full rewrites. For partial edits, prefer FileEditTool.",
  NotebookEditTool: "Edits Jupyter notebook cells (.ipynb). Can insert, replace, or delete individual cells without rewriting the entire notebook.",
  WebFetchTool: "Fetches a URL, converts HTML to markdown, then processes it with a fast AI model using a custom prompt. Has a 15-minute self-cleaning cache. Upgrades HTTP → HTTPS automatically.\n\nPrefer gh CLI for GitHub URLs.",
  TodoWriteTool: "Reads and writes the session's structured todo list. Used to track task progress across a long session. Displayed in the terminal UI sidebar.",
  WebSearchTool: "Searches the web and returns structured results with links. Provides up-to-date info beyond Claude's knowledge cutoff. Only available in the US. Always appends a Sources section to responses.",
  TaskStopTool: "Signals that the current agent or task should stop. Used by coordinator to terminate worker agents when their job is complete or cancelled.",
  AskUserQuestionTool: "Pauses execution and prompts the user with a question. Used when the agent needs human input before proceeding. Supports multiple-choice options.",
  SkillTool: "Executes a registered skill (custom agent workflow) by name. Skills are pre-defined multi-step procedures stored in the skills directory.",
  EnterPlanModeTool: "Enters Plan Mode, where the agent drafts a plan without executing any actions. The plan is shown to the user for review before implementation begins.",
  BriefTool: "Sends a brief status update to the user without interrupting the current task flow. Used in KAIROS / proactive mode for non-blocking notifications.",
  SendMessageTool: "Sends a structured message to a coordinator or peer agent. Used in multi-agent pipelines for inter-agent communication via the task bus.",
  ListMcpResourcesTool: "Lists available resources exposed by connected MCP (Model Context Protocol) servers. Resources can be files, APIs, or data sources registered by plugins.",
  ReadMcpResourceTool: "Reads a specific MCP resource by URI. Retrieves structured content from an MCP server (e.g. a database record, API response, or document).",
  TaskCreateTool: "Creates a new async task in the task registry. Used by the coordinator to spawn tracked units of work with metadata, budget, and turn limits.",
  TaskGetTool: "Retrieves the current state of a task by ID, including status, output, and error information.",
  TaskUpdateTool: "Updates task state (status, result, progress notes). Used by workers to report back to the coordinator during long-running operations.",
  TaskListTool: "Lists all active tasks in the current session, with status and metadata. Used by coordinators to monitor the agent swarm.",
  LSPTool: "Interfaces with a Language Server Protocol (LSP) server for advanced code intelligence: go-to-definition, find-references, hover docs, diagnostics. Only available when LSP is enabled via ENABLE_LSP_TOOL.",
  EnterWorktreeTool: "Switches the agent's working context to a git worktree, enabling parallel work on multiple branches simultaneously without stashing.",
  ExitWorktreeTool: "Returns from a git worktree back to the main working tree.",
  WebBrowserTool: "Full browser automation tool (compile-time gated). Launches a headless browser for interactive web tasks: clicking, form submission, screenshot capture. Enabled via feature flag.",
  OverflowTestTool: "Internal testing tool that generates large outputs to test context overflow handling. Only present in dev/test builds.",
  CtxInspectTool: "Displays the current conversation context window — token counts, cache status, and section breakdown. Used for debugging prompt engineering.",
  TerminalCaptureTool: "Captures the current terminal screen state as text or image. Useful for inspecting running processes or interactive TUI applications.",
  ListPeersTool: "Lists peer agents in the current team or swarm. Shows agent IDs, types, and status in a coordinator-mode session.",
  TeamCreateTool: "Creates a named team of agents for a coordinated swarm workflow. Teams get shared scratchpad access and color-coded terminal panes.",
  TeamDeleteTool: "Dissolves a team and cleans up its shared resources.",
  WorkflowTool: "Executes a predefined workflow script (WORKFLOW_SCRIPTS feature). Workflows chain multiple agent steps with conditional logic.",
  SleepTool: "Pauses the agent for a specified duration. Used in polling loops or to respect rate limits.",
  CronCreateTool: "Registers a cron-style scheduled task. Part of KAIROS / proactive mode infrastructure.",
  CronDeleteTool: "Removes a scheduled cron task by ID.",
  CronListTool: "Lists all registered cron/scheduled tasks for the current session.",
  RemoteTriggerTool: "Sends a trigger event to a remote CCR (Claude Cloud Runtime) session. Used in Bridge Mode for cloud ↔ local handoffs.",
  MonitorTool: "Subscribes to real-time event streams from the environment (file changes, process output, PR events). Used in KAIROS proactive mode.",
  SnipTool: "Trims conversation history to reduce context size while preserving important state. Part of the HISTORY_SNIP feature.",
  ToolSearchTool: "Searches available tools by name or description. Used when EXPERIMENTAL_SKILL_SEARCH is enabled to help agents discover the right tool for a task.",
  SendUserFileTool: "Pushes a file directly to the user's desktop or browser (KAIROS-only). Used for ambient file delivery without an explicit request.",
  PushNotificationTool: "Sends a push notification to the user's device or browser (KAIROS-only). Used for proactive alerts about events like PR merges or test failures.",
  SubscribePRTool: "Subscribes to real-time events for a GitHub pull request (KAIROS-only). Triggers actions when PR status changes (reviews, CI results, merges).",
  ConfigTool: "Reads and writes internal Claude Code configuration settings (Anthropic internal only). Bypasses the normal settings UI.",
  TungstenTool: "Internal Anthropic tool for telemetry and performance instrumentation. Named after the element — high density, high melting point.",
  SuggestBackgroundPRTool: "Proposes background PR creation to the user when the agent detects a natural stopping point (Anthropic internal only).",
  REPLTool: "Wraps bash and file tools inside a sandboxed REPL VM. In REPL mode, primitive tools are hidden from direct use — all execution goes through this wrapper.",
  PowerShellTool: "Windows-specific variant of BashTool that executes PowerShell commands instead of bash. Only available on Windows environments.",
  VerifyPlanExecutionTool: "Validates that the implementation matches the approved plan before finalizing (CLAUDE_CODE_VERIFY_PLAN=true). Catches scope creep.",
  TestingPermissionTool: "Used in automated test environments to grant or simulate permissions without the interactive trust dialog.",
};

const toolGroups = [
  { title: "Always available core tools", color: "emerald", tools: ["AgentTool","TaskOutputTool","BashTool","GlobTool","GrepTool","ExitPlanModeV2Tool","FileReadTool","FileEditTool","FileWriteTool","NotebookEditTool","WebFetchTool","TodoWriteTool","WebSearchTool","TaskStopTool","AskUserQuestionTool","SkillTool","EnterPlanModeTool","BriefTool"] },
  { title: "Conditionally shown", color: "cyan", tools: ["SendMessageTool","ListMcpResourcesTool","ReadMcpResourceTool"] },
  { title: "Runtime-gated", color: "amber", tools: ["TaskCreateTool","TaskGetTool","TaskUpdateTool","TaskListTool","LSPTool","EnterWorktreeTool","ExitWorktreeTool"] },
  { title: "Feature-gated (compile-time)", color: "purple", tools: ["WebBrowserTool","OverflowTestTool","CtxInspectTool","TerminalCaptureTool","ListPeersTool","TeamCreateTool","TeamDeleteTool","WorkflowTool","SleepTool","CronCreateTool","CronDeleteTool","CronListTool","RemoteTriggerTool","MonitorTool","SnipTool","ToolSearchTool"] },
  { title: "KAIROS-only", color: "pink", tools: ["SendUserFileTool","PushNotificationTool","SubscribePRTool"] },
  { title: "Anthropic internal only", color: "red", tools: ["ConfigTool","TungstenTool","SuggestBackgroundPRTool","REPLTool"] },
  { title: "Special / environment-based", color: "default", tools: ["PowerShellTool","VerifyPlanExecutionTool","TestingPermissionTool"] },
];

export default function Section6() {
  return (
    <SectionContent>
      <p>Claude Code includes <strong className="text-white">54 tools</strong> in its base registry. Click any tool to see its definition.</p>

      <div className="space-y-4 mt-4">
        {toolGroups.map((group) => (
          <div key={group.title}>
            <p className={`text-xs font-semibold uppercase tracking-wider mb-2 ${
              group.color === "emerald" ? "text-emerald-400" :
              group.color === "cyan" ? "text-cyan-400" :
              group.color === "amber" ? "text-amber-400" :
              group.color === "purple" ? "text-purple-400" :
              group.color === "pink" ? "text-pink-400" :
              group.color === "red" ? "text-red-400" : "text-white/50"
            }`}>{group.title}</p>
            <div className="flex flex-wrap gap-1.5">
              {group.tools.map((t) => (
                <ClickableTag key={t} label={t} definition={toolDefs[t]} color={group.color} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs text-white/30 mt-4 italic">↑ Click any tag to see its definition from the leaked source</p>

      <Heading>Filtering pipeline</Heading>
      <SubList items={[
        "getAllBaseTools() returns the full 54-tool registry",
        "Compile-time feature stripping removes dead branches",
        "User-type filtering removes internal-only tools",
        "Environment gating enables/disables tools like LSP",
        "Per-tool isEnabled() checks run",
        "Permission deny rules applied",
        "MCP tools merged via assembleToolPool()",
        "Tools sorted for prompt-cache stability",
        "Duplicates removed by name",
      ]} />

      <InfoBox>
        The tool list in the codebase is much larger than the tool list any one user sees. Claude Code behaves more like a dynamic tool runtime than a fixed assistant.
      </InfoBox>
    </SectionContent>
  );
}