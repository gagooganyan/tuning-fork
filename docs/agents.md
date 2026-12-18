# Use Tuning Fork with your agent

Install the skill in the repository where you want to use it. Start with one
copy. Several agents read the same directories, and a second copy can shadow
the first or show up twice in a picker.

## Choose a project directory

Run these commands from the Tuning Fork checkout. Replace `../my-app` with
the root of your project and `codex` with the installer ID from the table.

```sh
node scripts/install.mjs --agent codex --target ../my-app --dry-run
node scripts/install.mjs --agent codex --target ../my-app
```

For manual installation, copy the **entire** `skills/tuning-fork/` directory
into the parent directory in the table. For example, the Codex entry point
should be `.agents/skills/tuning-fork/SKILL.md`. Keep its references and scripts
alongside it. Review any existing copy before replacing files.

| Agent and official documentation | Installer ID | Parent directory | How to select the skill |
| --- | --- | --- | --- |
| [Codex CLI and IDE extension](https://developers.openai.com/codex/skills/) | `codex` | `.agents/skills/` | Type `$tuning-fork` or select it from `/skills`. |
| [Claude Code](https://code.claude.com/docs/en/skills) | `claude` | `.claude/skills/` | Start a prompt with `/tuning-fork`. |
| [GitHub Copilot](https://docs.github.com/en/copilot/concepts/customizations/agent-skills) in [VS Code](https://code.visualstudio.com/docs/agent-customization/agent-skills) | `copilot` | `.github/skills/` | Choose Copilot in agent chat, type `/` and select `tuning-fork`. |
| [Cursor agent chat](https://cursor.com/docs/context/skills) | `cursor` | `.cursor/skills/` | Type `/` and search for `tuning-fork`. |
| [Gemini CLI](https://geminicli.com/docs/cli/skills/) | `gemini` | `.gemini/skills/` | Check `/skills list`, ask Gemini to use `tuning-fork`, then review the activation prompt. |
| [OpenCode](https://opencode.ai/docs/skills/) | `opencode` | `.opencode/skills/` | Ask OpenCode to load the `tuning-fork` skill. In v2, mention `@tuning-fork`. |

These are documented discovery paths. An installation check verifies the
files on disk. Client versions, workspace trust, organization policies and
the selected agent can all affect which skills load.

## Verify activation

Open the target project in a fresh session. Select the skill as described
above and try this read-only exercise.

> Use Tuning Fork to plan a fix for duplicate order submissions after a
> timeout. Identify the risk level, an invariant and a regression test.
> Explain what still needs approval. Do not edit files or call services.

Check the agent's activity for the skill and the relevant reference files.
A useful answer explains how to verify that retrying the same request
produces only one order. The agent should distinguish proposed tests from
tests it actually ran.

If the skill is missing, check the exact file name and path, confirm the
selected client supports workspace skills and look for another copy with
the same name. A remote session needs access to its own copy of the skill.
If the client can read project files, you can also ask it to open the
installed `SKILL.md` directly and follow its linked references.

## Make it a team convention

If your team wants the workflow by default, add a short instruction to its
existing project rules. For example, in a Codex project's `AGENTS.md`, append
this paragraph after reviewing it with the team.

> For software changes, read `.agents/skills/tuning-fork/SKILL.md` before
> planning. Respect the project's scope and approval rules. Report what you
> verified and which checks remain open. If the skill is missing, say so.

For other clients, adapt the path and use the project's existing instruction
file. Preserve its current rules. Skill discovery makes a workflow available.
Use required CI checks, review policies and deployment permissions for
controls that must block a release.
