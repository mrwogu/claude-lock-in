# Security Policy

## Supported versions

Security fixes target the latest release on the default branch.

| Version        | Supported |
| -------------- | --------- |
| Latest release | Yes       |
| Older releases | No        |

## Reporting a vulnerability

Do not open a public issue for suspected vulnerabilities.

Use [GitHub private vulnerability
reporting](https://github.com/mrwogu/claude-lock-in/security/advisories/new).

Include:

- affected version or commit;
- minimal reproduction;
- expected security impact;
- suggested mitigation, when known.

Do not include passwords, tokens, cookies, private URLs, personal data, or
unrelated private information.

## Response

This is a small project maintained in spare time. Reports are handled as soon as practical, the most severe first.

## Scope

The plugin is a set of instructions for Claude. It ships no hooks, scripts or network access. Claude writes a lock file to `.lock-in/` in your project and reads it back.

Anyone who can write to `.lock-in/` in your project can change that text, so treat the folder like any other project instructions. Report anything that makes the skill touch files outside `.lock-in/` without the goal asking for it, run an unexpected command or send data.
