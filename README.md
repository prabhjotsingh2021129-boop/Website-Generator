# Prabhjot's Local Site Generator

Full-stack LocalBiz site generator with:
- public preview (no login required)
- OTP auth (Firebase)
- Razorpay checkout for project-scoped source access
- 90-day entitlement per paid project
- dashboard for re-download/regenerate/repurchase

## Monorepo layout

- `src/` → frontend generator (React + Vite)
- `backend/` → API (Node + Express + Mongo + Firebase Admin + Razorpay)

## Environment setup

### Frontend `.env`
Copy `.env.example` to `.env` and fill Firebase client values.

### Backend `.env`
Copy `backend/.env.example` to `backend/.env` and fill:
- `MONGODB_URI`
- `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`
- `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`
- `FRONTEND_URL`
- `PRICE_PROJECT_DOWNLOAD_INR`

## Install and run

```bash
# frontend deps
npm install

# backend deps
npm --prefix backend install

# terminal 1
npm run dev

# terminal 2
npm run dev:backend
```

Frontend: `http://localhost:5173`  
Backend: `http://localhost:8080`

## Payment + entitlement flow

1. User previews freely without login.
2. Download CTA checks auth:
   - not logged in → OTP modal
   - logged in → sync user + persist project
3. If no active entitlement:
   - create backend Razorpay order
   - open checkout
   - verify client callback for fast UX
   - webhook is final source of truth
4. Paid order creates 90-day entitlement scoped to that project.
5. Dashboard (`/dashboard/my-websites`) shows status:
   - Active: regenerate + download
   - Expired: repurchase CTA

## Backend API summary (`/api/v1`)

- `POST /auth/sync-user`
- `GET /me`
- `POST /projects`
- `PUT /projects/:id`
- `GET /projects/:id`
- `GET /projects`
- `POST /checkout/create-order`
- `POST /payments/verify-client`
- `POST /payments/webhook`
- `GET /projects/:id/entitlement`
- `POST /projects/:id/generate-zip`
- `GET /projects/:id/download`
- `GET /dashboard/my-websites`

## Scripts

### Frontend root
- `npm run dev`
- `npm run dev:backend`
- `npm run dev:fullstack`
- `npm run build`
- `npm run validate-templates`
- `npm run test:backend`

### Backend
- `npm --prefix backend run dev`
- `npm --prefix backend run build`
- `npm --prefix backend run test`

## Razorpay webhook (dev)

Expose backend (for example with ngrok) and configure webhook URL:

`https://<public-url>/api/v1/payments/webhook`

Use the same secret in dashboard and `RAZORPAY_WEBHOOK_SECRET`.

## Manual QA checklist

- Preview works without login.
- Download prompts OTP login when logged out.
- Successful checkout creates paid order + entitlement.
- Download succeeds with active entitlement.
- Re-download works multiple times within 90 days.
- Expired entitlement blocks download and shows repurchase path.

## Tests

Backend includes:
- unit: entitlement status/window
- unit: Razorpay signature verification
- integration: create-order + webhook + entitlement + expired download block

