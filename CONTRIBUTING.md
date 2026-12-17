# Contributing

Thanks for helping with lock-in. You need Node.js 24 (see `.nvmrc`), npm and Claude Code.

## Setup

```bash
git clone https://github.com/mrwogu/claude-lock-in.git
cd claude-lock-in
npm ci
claude --plugin-dir .
```

## Make a change

1. Create a branch from `main` and keep the change focused.
2. Add or update tests in `tests/` when the hook changes.
3. When `SKILL.md` changes, try it in a real session: one normal goal, one detour from you, `/compact`, and `/lock-in done`. Put the result in the pull request.
4. Run the checks:

```bash
npm run validate
claude plugin validate .
```

The second command warns that `CLAUDE.md` is not shipped with the plugin. That is expected: the file is for work on this repository.

`npm run validate` checks formatting, lint, tests with coverage, pinned actions, leftover placeholders and matching versions. There is no build step and no type checker.

Keep the skill short. Every rule has to change what Claude does, otherwise remove it.

## Commits and pull requests

Use Conventional Commits with a subject up to 70 characters, for example `fix(hook): accept CRLF lock files`. Fill in the pull request template. Never include tokens, private URLs or personal data, also in session examples.

## Generated files

`CLAUDE.md` comes from `.promptscript/`. Edit the source, then run `prs validate --strict` and `prs compile`.

## Releases

Release Please opens a release pull request from the commits on `main` and updates the versions and changelog. A maintainer merges it. Users install the plugin from this repository, so there is no build artifact to publish.

For a bad release, revert the change and release a new patch version. Do not move or delete a public tag.
