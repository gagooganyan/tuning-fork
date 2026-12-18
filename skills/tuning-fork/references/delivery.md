# Delivery and verification

## Inspect the working copy

Before editing and again before handoff, check the project root, revision, branch, index, working tree and untracked files. Only run commands in trusted repositories. Git can invoke locally configured filters. Respect repository trust and host permissions.

With Git 2.45+ and Node.js 24.2+, the bundled helper provides an optional local summary. Replace the first path with the location of `scripts/git-state.mjs` inside the installed skill and the second with the repository root.

```sh
node "/path/to/tuning-fork/scripts/git-state.mjs" "/path/to/repository"
node "/path/to/tuning-fork/scripts/git-state.mjs" "/path/to/repository" --check-clean
```

| Exit | Meaning |
| --- | --- |
| 0 | A summary was produced. With `--check-clean`, a commit exists and Git reported no changes. |
| 1 | With `--check-clean` and a valid summary, the repository has changes or no initial commit. |
| 2 | Usage error or Git status unavailable. Check the path, Git version, permissions and repository trust. |

Missing or invalid JSON, a failed launch or a warning leaves the check unconfirmed. If the helper is unavailable, inspect the same state with trusted Git commands. The rest of the workflow works without Node.js.

- A file may count as both staged and unstaged. The helper treats a rename as deletion plus addition. It does not list ignored files.
- `cachedTracking` uses local references. The helper does not contact the remote to verify its state. Confirm the intended remote branch and commit separately when needed and authorized.
- Share only what the recipient may see. Even a branch name or commit ID can identify private work.

## Check what will travel

1. Inspect `git status --short --untracked-files=all`, `git diff` and `git diff --cached` locally. Compare with the baseline. Check whitespace with `git diff --check` and `git diff --cached --check`. Keep sensitive output out of reports.
2. Trace new imports, fixtures, migrations, schemas, assets, lockfiles and tests. A patch from plain `git diff` omits staged and untracked files. Use `git check-ignore` to investigate unexpected exclusions.
3. Keep unrelated work intact. Avoid bulk staging, resets, cleaning or stashing as a shortcut. Inspect the exact files intended for handoff, including generated artifacts, for secrets and private data.
4. When reproducibility matters, verify the intended revision in a separate clean checkout with declared dependencies, supported tool versions and synthetic settings. Check the build, tests and startup. Record any local dependency that prevented reproduction.

## CI and release

Use the existing project commands and CI policy. When CI changes are in scope, give jobs only the permissions they need. Automate applicable build, type, test, coverage, architecture, dependency and secret checks. Identify checks run only locally.

Before a permitted release, identify the exact artifact, environment, approval, rollback or recovery procedure and stop conditions. After deployment, verify the running version, key journeys, errors and relevant business signals. Report which checks ran, where and with what result. Keep unverified stages explicit.
