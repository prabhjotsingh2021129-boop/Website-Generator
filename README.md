# Prabhjot's Local Site Generator

Full-stack LocalBiz site generator with:
- public preview (no login required)
- Email OTP auth (Resend + Firebase custom tokens)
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
- `RESEND_API_KEY`, `RESEND_FROM_EMAIL` (verified sender domain in Resend)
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

## Email OTP login flow

1. Frontend `AuthModal` calls `POST /api/v1/auth/send-otp` with `{ email }`.
2. Backend sends the code via **Resend** (keys only in `backend/.env`).
3. User enters OTP; frontend calls `POST /api/v1/auth/verify-otp` with `{ email, otp }`.
4. Backend returns a Firebase **custom token**; frontend calls `signInWithCustomToken`.
5. Firebase session is synced to MongoDB via `POST /auth/sync-user`.

The frontend never talks to Resend directly — only `VITE_API_BASE_URL` and Firebase client config are required in the root `.env`.

## Backend API summary (`/api/v1`)

- `POST /auth/send-otp`
- `POST /auth/verify-otp`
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

## Deploy backend on Render

| Setting | Value |
|---------|--------|
| Root Directory | `backend` |
| Build Command | `npm install && npm run build` |
| Start Command | `npm start` |
| Health check | `/health` |

Set all variables from `backend/.env.example`. Use `NODE_ENV=production`. Do **not** set `PORT` (Render sets it).

**CORS:** Set `FRONTEND_URL` or `CORS_ORIGINS` to every frontend origin that will call the API, comma-separated, e.g. `http://localhost:5173,https://your-app.vercel.app`. If the browser says the allowed origin is `5174` but you use `5173`, add both or fix `FRONTEND_URL` on Render.

**Build failed with missing `@types/express`?** Render skips devDependencies when `NODE_ENV=production`. This repo fixes that by keeping `typescript` and Express types in `dependencies` and adding `backend/.npmrc` with `include=dev`. Push latest code and redeploy.

Optional: set **Node version** to `20` in Render (Environment → `NODE_VERSION=20`) for LTS stability.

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

