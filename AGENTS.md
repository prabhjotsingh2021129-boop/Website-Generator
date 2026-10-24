# SiteGen Pro: agent instructions

## Start here
- Read this file before changing the repository. Follow any more-specific instructions in the affected directory.
- Read `.claude/coding-standards.md` and `.claude/testing.md` before source changes; consult `.claude/architecture.md` for the relevant feature.
- Treat source files and package scripts as the current implementation. Verify documentation rather than assuming it describes tested behavior.
- Run `git status --short --branch` before edits. Preserve existing edits and untracked files; do not reset, clean, stash, switch branches, or overwrite unrelated work without permission.
- For a review-only request, investigate and explain without changing files. For approved implementation, make focused changes with regression coverage.

## Product boundaries
- This is a template-driven hosted publishing platform, not an LLM-generated-code service.
- Support all three project types: `business-card`, `mini-site`, and `website`.
- Source-code ZIP export is retired. Do not reintroduce ZIP generation, source-download endpoints, or marketing promises for source exports unless explicitly requested.
- Preserve QR-image downloads, public previews, draft saving, hosted publishing, customer/admin dashboards, and Telegram/WhatsApp onboarding.
- Publishing plans use 1-, 2-, or 5-year durations. Do not restore a hard-coded 90-day business rule.
- Preserve historical entitlement identifiers and existing project/payment data unless a migration is explicitly designed and approved.

## Change workflow
1. Identify affected callers, schemas, state, persistence, API contracts, and templates before editing.
2. Explain the intended behavior in plain English. For architectural, security-sensitive, or behavior-changing work, present a scoped plan before implementation.
3. Add a focused regression test for each bug; exercise the relevant user journey, not just implementation details.
4. Reuse established helpers and keep changes small. Avoid speculative refactors, unrelated formatting, and silent fallbacks that hide errors.
5. Run relevant checks from `.claude/testing.md`. Report exact commands and outcomes, including failures, skipped checks, and cancellations.
6. Inspect `git diff --check`, changed files, and the final diff. Explain remaining risks without claiming a complete audit.

## Safety
- Do not read, print, copy, commit, or include secret values in prompts, logs, fixtures, documentation, or screenshots.
- Use `.env.example` files for configuration names, not populated `.env` files for investigation.
- Tests must use isolated configuration and mock external providers; never point tests, seeds, or migrations at production data.
- Do not change payment authorization, webhook signature checks, ownership/admin guards, or entitlement compatibility incidentally.
- Ask before running seeds, migrations, destructive database operations, or changing persistent records.
- Do not weaken tests, validation, or lint rules merely to make checks pass. Distinguish pre-existing failures from regressions.
- Do not commit, push, create a pull request, or deploy unless requested.

## Completion
- Summarize what changed, how behavior is preserved, and what was verified.
- Do not equate mocked provider tests with live Razorpay, Firebase, Resend, Telegram, or WhatsApp verification.
- Update relevant instructions when project contracts or commands change. Keep guidance concise and avoid duplicating policy across files.
- These Markdown files guide agent behavior; they do not replace runtime validation, permissions, or human review.
