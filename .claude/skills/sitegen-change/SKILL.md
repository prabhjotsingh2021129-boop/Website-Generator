---
name: sitegen-change
description: Safely review and change SiteGen Pro. Use when modifying or investigating its builder, forms, images, templates, saved projects, publishing, payment entitlements, APIs, or chatbots, especially when a fix could affect multiple product types or persisted data.
---

# SiteGen Pro change workflow

## Establish scope
1. Read root `AGENTS.md` and `.claude/coding-standards.md`. Consult `.claude/architecture.md` and `.claude/testing.md` for affected areas.
2. Check the current branch and working tree. Preserve unrelated edits and untracked files.
3. Determine whether the request is review-only, a question, or implementation. Do not edit during review-only work or treat a request for explanation as approval to implement.
4. Trace the feature end to end: UI callers, form schemas, state/config conversion, persistence, backend authorization, and template rendering.
5. Explain intended behavior and failure impact. Plan significant architectural, security-sensitive, or product-contract changes before implementing.

## Preserve the important contracts
- Keep `business-card`, `mini-site`, and `website` distinct throughout selection, validation, preview, saving, and reopening.
- Preserve `projectType` and `templateMeta.selectedTemplateId`; do not substitute a business-category ID for a design ID.
- Use product-aware validation. Do not force hidden website-only fields onto cards or mini-sites.
- Distinguish an unconfigured gallery from an explicitly cleared one.
- Track service images as well as logo, hero, and gallery uploads. Reindex retained files after item deletion.
- Convert tracked uploads before persistence; reject untracked `blob:` URLs and avoid mutating preview data.
- Preserve draft/publish intent through authentication, cancellation, errors, and retries.
- Keep server ownership/admin checks, signature verification, monetary calculations, and historical entitlement identifiers intact.
- Do not restore retired ZIP/source-download code or remove QR downloads or configuration history.

## Implement and verify
1. Add a regression test covering the reported failure; include a relevant negative or cancellation case.
2. Reuse current helpers and make the smallest complete change across callers and contracts.
3. Verify all affected designs/product types, not only the template used in the initial example.
4. Use isolated backend configuration and mock providers. Stop and report missing infrastructure rather than connecting to production.
5. Run relevant checks from `.claude/testing.md`; include both builds and template validation when shared types, registries, or API contracts change.
6. Inspect the diff for unrelated edits, secret exposure, regressions, and stale documentation.
7. Explain what changed and provide exact validation outcomes, remaining concerns, and required deployment coordination.

## Review-only output
Return findings before optional cleanup suggestions. For each actionable finding,
include severity, file/line references, evidence, user impact, proposed correction,
and a verification scenario. Mark hypotheses and unverified areas explicitly.
Return the current behavior and expected corrected behavior in plain English.
Do not write implementation changes unless subsequently authorized.

## Completion boundaries
Do not commit, push, deploy, run seeds/migrations, or change persistent production
records without an explicit request. Do not describe all project behavior as
verified merely because the scoped tests passed.
