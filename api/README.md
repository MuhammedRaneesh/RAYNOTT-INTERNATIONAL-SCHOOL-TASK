# Raynott International School API

Modular Express 5 + TypeScript + Mongoose backend serving admissions, enquiries, campus visits, appointments, and Better Auth.

## Running Locally

```powershell
cd api
npm install
copy .env.example .env
npm run dev
```

Other scripts:

- `npm run typecheck` — run `tsc --noEmit`
- `npm run build` — compile `src/` → `dist/`
- `npm start` — run compiled `dist/server.js`
- `npm test` — run Vitest unit, integration, and middleware tests
- `npm run seed` — seed Better Auth test accounts

## Environment Variables

| Variable | Purpose | Default |
| --- | --- | --- |
| `PORT` | HTTP port | `5000` |
| `NODE_ENV` | `development` / `production` / `test` | `development` |
| `MONGO_URL` | MongoDB connection string | required |
| `MONGODB_URI_TEST` | Optional external DB for tests (otherwise `mongodb-memory-server` is used) | — |
| `MONGO_TRANSACTIONS` | Enable Better Auth MongoDB transactions | `false` |
| `CLIENT_URL` | Allowed CORS origin | `http://localhost:3000` |
| `TRUST_PROXY` | Express `trust proxy` setting | `false` |
| `UPLOAD_DIR` | Disk storage root for admission documents (never served statically) | `./uploads` |
| `BETTER_AUTH_SECRET` | Secret for Better Auth sessions | required |
| `BETTER_AUTH_URL` | Public URL of the API server | `http://localhost:5000` |
| `RATE_LIMIT_*_WINDOW_MS` / `RATE_LIMIT_*_MAX` | Overrides for `APPLY`, `ENQUIRY`, `VISIT`, `APPOINTMENT`, `STATUS` | 5/hr, 20/hr, 20/hr, 20/hr, 10/15m |

## Public Endpoints

| Method | Path | Body |
| --- | --- | --- |
| `GET` | `/api/health` | — |
| `POST` | `/api/admissions/apply` | `multipart/form-data` (`data` JSON string + document files) |
| `POST` | `/api/admissions/status` | JSON `{ referenceNumber, contact }` |
| `POST` | `/api/enquiries` | JSON |
| `POST` | `/api/campus-visits` | JSON |
| `POST` | `/api/appointments` | JSON |

Example smoke test script:

```bash
API_BASE_URL=http://127.0.0.1:5000 bash scripts/smoke-admissions.sh
```

## Upload Rules & Storage

- Allowed types: `image/jpeg`, `image/png`, `application/pdf` (verified by magic bytes, not just MIME header).
- Max size: `5 MB` per file, max `6` files.
- Required fields: `studentPhoto`, `birthCertificate`, `parentIdProof`, `addressProof`.
- Optional fields: `transferCertificate`, `academicRecords`.
- Temporary uploads go to `${UPLOAD_DIR}/tmp/` with UUID names and are cleaned on any error or startup (>1 hour old).
- Verified uploads move to `${UPLOAD_DIR}/admissions/<referenceNumber>/<field>-<uuid>.<ext>` and are **never** served statically.

## How Validation Works

Each feature module keeps all of its Zod schemas in `<module>.validation.ts`. Routes run the shared `validate({ body, params, query })` middleware, which parses and sanitizes input once and stores it on `req.validated` (avoiding mutation of read-only `req.query` in Express 5). Invalid requests forward a single `AppError` (400 with field-level `errors`) to the centralized `errorHandler`. Controllers never import Zod and only read `req.validated.*`, passing typed data to the module's service.

## Running Tests

```powershell
npm test
```

Tests run against `mongodb-memory-server` (or `MONGODB_URI_TEST` if set) and an isolated temp `UPLOAD_DIR` created and removed per suite.
