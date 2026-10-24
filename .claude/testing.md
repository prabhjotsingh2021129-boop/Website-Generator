# Testing and verification

Run commands from the repository root unless a command explicitly selects
`backend/`. Package manifests are the source of truth; verify commands after
script changes. Use Node.js 22 as a compatible default; the backend supports
Node.js versions `>=20 <25`.

## Standard checks
- `npm test` — frontend Vitest tests, including jsdom/Testing Library component tests.
- `npm run validate-templates` — checks nested preview-template registration and syntax.
- `npm run build` — frontend TypeScript checking and Vite production bundle.
- `npm --prefix backend run build` — backend TypeScript build.
- `npm run test:backend` — backend unit/integration suite using the backend's own Vitest configuration.
- `npm run lint` — strict repository-wide ESLint check.
- `git diff --check` — whitespace and patch hygiene.

If dependencies are absent, use the existing lockfiles with `npm ci` and
`npm --prefix backend ci`. Do not modify the user's global npm credentials or
registry configuration to resolve an install failure.

## Test isolation
- Frontend tests use `vitest.config.ts`; backend tests use `backend/vitest.config.ts`.
- Both configurations disable environment-file loading. Backend environment setup skips dotenv in test mode.
- Backend integration tests create their own MongoDB through `mongodb-memory-server`; test database startup may require a cached or downloadable MongoDB binary.
- Do not replace the isolated database with the developer's configured MongoDB instance if setup fails.
- Mock Razorpay, Firebase, Resend, Telegram, and WhatsApp interactions as appropriate; do not send live payments, mail, or bot messages.
- On POSIX shells, an additional environment-isolated backend invocation is `env -i PATH="$PATH" HOME="$HOME" NODE_ENV=test npm --prefix backend test -- --reporter=basic`.
- Report failed setup as a failed or blocked check, not a silently successful test run.

## Choose regression coverage by change
- Schema, form conversion, or product identity: `src/utils/siteConfigForm.test.ts`.
- Image persistence, object URLs, and asset indexes: `src/services/projectImages.test.ts`.
- Mounted form image editing: `src/components/form/SiteForm.test.tsx`.
- Draft, login, retry, publishing, and payment gating: `src/components/publishing/PublishPanel.test.tsx`.
- Mini-site rendering and cleared-gallery semantics: `src/templates/mini-site.test.tsx`.
- Post-payment activation polling: `src/utils/pollEntitlement.test.ts`.
- Payment/webhook/public entitlement integration: `backend/tests/api.integration.test.ts`.
- Removed export endpoints and retained route authentication: `backend/tests/publishing-routes.unit.test.ts`.
- Server-owned publication/payment fields and route param validation: `backend/tests/project-billing-fields.integration.test.ts`.
- URL safety, admin matching, webhook secrets, and rate-limit keys: `backend/tests/security-hardening.unit.test.ts`.
- Link rendering across every template and product type: `src/templates/link-safety.test.tsx`.
- Server-reported admin flag, including stale responses and failed sync: `src/features/auth/AuthContext.test.tsx`.
- Bots, OTP, slugs, signatures, and entitlement durations: existing targeted suites in `backend/tests/`.

Add or extend suites when the change needs coverage not listed here. Keep
frontend and backend test discovery separate.

## Browser smoke checks when relevant
- Select and customize each affected product type; confirm preview and selected design agree.
- Save, reopen, edit, and publish a project without requiring hidden fields.
- Upload, replace, and delete images; confirm persisted images work after reopening.
- Confirm clearing a gallery does not restore placeholders.
- Confirm login cancellation performs no deferred action and draft retry does not publish.
- Confirm paid publishing, renewal prompts, live links, and QR-image downloads still work using safe test configuration.

Do not perform a browser flow against production accounts or live providers
without explicit authorization.

## Reporting results honestly
- Report commands, outcomes, and relevant warnings. Do not record fixed passing-test counts as a permanent requirement.
- Repository-wide lint had pre-existing issues during the initial cleanup, including `backend/src/validators/schemas.ts` and `src/hooks/usePageSeo.ts`. Recheck the current baseline instead of assuming these remain or ignoring new errors.
- A Vite large-chunk warning is not a build failure, but should be disclosed if present.
- A focused lint pass does not mean repository-wide lint passed.
- Do not claim live-provider verification, deployment success, or a full security audit from builds and mocked tests alone.
