# Security

## Report privately

Use [GitHub private vulnerability reporting](https://github.com/gagooganyan/tuning-fork/security/advisories/new) for sensitive findings. Include the affected release, operating system, client, a minimal synthetic example and the observed impact. Remove access tokens, personal data, private branch names and logs. If private reporting is unavailable, open an issue asking for a private channel without disclosing details.

## Trust boundaries

Review skills before enabling them. An agent may run tools under the permissions you grant. Keep sensitive projects isolated and apply least privilege.

Use the installer with a trusted source and destination, without concurrent writers. The target root is resolved to its real path. The installer rejects symlinks and junctions in the managed directories below it. Do not run it with elevated privileges.

The Git helper invokes the Git executable on your PATH. Git configuration and filters in an untrusted repository can cause side effects. Keep JSON output private when it includes internal identifiers.

Security fixes target the latest published release.
