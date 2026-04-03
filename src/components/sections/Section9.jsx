import SectionContent, { Heading, SubList, InfoBox, CodeBlock } from "../SectionContent";
import ClickableTag from "../ClickableTag";

export default function Section9() {
  return (
    <SectionContent>
      <Heading>Permission modes</Heading>
      <div className="flex flex-wrap gap-2 mt-2">
        {[
          { label: "Default", def: "Standard interactive mode. Claude asks for permission before executing any tool call classified as MEDIUM or HIGH risk. Users see an approval dialog for each action." },
          { label: "Plan Mode", def: "Claude drafts a complete plan and presents it for review before executing any actions. Entered via /plan command or EnterPlanModeTool. Exited via ExitPlanModeV2Tool." },
          { label: "Accept Edits", def: "File edits (FileEditTool, FileWriteTool) are auto-approved without a dialog. Bash commands and other HIGH-risk tools still require explicit approval." },
          { label: "Do Not Ask", def: "All tool calls are auto-approved without prompting. Claude operates autonomously. Still respects hard-coded safety blocks (protected files, destructive git commands)." },
          { label: "Bypass Permissions", def: "--dangerously-skip-permissions flag. Skips ALL permission checks including the trust dialog. Intended for CI/CD pipelines where no human is present. Not recommended for interactive use." },
          { label: "Auto Mode", def: "ML-assisted automatic permission mode. The TRANSCRIPT_CLASSIFIER feature flag enables a model-based risk predictor that auto-approves LOW-risk actions and prompts only for MEDIUM/HIGH." },
        ].map((m) => (
          <ClickableTag key={m.label} label={m.label} definition={m.def} color="default" />
        ))}
      </div>

      <Heading>Risk classification</Heading>
      <div className="flex gap-2 mt-2">
        {[
          { level: "LOW", color: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30" },
          { level: "MEDIUM", color: "bg-amber-500/20 text-amber-300 border-amber-500/30" },
          { level: "HIGH", color: "bg-red-500/20 text-red-300 border-red-500/30" },
        ].map((r) => (
          <span key={r.level} className={`text-xs font-mono px-3 py-1.5 rounded-lg border ${r.color}`}>{r.level}</span>
        ))}
      </div>
      <p className="mt-2">There is also an ML-based decision layer tied to transcript classification.</p>

      <Heading>Protected files</Heading>
      <SubList items={[".gitconfig", ".bashrc", ".zshrc", ".mcp.json", ".claude.json", "files in .git, .vscode, .idea, .claude"]} />

      <Heading>Path traversal protection</Heading>
      <SubList items={[
        "Unicode normalization handling",
        "URL-encoded traversal checks",
        "Backslash injection blocking",
        "Case-insensitive path tricks",
      ]} />

      <Heading>Extra security systems</Heading>
      <SubList items={[
        "SSRF guard for hooks",
        "Upstream proxy protection",
        "Client attestation placeholders",
        "Enterprise policy limits",
        "Safe vs dangerous env var trust boundaries",
      ]} />

      <InfoBox variant="success">
        The code references named safeguards owners, which signals formal internal ownership of risk boundaries.
      </InfoBox>
    </SectionContent>
  );
}