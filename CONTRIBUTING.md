# Contributing to Tuning Fork

Start with a small, reproducible example of an agent decision or installation that went wrong. Use synthetic data. For sensitive issues follow [SECURITY.md](SECURITY.md).

## Local checks

Use Node.js 24.2+ and Git 2.45+. No dependency install is needed. From the repository root run

```sh
node --test --experimental-test-coverage --test-coverage-lines=80 --test-coverage-include="scripts/*.mjs" --test-coverage-include="skills/tuning-fork/scripts/*.mjs"
git diff --check
```

For an installer change, include a regression test in a disposable directory. For guidance changes, try a relevant [evaluation scenario](docs/evaluation.md) and describe the observed difference. For client compatibility changes, cite official discovery instructions and say which versions you actually ran.

Keep the canonical skill in `skills/tuning-fork/`. The installer copies an explicit file list. Update it and the tests if the payload changes. Keep translated setup guides consistent with the English instructions. Do not add analytics, hidden network calls or automatic project rule edits.

Send a focused pull request with the behavior, checks, remaining uncertainty and any compatibility impact. Contributions are distributed under the [MIT license](LICENSE).
