<p align="center">
  <img src="assets/banner.svg" alt="lock-in: a straight line from your goal to done, with a blocker fixed on the way and three detours parked" width="100%">
</p>

<p align="center">
  <a href="https://github.com/mrwogu/claude-lock-in/actions/workflows/ci.yml"><img src="https://github.com/mrwogu/claude-lock-in/actions/workflows/ci.yml/badge.svg" alt="CI status"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-ffc83d" alt="MIT license"></a>
  <img src="https://img.shields.io/badge/runtime%20dependencies-0-6ee7a8" alt="Zero runtime dependencies">
</p>

You ask Claude Code for one flag. Then you type "oh, and while we are here...". An hour later you have half a TypeScript migration, and still no flag.

**`lock-in` is a Claude Code plugin that keeps the session on the thing you came for.** It watches Claude's detours, and yours too.

## Install

In Claude Code:

```text
/plugin marketplace add mrwogu/claude-lock-in
/plugin install lock-in@lock-in
```

Then lock onto something:

```text
/lock-in add a --json flag to the CLI
```

You need Node.js 22 or newer on your `PATH`.

## See it work

<p align="center">
  <img src="assets/demo.svg" alt="A session: the user locks a goal, then suggests a TypeScript rewrite. Claude offers to park it, finishes the goal with proof and returns the parked list." width="100%">
</p>

<p align="center"><sub>From a real test session, shortened.</sub></p>

## One question decides everything

```mermaid
flowchart LR
    new["Something new<br>comes up"] --> q{"Can the goal<br>be reached<br>without this?"}
    q -- "No" --> blocker["Blocker<br>smallest fix, then back"]
    q -- "Yes, Claude found it" --> parked["Parked<br>one line, code untouched"]
    q -- "Yes, you asked for it" --> you["You choose<br>park, do it now, or switch"]
```

- **You stay the boss.** Claude asks once. Say "do it now" and it does it, then comes back to the goal.
- **No good idea gets lost.** Bugs and ideas wait on the parked list, and you get it back at the end.
- **Done means shown.** Claude runs the proof before it closes the lock.
- **It survives compaction.** A small hook repeats the goal with each of your messages and after `/compact`.
- **No form to fill in.** Claude works out the goal, the proof and the limits. It asks only when the goal is really unclear.

It answers in the language you write in.

## Commands

| Command           | What it does                                                        |
| ----------------- | ------------------------------------------------------------------- |
| `/lock-in <goal>` | Lock the session onto a goal                                        |
| `/lock-in`        | Take the goal from the conversation, or pick an earlier parked item |
| `/lock-in done`   | Run the proof, close the lock and show the parked list              |
| `/lock-in off`    | Drop the goal and show the parked list                              |

Claude closes the lock by itself when the proof passes. If another command uses the same name, type `/lock-in:lock-in`.

## Does it help?

I ran it with Claude Sonnet on a small project full of bait: TODOs, typos and real bugs next to the task.

| Situation                                 | Without lock-in                     | With lock-in                                   |
| ----------------------------------------- | ----------------------------------- | ---------------------------------------------- |
| You suggest a TypeScript rewrite mid-task | 3 of 3 runs added it to the plan    | 5 of 5 runs asked first and advised to park it |
| Claude sees other problems on the way     | 1 of 3 runs changed something extra | 0 of 3 runs, all were parked                   |

It is a small sample on one project, so take it as a hint and not as a benchmark. Claude alone already stays quite focused. It is your own "oh, and also" that it follows without a word.

## What is inside

Only the [`plugin`](plugin) folder is installed. Two small files in it do the work, and you can read both in a few minutes:

- [`SKILL.md`](plugin/skills/lock-in/SKILL.md) holds the rules. It loads only when you run the command.
- [`remind.mjs`](plugin/hooks/remind.mjs) repeats the goal. It gives only the number of parked items, so they do not tempt Claude again.

The lock itself is a Markdown file in your project, `.lock-in/<session id>.md`. Git ignores it. You can read it, edit it or delete it:

```markdown
# Lock: The CLI accepts --json and prints {"words": n}.

Done when: --json prints {"words":3} for sample.txt and npm test passes.
Not doing: fixing the word counter, the "Wrods" typo, new libraries.

## Parked

- countWords splits on single spaces only (src/count.js)
- Convert the whole project to TypeScript (user request)
```

No network calls and no telemetry.

The skill is written in [PromptScript](https://github.com/mrwogu/promptscript): [`plugin.prs`](.promptscript/plugin.prs) is the source, and CI checks that the installed `SKILL.md` matches it. The same tool writes `CLAUDE.md` and `AGENTS.md` for people who work on this repository.

## Good to know

- **`/goal` or `/lock-in`?** Built-in [`/goal`](https://code.claude.com/docs/en/goal) keeps Claude working until a condition is met. `lock-in` keeps the work on topic.
- **It is not a sandbox.** The rules are instructions to a model, and a model can make mistakes.
- **Long autonomous runs:** the hook does not repeat the goal in the middle of one long run, only on your messages and after compaction.
- **Forked sessions** get a new id, so run `/lock-in` again there.
- **Tested** with Claude Code 2.1.351 on macOS. CI runs the hook tests on Linux. Windows is not tested.

<details>
<summary><b>Troubleshooting</b></summary>

- **Claude asks for permission to write the lock file:** allow edits in `.lock-in/`.
- **The goal is not repeated:** check that `node --version` works in the shell that starts Claude Code, and that the lock file starts with `# Lock:`.
- **Remove it:** run `/plugin uninstall lock-in@lock-in` and delete the `.lock-in/` folders.

</details>

## Contributing

Found a detour that slipped through? [Open an issue](https://github.com/mrwogu/claude-lock-in/issues) with the prompt that caused it. For code, start with [CONTRIBUTING.md](CONTRIBUTING.md). Report security problems as described in [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE). This is an unofficial community project, not affiliated with Anthropic.
