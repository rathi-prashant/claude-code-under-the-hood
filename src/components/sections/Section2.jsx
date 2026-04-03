import SectionContent, { Heading, SubList, InfoBox } from "../SectionContent";

export default function Section2() {
  return (
    <SectionContent>
      <p>
        The source code became visible through an npm package that included a <strong className="text-white">.map</strong> file. That sourcemap exposed a <strong className="text-white">sourcesContent</strong> array containing the original source files.
      </p>

      <Heading>Leak path</Heading>
      <div className="flex flex-wrap items-center gap-2 text-sm">
        {["npm package published", ".map file included", "sourcemap contained sourcesContent", "full source became readable"].map((step, i) => (
          <span key={i} className="flex items-center gap-2">
            <span className="bg-white/[0.06] rounded-full px-3 py-1 text-white/70">{step}</span>
            {i < 3 && <span className="text-white/20">→</span>}
          </span>
        ))}
      </div>

      <InfoBox title="What makes it ironic" variant="warning">
        Claude Code includes an Undercover Mode subsystem designed to prevent internal details from leaking into public repositories. Yet the full codebase was shipped through a sourcemap.
      </InfoBox>

      <Heading>Root cause</Heading>
      <SubList items={[
        "Bun generates sourcemaps by default",
        "Nobody excluded *.map in .npmignore",
        "Sourcemaps do not respect the same invisibility guarantees as compile-time stripped public builds",
      ]} />
    </SectionContent>
  );
}