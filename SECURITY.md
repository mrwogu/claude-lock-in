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

The plugin runs one local script on your messages. It reads one lock file from your project and adds its goal section to the conversation. It makes no network calls.

Anyone who can write to `.lock-in/` in your project can change that text, so treat the folder like any other project instructions. Report anything that makes the hook read a file outside `.lock-in/`, run a command or send data.
