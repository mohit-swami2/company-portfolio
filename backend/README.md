# Backend (Express + MongoDB)

This folder contains the full admin + public API backend.

## Stack

- Node.js + Express
- MongoDB with Mongoose
- dotenv for environment variables
- JWT auth + bcrypt hashing
- Nodemailer template-based emails
- Joi input validation
- CORS enabled

## Structure

- `src/models`: MongoDB models
- `src/controllers`: route handlers
- `src/routes`: API routes
- `src/middleware`: auth, validation, upload
- `src/validators`: Joi schemas
- `src/seed`: default admin + email templates seeding

## Environment Variables

Copy `.env.example` to `.env` in `backend/`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mstech
JWT_SECRET=replace-with-strong-secret
FRONTEND_URL=http://localhost:3002
ADMIN_ALERT_EMAIL=admin@mstech.com
EMAIL_FROM=no-reply@mstech.com
SMTP_HOST=
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=
SMTP_PASS=
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_REGION=
AWS_BUCKET_NAME=
```

Default seeded admin (when `RUN_SEED_ON_BOOT=true`):
- Email: `admin@mstech.com`
- Password: `ChangeMe123!`

## Run

Use root commands only:

```bash
npm install
npm run dev:backend
```

## Main APIs

- Auth: `/api/auth/*`
- Projects CRUD: `/api/projects/*`
- About CRUD: `/api/about/*`
- Social Links CRUD: `/api/social-links/*`
- Queries: `/api/queries/*`
- Theme Settings: `/api/theme/*`
- Analytics: `/api/analytics/*`
- Uploads (S3): `/api/uploads/*`

Detailed S3 upload docs: `docs/s3-upload.md`

**PDF setup guides (reusable for other projects):**

- `docs/guides/S3-Bucket-Setup-Guide.pdf` — full AWS S3 + IAM configuration
- `docs/guides/Vercel-Backend-Deployment-Guide.pdf` — host Express backend on Vercel
