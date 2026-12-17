// Checks the rules that the formatter, linter and tests cannot see.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";

const read = (path) => readFileSync(path, "utf8");
const json = (path) => JSON.parse(read(path));
const problems = [];

const files = execFileSync(
  "git",
  ["ls-files", "-z", "--cached", "--others", "--exclude-standard"],
  { encoding: "utf8" },
)
  .split("\0")
  .filter((file) => file && existsSync(file));

for (const file of files) {
  if (file.endsWith(".png")) continue;
  const text = read(file);
  if (/[\u2013\u2014]/.test(text)) problems.push(`${file}: use a hyphen`);
  if (/REPLACE_ME|OWNER\/REPO/.test(text) && file !== "scripts/check.mjs") {
    problems.push(`${file}: placeholder left`);
  }
  if (file.startsWith(".github/workflows/")) {
    for (const [line, ref] of text.matchAll(/uses:\s*(\S+).*/g)) {
      if (!/@[0-9a-f]{40}$/.test(ref) || !/# v/.test(line)) {
        problems.push(`${file}: pin ${ref} to a commit SHA`);
      }
    }
  }
}

const versions = [
  json("package.json").version,
  json("plugin/.claude-plugin/plugin.json").version,
  json(".release-please-manifest.json")["."],
];
if (new Set(versions).size !== 1) {
  problems.push(`versions differ: ${versions.join(", ")}`);
}

// Claude Code keeps only the start of a skill after compaction, so stay short.
const skill = read("plugin/skills/lock-in/SKILL.md");
if (!/^---\n(#.*\n)?name: "lock-in"\n/.test(skill)) {
  problems.push("SKILL.md: name must be lock-in");
}
if (skill.length > 6000) problems.push("SKILL.md: longer than 6000 characters");

// The Claude plugin directory refuses hooks and scripts. Claude Code would also
// install npm packages for every user if it found a lockfile here.
const allowed =
  /^plugin\/(LICENSE|README\.md|\.claude-plugin\/(plugin\.json|icon\.png)|skills\/lock-in\/SKILL\.md)$/;
for (const file of files) {
  if (file.startsWith("plugin/") && !allowed.test(file)) {
    problems.push(`${file}: do not ship this file`);
  }
}
if (read("LICENSE") !== read("plugin/LICENSE")) {
  problems.push("plugin/LICENSE: must match LICENSE");
}

if (problems.length > 0) {
  console.error(problems.map((problem) => `- ${problem}`).join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Checked ${files.length} files`);
}
