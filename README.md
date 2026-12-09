# MS Tech Portfolio (Full-Stack)

Company portfolio for **MS Tech** with:

- `frontend/` — Next.js public site + admin dashboard
- `backend/` — Express + MongoDB API
- one root `package.json` to run everything

## Project Structure

- `frontend/app` - Next.js app router files
- `frontend/src/features/portfolio` - public portfolio UI
- `frontend/src/features/admin` - admin CMS UI
- `backend/src` - API server, routes, DB config

## Install

```bash
npm install
```

## Run

- Run both frontend + backend together:

```bash
npm run dev
```

- Run only frontend:

```bash
npm run dev:frontend
```

- Run only backend:

```bash
npm run dev:backend
```

## Build Frontend

```bash
npm run build
```

## Admin Dashboard

- URL: `http://localhost:3002/admin`
- Seeded login when `RUN_SEED_ON_BOOT=true`:
  - Email: `admin@mstech.com`
  - Password: `ChangeMe123!`

## Backend Environment

Copy `backend/.env.example` to `backend/.env` and fill in MongoDB, JWT, SMTP, and AWS values.

## Vercel (Two-Project Setup)

Use two separate Vercel projects:

- Frontend project root: `frontend/`
- Backend project root: `backend/`

Required environment variables:

- Frontend (`frontend` project):
  - `NEXT_PUBLIC_BACKEND_URL=https://<your-backend-domain>/api`
- Backend (`backend` project):
  - `MONGODB_URI=...`
  - `JWT_SECRET=...`
  - `FRONTEND_URL=https://<your-frontend-domain>`
  - `ADMIN_ALERT_EMAIL=...`
  - `EMAIL_FROM=...`
  - `SMTP_HOST=...`
  - `SMTP_PORT=587`
  - `SMTP_SECURE=false`
  - `SMTP_USER=...`
  - `SMTP_PASS=...`
