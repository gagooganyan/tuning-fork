# ![Tuning Fork — One standard. Every project.](assets/banner.svg)

**English** · [Русский](docs/README.ru.md) · [Español](docs/README.es.md) · [简体中文](docs/README.zh-CN.md)

[![Checks](https://github.com/gagooganyan/tuning-fork/actions/workflows/checks.yml/badge.svg?branch=main)](https://github.com/gagooganyan/tuning-fork/actions/workflows/checks.yml)
[**Download v0.1.0**](https://github.com/gagooganyan/tuning-fork/releases/tag/v0.1.0) · [Agent setup](docs/agents.md) · [Read the skill](skills/tuning-fork/SKILL.md) · [MIT](LICENSE)

A portable skill for coding agents. It asks the agent to trace each change back to a requirement, choose checks based on what could go wrong, and show what it actually verified.

Consider a checkout that times out. A retry might place a second order. Tuning Fork guides the agent to check what happened to the first request, test concurrent retries, and say whether it verified the database outcome or just the UI.

## Try it in a project

[Website and demo](https://gagooganyan.github.io/tuning-fork/) · [Comparison](docs/results.md)

For Codex, run this from your project root after checking for an existing copy.

```sh
npx skills@1.11.0 add gagooganyan/tuning-fork --skill tuning-fork --agent codex --copy
```

This pins the external [Skills CLI](https://skills.sh/docs/faq). It fetches the current skill from GitHub and writes `skills-lock.json`. Open a fresh Codex session and try the prompt below.

### Alternative · Install from the release

Download and extract the [release](https://github.com/gagooganyan/tuning-fork/releases/tag/v0.1.0). From the extracted folder, use Node.js 24.2+ to preview the install, then run it. Replace `../my-project` with the root of your trusted project.

```sh
node scripts/install.mjs --agent codex --target ../my-project --dry-run
node scripts/install.mjs --agent codex --target ../my-project
```

| Coding agent | Installer ID | Project skill folder |
| --- | --- | --- |
| Codex | `codex` | `.agents/skills/tuning-fork/` |
| Claude Code | `claude` | `.claude/skills/tuning-fork/` |
| GitHub Copilot in VS Code | `copilot` | `.github/skills/tuning-fork/` |
| Cursor | `cursor` | `.cursor/skills/tuning-fork/` |
| Gemini CLI | `gemini` | `.gemini/skills/tuning-fork/` |
| OpenCode | `opencode` | `.opencode/skills/tuning-fork/` |

**Prefer a manual install?** Copy [`skills/tuning-fork/`](skills/tuning-fork) to the matching folder above. The Markdown workflow works without Node.js. Choose one location first, as some agents share discovery paths.

Open a fresh agent session in the target project. In Codex, try this prompt.

> Use $tuning-fork to review the last change. What behavior should it preserve, what could break, and which check would give us the most confidence? Keep the review read-only.

See [activation instructions for each client](docs/agents.md) and a short team rule for using the skill by default. The shared instructions are in English. Ask for the response in your language.

## How much verification is enough?

| Risk | Example | Evidence to ask for |
| --- | --- | --- |
| **Basic** | Correct a button label | The intended screen and a focused diff |
| **Professional** | Preserve a filter across pages | A failing regression test, a fix, and a passing user journey |
| **Critical** | Change who can see a record | Allowed and denied cases, isolation between users, review and recovery |

The skill works with the specifications and approvals you already have. Its guides cover [change planning](skills/tuning-fork/references/changes.md), [critical operations](skills/tuning-fork/references/critical.md) and [delivery](skills/tuning-fork/references/delivery.md). Try the [evaluation scenarios](docs/evaluation.md) to compare behavior across clients.

## What runs on your machine

- The bundled `scripts/install.mjs` installer has no npm dependencies or network calls. It writes one skill directory and any missing parent directories. It leaves project instructions alone. The target defaults to the current directory. Identical installations are safe to repeat. If files differ, it stops.
- The optional [Git helper](skills/tuning-fork/scripts/git-state.mjs) summarizes working tree changes locally using Node.js 24.2+ and Git 2.45+. Run it only in trusted repositories. A clean working tree cannot prove a successful build or a remote push.
- The agent decides how to apply the guidance under its own permissions. Installation does not start a background audit. Use CI and repository permissions for mandatory checks.

To upgrade, compare the installed directory against the new release. Save any local edits before replacing it. To uninstall, remove only the installed `tuning-fork` directory and any rule you added yourself.

[Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [Changelog](CHANGELOG.md) · [Brand assets](assets/README.md)
