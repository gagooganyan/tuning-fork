---
name: tuning-fork
description: Guide software changes from requirements to verified delivery. Use for feature planning, architecture decisions, implementation, bug fixes, refactoring, code review, CI and release readiness. Choose checks by risk, protect work in progress, and link each claim to evidence. Skip general questions unrelated to a project.
---

# Tuning Fork

Start with one observable outcome. Keep a short trail from the request to the evidence that supports it. Answer in the user's language.

## Establish scope

1. Identify the requested action and the stage the project permits. Keep a review read-only unless fixes are requested. For a documentation-only stage, describe tests without creating executable code or infrastructure.
2. Locate the project root, applicable instructions, current plan and accepted decisions. Inspect the starting revision and work in progress before editing. A draft, archived plan or old conversation may be out of date.
3. Use the existing task queue and one owner per edit. Coordinate overlapping work. Preserve unrelated changes. Ask only when an unresolved choice materially affects behavior, safety or authority. Continue independent work within scope.

This skill grants no extra permissions. Respect the user's existing authorization and the host's constraints. Check scope before sending data to another service, spending money, changing access, publishing or deploying.

## Choose the risk level

Use the highest applicable level. Judge the consequences of a mistake, even for a one-line patch. Apply checks relevant to the current stage.

| Level | When to use it | What to establish |
| --- | --- | --- |
| **Basic** | Local, easily reversed change with limited impact | Expected outcome, focused verification and diff review. A sentence may suffice. |
| **Professional** | Shared behavior, multiple components, integrations or an operational service | Trace affected consumers, test the user journey and failure modes, and identify a rollback path. |
| **Critical** | Money, accounting, identity, permissions, sensitive data, irreversible actions or serious harm | Follow [critical checks](references/critical.md) before the affected step. Confirm safeguards, recovery and required approvals. |

## Work the change

1. **Define acceptance.** State what should change, what must stay true and how to observe both. For substantial work, use the [change guide](references/changes.md). Start with the smallest useful slice that exercises the intended behavior.
2. **Trace impact.** Follow actual callers, data flows, permissions, schemas, configuration and tests. Map each material risk to a check. Explain consequential tradeoffs before implementation.
3. **Test first.** For a behavior change, write a focused test, observe it fail for the expected reason, implement the smallest fix, rerun it, then refactor and rerun. For a behavior-preserving refactor, start with a passing characterization test. If a test cannot run, record the obstacle and use the strongest safe alternative. For documentation, check claims, links, examples and status.
4. **Verify and review.** Run relevant unit, integration and end-to-end checks, builds, type checks and security checks using project tooling. Follow the project's coverage policy. Where none exists, aim for 80% line coverage of changed code when measurable. State what was measured. Exercise critical failure paths regardless of the percentage. Review the diff, arrange independent review when required and authorized, resolve serious findings and rerun affected checks. Label self-review accurately.
5. **Hand off.** For Git, CI or release work, use the [delivery guide](references/delivery.md). Compare the final state with the baseline, including new files. Confirm the change can travel with its tests and dependencies. Keep local verification, remote publication, deployment and user acceptance separate.

## Report the result

Give the outcome first, then the evidence, remaining uncertainty and any decision needed. Mention the tested revision or uncommitted changes when it matters. Identify skipped or failing checks and their impact. Use the project's existing records when updates are in scope. Never invent approvals, test results or release status.
