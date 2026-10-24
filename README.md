# Prabhjot's Local Site Generator

Full-stack LocalBiz site generator with:
- public preview (no login required)
- Email OTP auth (Resend + Firebase custom tokens)
- Razorpay checkout and optional manual payment review for project-scoped publishing
- 1-, 2-, or 5-year publishing plans per paid project
- dashboard for editing, publishing, and renewing projects
- digital business cards, mini-sites, and business websites with live previews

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
2. Save or publish checks auth:
   - not logged in → OTP modal
   - logged in → sync user + persist project
3. If no active entitlement:
   - create backend Razorpay order
   - open checkout
   - verify client callback for fast UX
   - webhook is final source of truth
4. Paid order creates an entitlement scoped to that project for the selected plan duration.
5. Dashboard (`/dashboard/my-websites`) shows status:
   - Active: edit and publish
   - Expired: renewal CTA

ZIP/source-code export has been retired. Projects are published at `/site/:slug`;
QR images can still be downloaded. Existing entitlement records and project
version snapshots remain compatible.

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
- `POST /projects/:id/publish`
- `POST /projects/:id/renew`
- `GET /dashboard/my-websites`
- `GET /whatsapp/webhook` — Meta webhook verification (optional)
- `POST /whatsapp/webhook` — incoming WhatsApp messages (optional)
- `POST /telegram/webhook` — incoming Telegram messages
- `GET /chat/preview/:token` — public preview config for bot share links

## Scripts

### Frontend root
- `npm run dev`
- `npm run dev:backend`
- `npm run dev:fullstack`
- `npm run build`
- `npm run validate-templates`
- `npm test`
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

## Telegram chatbot (recommended — free)

The bot walks users through business type, name, owner, phone, city, and address, then sends a **preview link** on your Vercel frontend (`/preview/{type}?t={token}`).

### 1. Create a bot with BotFather

1. Open Telegram and message [@BotFather](https://t.me/BotFather).
2. Send `/newbot`, choose a display name and username (must end in `bot`).
3. Copy the **HTTP API token** BotFather returns.

### 2. Configure Render (backend)

| Variable | Example |
|----------|---------|
| `TELEGRAM_BOT_TOKEN` | Token from BotFather |
| `TELEGRAM_WEBHOOK_SECRET` | Any random string (e.g. `sitegen_tg_secret_2024`) |
| `FRONTEND_URL` | `https://website-generator-murex.vercel.app` (no trailing slash) |

Redeploy after saving env vars.

### 3. Register the webhook

Run once (replace placeholders):

```bash
curl -X POST "https://api.telegram.org/bot<TELEGRAM_BOT_TOKEN>/setWebhook" \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://localbiz-api-x7ti.onrender.com/api/v1/telegram/webhook",
    "secret_token": "<TELEGRAM_WEBHOOK_SECRET>"
  }'
```

You should get `{"ok":true,"result":true,"description":"Webhook was set"}`.

### 4. Test the flow

1. Open your bot in Telegram (link from BotFather) and send any message.
2. Reply `1`–`9` for business type, then answer each question.
3. You receive a link like `https://your-app.vercel.app/preview/chemist?t=abc123…`
4. Open the link — the frontend loads config from `GET /api/v1/chat/preview/:token`.

Type **restart** anytime to begin a new session.

### Local development

Use [ngrok](https://ngrok.com/) to expose `http://localhost:8080`, then set the webhook URL to `https://<tunnel>/api/v1/telegram/webhook`. Without `TELEGRAM_WEBHOOK_SECRET`, signature checks are skipped outside production.

---

## WhatsApp chatbot (optional — Meta Cloud API)

Same conversation flow as Telegram. Useful if you later need WhatsApp, but Meta charges for production messaging and requires business verification.

<details>
<summary>WhatsApp setup steps</summary>

Preview links use `?t=` (same as Telegram). Legacy `?wa=` still works on the frontend.

### 1. Create a Meta app

1. Go to [developers.facebook.com](https://developers.facebook.com/) → **Create App** → type **Business**.
2. Add product **WhatsApp** → **API Setup**.
3. Note **Phone number ID** and generate a **temporary access token**.
4. Under **App settings → Basic**, copy **App secret**.

### 2. Add test recipients (free dev mode)

In WhatsApp → **API Setup** → **To**, add your phone number and complete verification.

### 3. Configure Render

| Variable | Example |
|----------|---------|
| `WHATSAPP_VERIFY_TOKEN` | Any random string |
| `WHATSAPP_ACCESS_TOKEN` | Token from Meta API Setup |
| `WHATSAPP_PHONE_NUMBER_ID` | Numeric ID from API Setup |
| `WHATSAPP_APP_SECRET` | App secret |

### 4. Register webhook on Meta

**Callback URL:** `https://localbiz-api-x7ti.onrender.com/api/v1/whatsapp/webhook`

</details>

## Manual QA checklist

- Preview works without login.
- Saving or publishing prompts login when logged out and resumes the selected action.
- Successful checkout creates paid order + entitlement.
- All three project types can be saved, reopened, and published without hidden-field errors.
- Uploaded logo, hero, gallery, and service images survive saving and reopening.
- Deleting or replacing images does not restore deleted items or scramble remaining uploads.
- Publishing succeeds with an active plan and produces a live URL and downloadable QR image.
- Expired entitlement blocks public access and shows a renewal path.

## Tests

Frontend includes regression coverage for validated form round trips, project-type
validation, image persistence and deletion, and draft/publish authentication flows.
`npm run validate-templates` checks all nested templates registered for preview.

Backend includes:
- unit: entitlement status/window
- unit: Razorpay signature verification
- integration: create-order + webhook + entitlement + expired public-access block
- routes: retired download endpoints return 404; publishing remains authenticated

