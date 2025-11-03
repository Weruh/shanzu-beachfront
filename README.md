# Shanzu Beachfront Apartments • Node + React

Modernised full-stack platform for Shanzu Beachfront Apartments. The project now ships with an Express backend and a Vite-powered React front-end styled with bespoke CSS (no Tailwind). It covers booking capture, staff authentication, and curated apartment collections.

## Tech Stack
- **Backend:** Node.js 18+, Express, Helmet, CORS, cookie-based JWT sessions, JSON persistence
- **Frontend:** React 18, Vite, React Router, handcrafted CSS design system
- **Tooling:** Nodemon for backend dev, Vite dev server with proxy, UUID/Bcrypt/JWT utilities

## Project Structure
```
backend/
  package.json
  src/
    server.js            # Express bootstrap
    routes/              # REST API routes (apartments, auth, bookings)
    services/            # Business logic and data helpers
    utils/               # JSON storage utilities
    data/                # apartments.json + runtime JSON stores
frontend/
  package.json
  vite.config.js
  index.html
  src/
    App.jsx              # Router + layout
    components/          # Layout, booking form, cards, etc.
    context/             # Auth provider using JWT cookies
    hooks/               # useAsync helper
    lib/                 # API client wrapper
    pages/               # Home, Apartments, Booking, Admin dashboard, etc.
  public/
    imgs/                # Shared imagery copied from legacy site
```

## Backend API Overview
| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/status` | Health probe |
| GET | `/api/apartments` | Flat list of processed apartments |
| GET | `/api/apartments/grouped` | Apartments grouped by tier |
| GET | `/api/apartments/:id` | Single apartment detail |
| POST | `/api/bookings` | Create booking request (public) |
| GET | `/api/bookings` | List bookings (auth required) |
| PATCH | `/api/bookings/:id` | Update booking + payment status (auth required) |
| POST | `/api/auth/login` | Staff login, sets httpOnly JWT cookie |
| POST | `/api/auth/logout` | Clear session cookie |
| POST | `/api/auth/register` | Create staff account (admin only) |

Data is persisted in JSON files inside `backend/src/data`. A default admin account is seeded on launch:
- **Email:** `admin@shanzubeachfront.com`
- **Password:** `Admin@123`
Override via `ADMIN_EMAIL` / `ADMIN_PASSWORD` env vars before first boot to avoid auto-seeding defaults.

## Getting Started
1. **Install dependencies**
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```
2. **Run the backend (port 3000 by default)**
   ```bash
   cd backend
   npm run dev
   ```
3. **Run the frontend (Vite server, port 5173) with proxy to `/api`**
   ```bash
   cd ../frontend
   npm run dev
   ```
4. Open `http://localhost:5173` for the marketing experience. The admin portal lives at `/admin/login`.

### Environment Variables
Backend accepts the following (optional):
- `PORT` – API port (default `3000`)
- `CLIENT_ORIGIN` – comma-separated list of allowed origins for CORS (default `http://localhost:5173`)
- `JWT_SECRET` – secret used to sign JWT cookies *(set this in production!)*
- `ADMIN_EMAIL`, `ADMIN_PASSWORD` – override seeded admin credentials

Create a `.env` inside `backend/` or export variables before running `npm run dev`.

## Front-End Notes
- Fully componentised React pages (home, apartments, gallery, booking, contact, admin dashboard)
- Plain CSS design system with semantic classes (`hero`, `section__inner`, `button`, etc.) replaces the previous Tailwind utilities
- Booking form posts directly to `/api/bookings` and displays concierge messaging on success
- Admin dashboard surfaces bookings with quick status/payment updates and sign-out support

## Migration Notes
- Legacy Flask templates, static assets, and SQLAlchemy models were removed. `database.db` is no longer used; JSON stores under `backend/src/data` hold runtime data.
- Existing Tailwind-facing class names were replaced by explicit CSS modules; styling is now managed entirely via `frontend/src/styles`.
- Paystack integration is not wired yet. Hook the existing Node services into Paystack when ready (see legacy Python implementation for reference).

## Next Steps
1. Replace JSON persistence with a production database (PostgreSQL, MySQL, etc.)
2. Implement real payment verification (e.g., Paystack API) inside `bookingService`
3. Harden auth (role management, password reset flows, rate limiting)
4. Add automated tests for APIs and React components (Jest + React Testing Library recommended)

---
Crafted for Shanzu Beachfront Apartments. Update the licensing section if distributing externally.
