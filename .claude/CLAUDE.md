# Claude project instructions

@../AGENTS.md

## Reference map
- Read [architecture.md](architecture.md) to locate feature owners and data flows.
- Read [coding-standards.md](coding-standards.md) before implementation.
- Read [testing.md](testing.md) to select checks and preserve test isolation.
- Read [skills.md](skills.md) for the reusable change workflow and reviewer.
- Consult [README.md](../README.md), [ARCHITECTURE.md](../ARCHITECTURE.md), and the package manifests when more detail is needed.

## Working style
- Explain problems, proposed fixes, and verification results in plain language; the project owner may not know the codebase.
- Prefer a small, complete vertical change over unrelated cleanup.
- Preserve the existing task scope and the owner's in-progress work.
- Keep implementation and review distinct. A review reports findings; implementation happens only when requested.
- Do not add automatic commits, deployment hooks, permission bypasses, or machine-specific configuration.

Use this standard uppercase filename and hidden project directory rather than
inventing alternate instruction entry points.
