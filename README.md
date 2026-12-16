# TM Kanoon — Trademark Registration & Protection (MERN Stack)

Full-stack **MERN** (MongoDB + Express + React + Node.js) web application built to match the **TM Kanoon** brand identity and 6-page layout.

## Tech Stack
- **MongoDB & Mongoose** (`server/models/`, `server/config/db.js`) — schemas for `Trademark`, `SearchLog`, `Inquiry`, `Service`, and `Plan` (with automatic schema-aligned persistent JSON fallback when a local `mongod` service isn't running).
- **Express.js & Node.js** (`server/index.js`, `server/routes/api.js`) — REST API for live trademark availability search, services catalog, pricing plans, stats, and consultation/contact inquiries.
- **React 19 + React Router + Vite** (`client/src/`) — responsive multi-page UI covering Home, Services, About Us, Process, Pricing, and Contact, plus interactive trademark search report, service details modal, and consultation/plan onboarding modal.

## Run Locally
1. Install all dependencies:
   ```bash
   npm run install:all
   ```
2. Configure `server/.env` (optional `MONGO_URI`, defaults to `mongodb://127.0.0.1:27017/tmkanoon`).
3. Start both Express API (`:5000`) and Vite React client (`:5173`):
   ```bash
   npm run dev
   ```

