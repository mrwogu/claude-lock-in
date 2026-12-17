# Contributing

Thanks for helping with lock-in. You need Node.js 24 (see `.nvmrc`), npm and Claude Code.

## Setup

```bash
git clone https://github.com/mrwogu/claude-lock-in.git
cd claude-lock-in
npm ci
claude --plugin-dir ./plugin
```

## Make a change

1. Create a branch from `main` and keep the change focused.
2. Add or update tests in `tests/` when the hook changes.
3. When the skill changes, edit `.promptscript/plugin.prs`, run `npm run prompts` and try it in a real session: one normal goal, one detour from you, `/compact`, and `/lock-in done`. Put the result in the pull request.
4. Run the checks:

```bash
npm run validate
claude plugin validate ./plugin --strict
```

Users get only the `plugin/` folder. Keep development files such as `package.json` out of it: Claude Code would install those packages for every user.

The PNG images come from the SVG files in `assets/`. After a change, render them again:

```bash
rsvg-convert -w 1024 -h 1024 assets/icon.svg -o plugin/icon.png
rsvg-convert -w 1280 -h 640 assets/social-preview.svg -o assets/social-preview.png
```

`npm run validate` checks formatting, lint, tests with coverage, pinned actions, leftover placeholders and matching versions. There is no build step and no type checker.

Keep the skill short. Every rule has to change what Claude does, otherwise remove it.

## Commits and pull requests

Use Conventional Commits with a subject up to 70 characters, for example `fix(hook): accept CRLF lock files`. Fill in the pull request template. Never include tokens, private URLs or personal data, also in session examples.

## Generated files

[PromptScript](https://github.com/mrwogu/promptscript) writes the prompts in this repository. Edit the source in `.promptscript/`, never the output:

| Source                              | Output                           |
| ----------------------------------- | -------------------------------- |
| `plugin.prs`                        | `plugin/skills/lock-in/SKILL.md` |
| `project.prs` and the files it uses | `CLAUDE.md` and `AGENTS.md`      |

Install the version from `.github/workflows/promptscript.yml`, then compile:

```bash
npm install --global "@promptscript/cli@<version>"
npm run prompts
```

CI fails when the output does not match the source. The hook and `plugin.json` are written by hand, because PromptScript has no event for user messages and no Claude Code plugin manifest.

## Releases

Release Please opens a release pull request from the commits on `main` and updates the versions and changelog. A maintainer merges it. Users install the plugin from this repository, so there is no build artifact to publish.

For a bad release, revert the change and release a new patch version. Do not move or delete a public tag.
