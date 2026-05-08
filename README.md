## TaskFlow – Full‑Stack Todo App

TaskFlow is a **basic full‑stack project** built with:

- **Frontend**: React 19, Vite, React Router, Tailwind CSS (dark UI)
- **Backend**: Node.js, Express, JWT auth, `express-validator`
- **Database**: MongoDB via Mongoose
- **Infra**: Docker + `docker-compose` for local dev

### Project structure

- **`client/`** – React SPA (Vite + Tailwind)
- **`server/`** – Express API with MVC‑style controllers, routes, and Mongoose models
- **`docker-compose.yml`** – Runs MongoDB, backend, and frontend together

### Prerequisites

- Node.js 18+ (22 recommended)
- npm
- Docker & Docker Compose (optional, for containerized setup)
- A running MongoDB instance (if not using Docker)

### Setup environment files

From the project root:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

On Windows PowerShell:

```powershell
copy server\.env.example server\.env
copy client\.env.example client\.env
```

### 1. Run locally without Docker

#### Backend (server)

```bash
cd server
npm install

npm start
```

The API will run on `http://localhost:5000`.

#### Frontend (client)

In a separate terminal:

```bash
cd client
npm install

npm run dev
```

The app will be available on `http://localhost:5173`.

### 2. Run everything with Docker

From the project root:

```bash
docker compose up --build
```

`docker-compose.yml` reads backend secrets from `server/.env` via `env_file`, so keep `JWT_SECRET` there instead of hard-coding it in compose.

This will start:

- `database` – MongoDB on port `27017`
- `backend` – Express API on `http://localhost:5000`
- `frontend` – React app on `http://localhost:5173`

Stop the stack with:

```bash
docker compose down
```

### Environment variables

- **Backend (`server/.env`)**
  - `PORT` – API port (default `5000`)
  - `MONGO_URI` – MongoDB connection string
  - `JWT_SECRET` – secret key for signing JWT tokens
  - `NODE_ENV` – runtime mode (`development` / `production`)
- **Frontend (`client/.env`)**
  - `VITE_API_URL` – base URL of the backend API

Use `server/.env.example` and `client/.env.example` as templates.

### Scripts

- **Client**
  - `npm run dev` – start Vite dev server
  - `npm run build` – build production assets
  - `npm run preview` – preview built app
- **Server**
  - `npm start` – start API with `nodemon`

### Next steps / ideas

- Add basic API and UI tests
- Harden auth (refresh tokens, password reset flows)
- Add deployment instructions (Render, Railway, Fly.io, etc.)
- Document main routes and example requests in this README or an `api.md`

