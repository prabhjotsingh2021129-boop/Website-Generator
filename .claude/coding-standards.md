# Coding standards

Paths are relative to the repository root.

## General
- Use TypeScript, explicit domain types, and existing module boundaries. Avoid introducing `any`, unchecked casts, or non-null assertions to conceal invalid states.
- Follow the surrounding formatting: two-space indentation and single quotes in TypeScript. Avoid whole-repository reformatting.
- Prefer small functions with clear names and reusable domain helpers over duplicated logic.
- Handle loading, errors, cancellation, and stale asynchronous responses explicitly.
- Keep comments for intent, invariants, and compatibility decisions, rather than narrating obvious code.
- Do not add dependencies for behavior already supported by the stack; when needed, update the correct manifest and lockfile together.

## Frontend
- Use the configured `@`, `@templates`, and `@shared` aliases consistently; do not hard-code developer filesystem paths.
- Follow React's hook rules and declare real dependencies. Do not silence hook warnings to hide stale closures.
- Keep form values, preview config, persisted data, and uploaded files as separate responsibilities.
- Choose schemas with `getSiteFormSchema(projectType)` and preserve the type through submission.
- Do not require fields that are hidden for a product type.
- Treat empty collections as deliberate input; do not silently replace them with sample data.
- Match a retained upload to its current field value before substituting file data. A manually entered replacement URL must win over an old upload.
- Preserve action intent across login, retries, and payment dialogs.
- Use accessible labels for icon-only actions and proper form controls.
- Check every affected template, not just the first design in the registry.

## Backend and data
- Keep HTTP validation and auth/ownership middleware on routes; keep reusable business behavior in services.
- Use existing async/error handling and return actionable errors without leaking credentials or internal details.
- Treat monetary amounts and entitlements as server-owned. Preserve INR/paise conversion and the supported plan durations.
- Verify provider signatures against the exact raw request payload where required.
- Preserve API compatibility deliberately. Changes to `data`, `configData`, entitlement fields, or publication routes require caller updates and regression tests.
- Do not rename historical persisted identifiers, delete project history, or run automatic migrations as incidental cleanup.
- Add migration design and rollback guidance before any intentional stored-data transition.

## Tests and documentation
- For a bug, add a test that reproduces the failure and passes with the fix.
- Cover success and failure/cancellation behavior; test observable outcomes rather than internal implementation trivia.
- Use isolated databases and mocked provider calls. Do not read populated `.env` files or call real payment/bot/email services in tests.
- Keep assertions meaningful. Never silently mark tests as passed when required infrastructure failed to start.
- Update customer-facing text when features or contract terms change; do not invent new guarantees, prices, SLAs, or legal policy.
- Keep command and path references synchronized with the repository.
