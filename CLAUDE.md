# CLAUDE.md

<!-- PromptScript static | source: .promptscript/project.prs | target: claude - do not edit -->

## Project

You maintain lock-in, a small public Claude Code plugin that keeps a session
on one goal. Make small, reviewable changes and keep the skill short.

## Tech Stack

Node.js 24 for the repository checks, none for users

## Architecture

skill: .promptscript/plugin.prs holds all rules for the agent, prs build plugin writes plugin/skills/lock-in/SKILL.md, package: Only plugin/ is installed by users. The Claude plugin directory refuses hooks and scripts there, state: The agent writes .lock-in/<session id>.md in the user's project, checks: scripts/check.mjs covers repository rules

## Context

- Project: claude-lock-in
- Purpose: Keep Claude Code and its user on one goal
- Language: PromptScript and Markdown
- Package Manager: npm

## Code Style

- Keep the plugin to prompts and metadata, without hooks, scripts or dependencies
- Use English and plain hyphens in code, comments and docs
- State what to do instead of listing what to avoid
- Keep SKILL.md under 6000 characters so it survives compaction whole
- Try every SKILL.md change in a real session before merging
- Run npm run validate before every commit

## Git Commits

- Format: Conventional Commits
- Subject Limit: 70

## Don'ts

- Don't commit credentials or personal data
- Don't add telemetry or network access
- Don't edit CLAUDE.md, AGENTS.md or SKILL.md by hand, edit .promptscript and run npm run prompts
- Don't use GitHub Actions without a commit SHA pin
- Don't publish, push, release or change repository settings without explicit authorization
