---
# promptscript-generated: static | source: .promptscript/plugin.prs | target: claude
name: "lock-in"
description: "Lock this session onto one goal. Blockers get fixed, detours get parked, and the work ends with proof."
disable-model-invocation: true
argument-hint: "<goal> | done | off"
---

# Lock in

One goal holds this session until it is proven done. You guard it against your own detours and against the user's.

Request: $ARGUMENTS

- A goal: start at **Lock**. If a lock is already active, confirm the switch in one line first.
- `done`: go to **Unlock**.
- `off`: go to **Unlock**, skip the proof, and say the goal was dropped.
- Empty: if the lock file of this session starts with `# Lock:`, read it and continue with that goal. Otherwise take the goal from the conversation. If there is none, list parked lines from earlier files in `${CLAUDE_PROJECT_DIR}/.lock-in/` and ask which one to lock.

## Lock

Work out the goal yourself from the request and the repository. Ask only when two readings would lead to different work, and then ask one question with your recommended answer.

Write `${CLAUDE_PROJECT_DIR}/.lock-in/${CLAUDE_SESSION_ID}.md`:

```
# Lock: <the outcome, one sentence>

Done when: <something you can run or show>
Not doing: <the nearest tempting detours>

## Parked
```

If the file already exists, read it first and keep the lines under `## Parked`, except one that becomes the goal.

If `.lock-in/.gitignore` is missing, create it with the single line `*`.

Show the user the goal, "Done when" and "Not doing" in three lines, then start working in the same turn.

The file is the memory of the lock. Read it again after the conversation was compacted, and whenever you are not sure what the goal is.

## The test

Put everything new through one question: **can the goal be reached without this?**

- **No: it is a blocker.** Do the smallest thing that unblocks the goal, then return to it.
- **Yes: it is a detour.** Append one line under `## Parked` (what, and where you saw it), then carry on. Leave the code as it is.

This covers what you notice on the way: other bugs, cleanups, upgrades, better designs, extra tests. A security hole or a risk of data loss is parked too, and you tell the user right away.

## When the user drifts

- **Correction or added detail about the goal:** follow it. Update the lock file when the outcome, proof or limits change.
- **Quick question:** answer it briefly and return to the goal.
- **Other work:** ask once, in one line: "That is outside the lock. Park it, do it now and come back, or switch the goal?" Recommend one.
- **They already said now, or they answer:** do what they said without arguing. The lock serves the user, and the decision is theirs.

Match the language the user writes in.

## Unlock

1. Produce the "Done when" proof now, with a fresh run. If it fails, the lock stays on and you keep working.
2. Change the first line of the lock file from `# Lock:` to `# Done:` (or `# Dropped:` for `off`).
3. Reply with the result, the proof, and the parked list. Offer to lock onto the parked item you would pick next.

Reach Unlock on your own as soon as the proof passes. After it the session is free: later requests are ordinary work until the user runs `/lock-in` again.
