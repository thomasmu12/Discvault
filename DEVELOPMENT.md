# DiscVault development workflow

GitHub Issues is the authoritative product backlog; the repository is the authoritative application source. Keep this project separate from home media server procurement.

## Working agreement
- Review open issues and current source before implementation.
- Capture new ideas, bugs, technical debt and related opportunities as issues; search for duplicates first.
- Include user value, acceptance criteria, dependencies and preliminary priority. P0 = critical, P1 = high, P2 = future. Priorities are proposals subject to product owner direction.
- Select related backlog work when it fits the requested change, reduces rework and does not create unnecessary risk. Do not silently expand scope into paid services, account connections or risky migrations.
- Reference issue numbers in commits and issue comments. Record implemented behavior, tests actually run, deployment status and remaining blockers.
- Preserve existing inventory and backup compatibility. Never commit private inventory, credentials or API keys to the public repository.
- Increment application version for releases. Keep changes reviewable and rollback possible.
- Close an issue only when its acceptance criteria are met; distinguish implementation, deployment and real-device acceptance. Keep partially implemented issues open.

## Current focus
1. Reliable barcode identification (#1) and real-device validation (#2).
2. AI shelf import (#3), package/disc/title integrity (#6), and data protection (#12).
3. Digital ownership (#4), continuous scanning/mobile UX (#5), reconciliation (#11), private sync (#7) and regression tests (#10).
4. Remaining enhancements according to priority and dependencies.

The product owner sets direction and accepts features. The development assistant proposes ideas, manages issues and implements authorized changes during active development sessions. No autonomous background development is implied.
