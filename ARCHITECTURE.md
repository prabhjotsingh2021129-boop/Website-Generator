# Architecture

## System overview

```
Frontend (React + Vite)
  ├─ Public builder + live preview (no auth)
  ├─ Save draft / publish
  │    ├─ Firebase OTP login
  │    ├─ Razorpay checkout
  │    └─ Check project entitlement before publishing
  └─ My Websites dashboard

Backend (Express + MongoDB)
  ├─ Firebase token verification middleware
  ├─ Projects API
  ├─ Checkout + payment APIs
  ├─ Razorpay webhook (signature verified, idempotent)
  ├─ Entitlement APIs (1-, 2-, or 5-year project access)
  └─ Hosted publishing + public project APIs
```

## Repository layout

```
backend/
  src/
    config/
    controllers/
    middleware/
    models/
    routes/
    services/
    validators/
    app.ts
    server.ts

src/
  components/
  features/
    auth/
    payment/
    dashboard/
  services/api/
  templates/
```

## Auth + payment flow

1. Preview remains public.
2. Save or publish click:
   - if unauthenticated: OTP modal
   - if authenticated: sync user + project upsert
3. If entitlement missing/expired:
   - backend creates Razorpay order using server-side fixed amount
   - frontend opens checkout
   - client verify endpoint gives immediate UX feedback
4. Webhook (`payment.captured`) is source of truth:
   - verifies signature
   - idempotently marks order paid
   - stores payment event
   - creates/refreshes entitlement for the selected plan duration
5. Published projects render at `/site/:slug`; public access requires an active entitlement.
6. Uploaded images are converted to persistable data before saving, including service images.

## Data model

Collections:
- `User`
- `Project`
- `ProjectVersion`
- `Order`
- `Payment`
- `Entitlement`

Entitlement is project-scoped and time-bound:
- one payment unlocks exactly one project
- hosted publishing and project updates
- validity = selected plan duration

## Security controls

- Firebase Admin token verification on protected endpoints.
- Owner checks for project, order, and publishing actions.
- Razorpay signature verification for both callback helper and webhook.
- Rate limiting + helmet + CORS + centralized error handling.
- Frontend never sees Razorpay secret or Firebase admin credentials.

## Templates and compatibility

- Preview templates are lazy-loaded from `src/templates/previewRegistry.tsx`.
- Product-aware schemas preserve project type through form submission and saving.
- ZIP generation and source-download routes have been removed; QR-image downloads remain.
- Project versions still retain configuration snapshots.
- Existing entitlement type identifiers are retained to avoid invalidating historical purchases.
- No data migration or deletion is required for retiring downloads.
