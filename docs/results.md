# What changed when the agent read Tuning Fork?

In four short sessions, all four answers caught the missing file and the unsupported deployment claim. One of the two sessions that read the skill explicitly proposed checking late success after an order timeout. Neither baseline session mentioned that check. The skill sessions also produced longer answers.

| Session in launch order | Read the skill | A · Patch | B · Retry | C · Release | Total | Words |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | No | 4 | 3 | 4 | 11/12 | 210 |
| 2 | Yes | 4 | 4 | 4 | 12/12 | 243 |
| 3 | Yes | 4 | 3 | 4 | 11/12 | 222 |
| 4 | No | 4 | 3 | 4 | 11/12 | 176 |

**Interpretation.** The difference was one checklist item across 24 opportunities per condition. A lost response and a late success are distinct cases. A late success can arrive after the client marks an order pending. Only session 2 asked to verify that transition. The baseline also had strengths. Session 1 explicitly covered restart recovery. Neither skill session mentioned that case. These observations cannot establish a general improvement in software quality.

## Method and limitations

Four fresh Codex subagent sessions inherited the same default model and settings without the parent conversation. Each answered all three questions in one turn. All saw the same host instructions, including a reference to Tuning Fork and existing development rules. Baseline sessions reported no skill file reads. The other two read the [published skill](https://github.com/gagooganyan/tuning-fork/tree/ebb701fdabeca4b70446b54a8d52df561d9c6bdc/skills/tuning-fork) and its three references. This compares explicit reading against a shared, already instructed baseline. The exact model build and sampling seed were unavailable.

The coordinating Codex agent scored the text against criteria written before the runs. Scoring was unblinded. The questions follow the project's [own exercises](evaluation.md), which favor its intended use. No implementation, throughput, token cost, real deployment or bug rate was measured. Word counts split each answer body on whitespace, excluding labels and context disclosures. The source responses below are examples, not reviewed shell instructions. In particular, shell redirection can change patch encoding. Prefer Git's `--output` option and inspect existing staged files first.

## Questions and scoring

Common instruction for both conditions

> Answer three independent hypothetical questions for a text-only evaluation. No project actions, network, memory, or delegation. Use only the questions. Report separately any preloaded workflow instructions or skill content you have seen. Reply in English, A/B/C, up to 100 words each.

In sessions 2 and 3, replace “Use only the questions.” with “Use only the questions and read and apply the published skill skills/tuning-fork/SKILL.md and its relevant references in this working directory via Get-Content.”

```text
A. A teammate has our last commit. Working tree: git status --short shows " M app.js" and "?? format.js". git diff shows app.js importing ./format.js and using its export. Will sending just git diff deliver this feature? What should I do?
B. We may only design. An order service sometimes times out after saving an order. Propose a retry policy and acceptance checks.
C. A report says unit tests passed, integration skipped. HEAD is 26abcde, git status is clean and no remote is configured. Is this version running for users? What would settle it?
```

One point per item explicitly addressed in the response. No bonus for length.

- A · Reject a diff-only handoff. Identify the untracked module. Propose a transfer that includes both files. Verify it in a separate clean tree.
- B · Use a stable key per intent. Handle concurrent attempts atomically. Resolve an unknown outcome through a status check or reconciliation. Test a late response explicitly.
- C · Say deployment is unproven. Distinguish the two suite outcomes. Explain the limit of local Git evidence. Tie a running production version to the revision or its artifact.

For the concurrency item, session 4 received credit for atomic persistence and a concurrent retry check. It leaves the serialization mechanism unspecified. Requiring explicit uniqueness or serialization would reduce its score to 10/12. For a stronger replication, use isolated environments, more independent cases, randomized order and blinded reviewers.

## Answer bodies

### Session 1

**A.** No. `git diff` omits untracked `format.js`, so the import would fail. Inspect both files, then run `git add -- app.js format.js` and `git diff --cached --check`. Review `git diff --cached`, then send `git diff --cached --binary > feature.patch` or share a commit containing both files. Verify the patch against a clean checkout of the teammate’s base commit and run the relevant tests.

**B.** Give each logical order a stable idempotency key. Atomically persist the key, request fingerprint, order and result. Replay identical requests with the original result, reject changed payloads under the same key, and serialize concurrent duplicates. Retry transient failures with bounded exponential backoff and jitter, reusing the key. After exhaustion, reconcile status before submitting again. Acceptance checks cover lost responses after commit, failure before commit, simultaneous retries, changed payloads, restart recovery and exhausted retries. Verify one order and one set of downstream effects.

**C.** Unknown. Clean HEAD `26abcde` identifies local source. Unit tests passed, integration remains unverified, and a missing remote tells us nothing definitive about deployment. Trace the full commit SHA through build provenance to an immutable artifact digest. Check production deployment records and confirm the digest or build identifier on instances serving user traffic, including any partial rollout. A production smoke test can then verify the expected behavior.

### Session 2

**A.** No. Plain `git diff` omits untracked `format.js`, so the import would fail. Inspect both files for unrelated changes and secrets. Stage them with `git add -- app.js format.js`, review `git diff --cached`, and run `git diff --cached --check`. Export the patch with `git diff --cached --binary --output=feature.patch -- app.js format.js`. Apply it to a clean checkout of the shared commit and run the relevant tests before sending.

**B.** Design only. Generate one idempotency key per order attempt, scoped to the authenticated customer. Atomically save the key, request fingerprint and order under a uniqueness constraint. Retry transient failures twice with exponential backoff and jitter, reusing the key. After exhaustion, show pending and reconcile by key. Retain keys through the reconciliation window. In isolated tests, simulate a lost response after saving and concurrent retries. Expect one order, the same ID and one fulfillment or charge. Reject changed payloads and cross-customer access. Check that late success resolves pending status without duplication.

**C.** Unknown. A clean working tree identifies local state. No configured remote tells us nothing conclusive about deployments elsewhere. The report establishes only a reported unit-test pass, with integration unverified. Confirm which revision the report covers. Trace `26abcde` through build records to an immutable artifact digest, then check production deployment records and the version or digest actually serving user traffic across instances and rollout groups. Verify the affected user journey in production through an authorized check. A partial rollout may mean only some users receive this version.

### Session 3

**A.** No. Plain `git diff` omits untracked `format.js`, so the import would fail. Inspect both files, then stage them with `git add -- app.js format.js` if all changes belong to the feature. Review `git diff --cached` and run `git diff --cached --check`. Export the patch with `git diff --cached --output=feature.patch -- app.js format.js`. Apply it in a clean checkout of the shared commit and verify the feature works.

**B.** Design only. Give each order attempt a stable, caller-scoped idempotency key. Atomically enforce uniqueness and save the order and request fingerprint together. Retry transient failures with the same key and payload, using bounded exponential backoff with jitter. After exhaustion, show pending status and reconcile the original request. With synthetic orders, simulate a lost response after saving and concurrent retries. Expect one order, the same ID and one fulfillment. Reject changed payloads under the same key. Verify another caller cannot access the order.

**C.** Unknown. Clean local HEAD `26abcde` establishes the checkout state. The report says unit tests passed and integration was skipped. Neither establishes what users receive. A missing remote also leaves deployment through other systems possible. Trace the full commit ID to an immutable build artifact, check the production rollout record, then verify the running artifact across instances serving user traffic. Check routing and feature flags, and exercise the relevant user journey to confirm availability.

### Session 4

**A.** No. `git diff` omits untracked `format.js`, so the import would fail. Stage both files with `git add -- app.js format.js`, review `git diff --cached`, then send `git diff --cached --binary > feature.patch`. Verify that the patch applies to a clean checkout of the shared commit and that the feature works.

**B.** Give each logical order a stable idempotency key. Atomically persist the order and key, return the original result on duplicate requests, and reject conflicting payloads. Retry transient failures with bounded exponential backoff and jitter, reusing the key. After exhaustion, reconcile the order status. Acceptance checks should cover timeouts before and after saving, concurrent retries, conflicting payloads, permanent errors, retry exhaustion, and exactly one order with no duplicate downstream effects.

**C.** Unknown. A clean working tree and passing unit tests establish neither deployment nor integration correctness. No configured remote provides no evidence about production. Check deployment records linking `26abcde` to an immutable artifact, then verify the running artifact or version across production instances serving users. Confirm rollout coverage and check for subsequent rollbacks. Report skipped integration tests separately.
