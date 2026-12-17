# claude-lock-in

Keeps Claude Code, and you, on one goal. Blockers get fixed, detours get parked, and the work ends with proof.

Long sessions drift from both sides. The agent spots another bug. You type "oh, and while we are here...". An hour later the first thing is still not done. `lock-in` puts everything new through one question:

> Can the goal be reached without this?

- **No:** it is a blocker. Claude does the minimum and returns to the goal.
- **Yes:** it is a detour. It goes to a parked list that you get back at the end.

## Install

Needs Claude Code and Node.js 22 or newer on your `PATH`. In Claude Code:

```text
/plugin marketplace add mrwogu/claude-lock-in
/plugin install lock-in@lock-in
```

## Use

```text
/lock-in add a --json flag to the CLI
```

Claude works out what "done" means, shows it in three lines and starts. If you then drift:

```text
You:    oh btw, we should also convert this whole project to typescript
Claude: That is outside the lock. Park it, do it now and come back, or switch
        the goal? I recommend parking it.
```

You always decide. Say "do it now" and Claude does it, then comes back.

| Command           | What it does                                                        |
| ----------------- | ------------------------------------------------------------------- |
| `/lock-in <goal>` | Lock the session onto a goal                                        |
| `/lock-in`        | Take the goal from the conversation, or pick an earlier parked item |
| `/lock-in done`   | Run the proof, close the lock and show the parked list              |
| `/lock-in off`    | Drop the goal and show the parked list                              |

If another command uses the same name, type `/lock-in:lock-in`. Claude closes the lock by itself when the proof passes.

## How it works

- The [skill](skills/lock-in/SKILL.md) holds the rules.
- The lock is a Markdown file in your project: `.lock-in/<session id>.md`. Git ignores the folder. You can read it, edit it or delete it.
- A small [hook](hooks/remind.mjs) repeats the goal with each of your messages and after compaction. It repeats only the number of parked items, so they do not tempt the agent again.

There are no runtime dependencies, no network calls and no telemetry.

## Limits

- The rules are instructions to a model, not a sandbox. Claude can still make a mistake.
- The hook runs on your messages and after compaction. It does not repeat the goal in the middle of one long autonomous run.
- A forked session gets a new id, so run `/lock-in` again there.
- Built-in [`/goal`](https://code.claude.com/docs/en/goal) keeps Claude working until a condition is met. `lock-in` keeps the work on topic.

## Tested

With Claude Code 2.1.351 and Node.js 26 on macOS. CI runs the hook tests on Linux with Node.js 24. Windows is not tested.

## Troubleshooting

- **Claude asks for permission to write the lock file:** allow edits in `.lock-in/`.
- **The goal is not repeated:** check that `node --version` works in the shell that starts Claude Code, and that the first line of the lock file starts with `# Lock:`.

## Contributing and security

See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md). Report bugs in [GitHub Issues](https://github.com/mrwogu/claude-lock-in/issues).

## License

[MIT](LICENSE). This is an unofficial community project, not affiliated with Anthropic.
