# From requirement to evidence

Use the project's existing issue, plan, specification or pull request. For analysis alone, put the relevant findings in the response. A small change rarely needs a new document.

## Establish the baseline

- **New capability.** Identify the user, intended outcome, constraints and exclusions. Describe one successful journey and one meaningful failure. Choose the simplest design that can demonstrate both.
- **Existing behavior.** Compare the accepted requirement with the implementation and observed behavior. Describe the proposed difference, guarantees that must survive and consumers that might break.
- **Conflicting sources.** Cite the conflicting passages and check which decision governs. If the answer changes business behavior and remains unclear, flag the decision and continue safe independent work. Preserve the approved version until its replacement is accepted.

If the repository uses Spec Kit, OpenSpec or a custom workflow, follow the conventions already present. Keep the approved baseline and proposed changes distinguishable. After acceptance, update the authoritative records as permitted. Avoid creating a parallel specification or installing tools to satisfy this guide.

## Record only what helps someone verify the change

| Question | Useful evidence |
| --- | --- |
| What authorizes this work? | Request or issue, decision status and permitted stage |
| What can break? | Affected role, caller, storage boundary or API consumer and its failure mode |
| Why this design? | Chosen approach, meaningful tradeoff, dependencies and migration order |
| How will we know? | Starting conditions, action, observable outcome and negative case |
| What did we verify? | Actual test or manual check, revision, result and limits |
| How can we reverse it? | Safe fallback, impact on persisted state and owner of the next step |

Check module boundaries, dependency direction, authority to write data and the ownership of each business rule. Verify assumptions against callers and configuration. If several versions may coexist, test the supported combinations. Prefer a contract test or import rule for a recurring failure when automation is in scope.

## Worked example · retrying a report export

An illustrative requirement **R-12** says that retrying an export after a lost response must return the original job. The UI currently retries after a timeout. The API creates a fresh job on each request. The worker sends a completion event for every job.

1. Trace the retry from the UI through the API, job store and worker. Decide how long a retry key remains valid and how it is scoped to the requester.
2. Write an integration test that loses the first response after persistence. Retry with the same key and payload. Expect one stored job, the same job ID and one logical completion event.
3. Race two requests. Check that the store enforces uniqueness even when both arrive together. Reject reuse of the key with a different payload. Confirm a different requester cannot retrieve the first job.
4. If old clients omit the key, check the agreed compatibility behavior. If a schema change is required, verify that both service versions can operate during rollout.
5. Record the observed results. If only the sequential test passed, report that concurrent requests and event delivery remain unverified. Keep the requirement open until the agreed checks pass.
