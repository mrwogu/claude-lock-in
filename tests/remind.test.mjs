import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, test } from "node:test";
import { fileURLToPath } from "node:url";

const hook = fileURLToPath(
  new URL("../plugin/hooks/remind.mjs", import.meta.url),
);
const root = mkdtempSync(join(tmpdir(), "lock-in-"));
mkdirSync(join(root, ".lock-in"));
after(() => rmSync(root, { recursive: true, force: true }));

function remind(id, text, env = { CLAUDE_PROJECT_DIR: root }) {
  if (text) writeFileSync(join(root, ".lock-in", `${id}.md`), text);
  return run(JSON.stringify({ session_id: id, cwd: root }), env);
}

function run(input, env = { CLAUDE_PROJECT_DIR: root }) {
  const base = { ...process.env };
  delete base.CLAUDE_PROJECT_DIR;
  const result = spawnSync(process.execPath, [hook], {
    input,
    encoding: "utf8",
    env: { ...base, ...env },
  });
  assert.equal(result.status, 0);
  assert.equal(result.stderr, "");
  return result.stdout;
}

const lock =
  "# Lock: ship the flag\n\nDone when: npm test passes\n\n## Parked\n\n- old typo in api.js\n- upgrade eslint\n";

test("re-states the goal and counts parked items without naming them", () => {
  const out = remind("active", lock);
  assert.match(out, /# Lock: ship the flag/);
  assert.match(out, /Done when: npm test passes/);
  assert.match(out, /Parked: 2\./);
  assert.doesNotMatch(out, /typo|eslint/);
});

test("accepts CRLF files", () => {
  const out = remind("crlf", lock.replaceAll("\n", "\r\n"));
  assert.match(out, /Parked: 2\./);
  assert.doesNotMatch(out, /typo/);
});

test("works without a parked section", () => {
  assert.match(remind("bare", "# Lock: x\n"), /Parked: 0\./);
});

test("limits a very long goal", () => {
  assert.ok(remind("long", `# Lock: ${"x".repeat(9000)}`).length < 3000);
});

test("falls back to cwd when the project directory is not set", () => {
  assert.match(remind("cwd", lock, {}), /ship the flag/);
});

test("stays silent without an active lock", () => {
  assert.equal(remind("missing"), "");
  assert.equal(remind("done", lock.replace("# Lock:", "# Done:")), "");
  assert.equal(remind("dropped", lock.replace("# Lock:", "# Dropped:")), "");
});

test("ignores ids that could leave the directory", () => {
  writeFileSync(join(root, "outside.md"), lock);
  assert.equal(remind("../outside"), "");
});

test("survives malformed input", () => {
  assert.equal(run("not json"), "");
  assert.equal(run(""), "");
  assert.equal(run("{}"), "");
});
