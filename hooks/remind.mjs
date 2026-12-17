#!/usr/bin/env node
// Prints the active lock so the goal stays in recent context.
// Plain stdout from UserPromptSubmit and SessionStart hooks is added to the conversation.
import { readFileSync } from "node:fs";
import { join } from "node:path";

const MAX_GOAL_CHARS = 2000;

try {
  const { session_id: id, cwd } = JSON.parse(readFileSync(0, "utf8"));
  // The id becomes a file name, so it must not be able to leave the directory.
  if (!/^[\w-]+$/.test(id)) process.exit(0);

  const root = process.env.CLAUDE_PROJECT_DIR || cwd;
  const file = join(root, ".lock-in", `${id}.md`);
  const text = readFileSync(file, "utf8").replaceAll("\r\n", "\n");

  if (text.startsWith("# Lock:")) {
    // Parked ideas stay out of the reminder: repeating them invites the detour.
    const [goal, parked = ""] = text.split(/^## Parked.*$/m);
    const count = parked.match(/^\s*[-*] /gm)?.length ?? 0;
    console.log(
      [
        "<lock-in>",
        goal.trim().slice(0, MAX_GOAL_CHARS),
        "",
        "Can the goal be reached without this? No: do the minimum and return. Yes: park it.",
        "If the user brings other work, ask once: park it, do it now and come back, or switch the goal?",
        `Parked: ${count}. Lock file: ${file}`,
        "</lock-in>",
      ].join("\n"),
    );
  }
} catch {
  // No lock or unreadable input: a reminder must never break the session.
}
