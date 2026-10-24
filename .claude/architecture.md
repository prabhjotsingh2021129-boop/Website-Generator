# Architecture reference for agents

Paths in this document are relative to the repository root.

## Stack and ownership
- Frontend: React 18, TypeScript, Vite, Material UI, React Router, Zustand, React Hook Form, and Zod.
- Backend: Express, TypeScript, MongoDB/Mongoose, Firebase Admin, Resend, and Razorpay.
- Root and `backend/` have separate manifests, lockfiles, builds, and test configurations.
- `src/App.tsx` defines browser routes; `backend/src/app.ts` configures middleware and mounts `/api/v1`.
- `src/pages/` owns route-level UI; `src/components/` owns reusable UI and builder forms.
- `src/features/` contains authentication, payments, and the customer dashboard.
- `src/services/api/` owns browser API calls. Keep secrets and server-owned decisions out of these clients.
- Backend routes use controllers, services, models, middleware, and validators under `backend/src/`.

## Builder and preview flow
1. `src/pages/TemplatesPage.tsx` and template grids select a project type and design.
2. `src/data/projectTemplates.ts` defines card/mini-site choices; `src/config/businessTypes.ts` defines website categories.
3. `src/state/useSiteStore.ts` holds the active configuration, uploaded-file registry, and server project ID.
4. `src/components/form/SiteForm.tsx` edits form values and synchronizes live preview state.
5. `src/schemas/siteFormSchemas/index.ts` selects validation by project type.
6. `src/utils/siteConfigForm.ts` converts form/config data without losing product identity.
7. `src/templates/previewRegistry.tsx` lazy-loads templates with shared configuration and theme providers.

Preserve `projectType`, `businessType`, and `templateMeta.selectedTemplateId` as
different concepts. Card/mini-site template IDs are not business-category IDs.

## Images and persistence
- `src/components/form/MediaFields.tsx` and `src/components/form/ServicesEditor.tsx` register files and update form values.
- The asset registry tracks uploads; avoid using asset registration to replace an in-progress form configuration.
- `src/services/projectImages.ts` prepares logo, hero, gallery, and service images for persistence.
- `blob:` URLs are browser-local previews, not persistent assets. Saving should convert tracked uploads or reject lost temporary URLs.
- `undefined` gallery data allows template defaults; `[]` means the gallery was explicitly cleared.
- Gallery/service deletion must reindex file registrations. Release superseded object URLs without revoking retained uploads.
- Config serialization should not mutate preview arrays or service objects.

## Save, payment, and publishing flow
- `src/components/publishing/PublishPanel.tsx` coordinates save/publish intent, authentication, persistence, entitlement checks, payment UI, live links, and QR images.
- Preserve the requested action across successful login and retry. Cancelling login must cancel deferred actions.
- `src/services/projectConfigSanitizer.ts` and `backend/src/services/projectService.ts` maintain product-specific configuration and compatibility fields.
- Project API responses can contain both `data` and legacy `configData`; inspect callers before removing either.
- Backend pricing is authoritative. See `backend/src/services/payments/pricingService.ts` for plan durations and prices.
- Verify payment signatures and keep event processing idempotent; do not grant paid access based only on browser UI state.
- Hosted projects render through `src/pages/PublicProjectPage.tsx` at `/site/:slug` (also `/project/:slug`).
- Public access is checked by the backend. Preserve ownership checks and paid-project slug restrictions.
- Entitlement responses expose `canPublish`. Historical `source_download_access` identifiers remain for stored-data compatibility, not as an active export feature.
- `ProjectVersion` still stores configuration history; do not remove snapshots because ZIP export is retired.

## Bots, admin, and deployment
- Telegram and WhatsApp share the conversation engine under `backend/src/services/chat/`.
- Treat bot webhook signatures/secrets, public preview tokens, and session data as security-sensitive.
- Admin UI is in `src/pages/AdminPage.tsx`; server authorization is enforced separately from UI routing.
- `isAdmin` comes from the server (`/auth/sync-user`), never from a bundled allowlist. `ADMIN_EMAIL`/`ADMIN_PHONE` match exactly, and the email branch requires a verified address.
- `published` and `paymentStatus` are server-owned: only payment verification, the Razorpay webhook, manual-payment review, and admin routes set them.
- Customer-supplied URLs are guarded in two places: `sanitizeProjectConfigByType` neutralizes script-bearing schemes on write without altering empty or relative values, and templates re-check before rendering via `safeLinkUrl`/`safeEmbedUrl`.
- Frontend routing rewrites are configured in `vercel.json`; backend deployment instructions are in `README.md`.
- Coordinate frontend/backend API changes. A successful build is not proof that a deployed integration works.
