# Critical changes

Identify the asset, the actor, the trust boundary and the outcome that must never occur. For each risk, name the safeguard, a way to verify it and the person or role authorized to accept any remaining risk.

Separate permission to design, test locally, integrate with a provider and operate a live service. For documentation-only work, produce acceptance criteria and an evaluation plan. Use synthetic fixtures and isolated environments for tests. Keep real credentials, customer records and funds out of examples.

## Select checks by consequence

| Area | Invariant to establish | Cases worth testing |
| --- | --- | --- |
| Money and accounting | Each authorized operation has one intended economic effect. Balances, fees, precision, currency and rounding follow the ledger rules. | Concurrent retries, partial completion, delayed events, reconciliation and auditable compensation |
| Identity and permissions | The service enforces access at the resource boundary. A user can act only within the authorized role and tenant. | Allowed action, denied action, revoked access, expired session and isolation of demo settings |
| Sensitive data | Only required fields reach approved destinations. Storage, retention and deletion follow the project's data policy. | Logs, error responses, telemetry, exports and recovery copies with synthetic markers |
| Schema or data migration | The supported versions agree on the meaning of persisted records. Recovery has been demonstrated. | Interrupted migration, replay, old and new readers, restore test and reconciliation after recovery |

## When the result is unknown

A provider timeout may occur after a payment succeeds. Keep the operation identifiable and pending reconciliation. Check the original operation through an authorized mechanism before any action that could repeat its effect. In a sandbox, simulate a late success and duplicate notification. Verify the final ledger and user-visible status. Rolling back application code cannot reverse an external transaction.

## Before release

- Require evidence for each material invariant. Distinguish model results, isolated tests and observations from the intended environment.
- Confirm independent review and any specialist or owner approvals the project requires. An agent's assessment cannot substitute for a required human sign-off.
- Identify stop conditions, recovery steps, the incident owner and signals that can be observed without exposing sensitive data.
- If an invariant fails or a required approval is missing, pause the affected action. Report the risk privately through an authorized channel, omit secrets and continue safe independent work. Keep access and credential changes within explicit authority.
