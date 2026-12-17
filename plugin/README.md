# lock-in

You ask Claude Code for one flag. Then you type "oh, and while we are here...". An hour later you have half a TypeScript migration, and still no flag.

`lock-in` keeps the session on the thing you came for. When something new comes up, Claude asks one question: can the goal be reached without this?

- **No:** it is a blocker. Claude makes the smallest fix and returns to the goal.
- **Yes, and Claude found it:** it goes on a parked list. The code stays untouched.
- **Yes, and you asked for it:** you choose to park it, do it now and come back, or switch the goal.

The goal is done only when Claude has run the proof. Then you get the parked list back.

## Install

```text
/plugin install lock-in --marketplace mrwogu/claude-lock-in
```

## Examples

Lock onto a task:

```text
/lock-in add a --json flag to the CLI
```

Lock onto a bug and say what counts as proof:

```text
/lock-in fix the failing login test, done when npm test passes
```

Take the goal from the conversation you already have:

```text
/lock-in
```

Finish with proof, or drop the goal. Both show the parked list:

```text
/lock-in done
/lock-in off
```

If another command uses the same name, type `/lock-in:lock-in`.

## What it runs

- **A skill**, `skills/lock-in/SKILL.md`, with the rules. It loads only when you run the command.
- **A hook**, `hooks/remind.mjs`, a short Node.js script without dependencies. It runs on each of your messages and after `/compact`. If the session has an active lock, it adds the goal, the rule above and the number of parked items to the conversation. Otherwise it prints nothing.

You need Node.js 22 or newer on your `PATH`.

## Privacy

The plugin makes no network calls, has no telemetry and needs no account.

Claude writes one Markdown file per locked session in your project, `.lock-in/<session id>.md`. It holds the goal, the proof, the limits and one line for each parked item. The hook reads only that file. It does not save your messages.

The files stay on your computer until you delete them, and Git ignores them. As with any file Claude Code works with, text that enters the conversation goes to the model as part of your normal Claude Code use.

## Troubleshooting

- **Claude asks for permission to write the lock file:** allow edits in `.lock-in/`.
- **The goal is not repeated:** check that `node --version` works in the shell that starts Claude Code, and that the lock file starts with `# Lock:`.
- **A forked session has no lock:** it has a new id, so run `/lock-in` again there.
- **Windows** is not tested yet.

The rules are instructions to a model, not a sandbox, and a model can make mistakes.

## Support

Ask or report a bug in [GitHub issues](https://github.com/mrwogu/claude-lock-in/issues). Report a security problem [privately](https://github.com/mrwogu/claude-lock-in/security/advisories/new).

[MIT](https://github.com/mrwogu/claude-lock-in/blob/main/LICENSE). This is an unofficial community project, not affiliated with Anthropic.
