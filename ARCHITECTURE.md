# Architecture

## System overview

```
Frontend (React + Vite)
  ├─ Public builder + live preview (no auth)
  ├─ Download interception
  │    ├─ Firebase OTP login
  │    ├─ Razorpay checkout
  │    └─ Poll entitlement/download readiness
  └─ My Websites dashboard

Backend (Express + MongoDB)
  ├─ Firebase token verification middleware
  ├─ Projects API
  ├─ Checkout + payment APIs
  ├─ Razorpay webhook (signature verified, idempotent)
  ├─ Entitlement APIs (90-day project access)
  └─ Download + log APIs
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
2. Download click:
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
   - creates/refreshes entitlement (valid 90 days)
5. Download endpoint checks owner + active entitlement, logs download, returns short-lived ticket metadata.

## Data model

Collections:
- `User`
- `Project`
- `ProjectVersion`
- `Order`
- `Payment`
- `Entitlement`
- `DownloadLog`

Entitlement is project-scoped and time-bound:
- one payment unlocks exactly one project
- unlimited downloads
- validity = 90 days

## Security controls

- Firebase Admin token verification on protected endpoints.
- Owner checks for every project/order/download action.
- Razorpay signature verification for both callback helper and webhook.
- Rate limiting + helmet + CORS + centralized error handling.
- Frontend never sees Razorpay secret or Firebase admin credentials.

## Notes on ZIP generation

- Existing client-side zip builder remains available for preview tooling.
- Paid flow now routes through backend entitlement checks before serving download metadata.
- For production, replace local zip placeholders with object storage + signed URL issuance.
