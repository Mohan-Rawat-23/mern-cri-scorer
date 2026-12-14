# CricketScore

A MERN cricket scoring project. Work is being delivered in phases so the scoring rules, access control, and live match flow can be built on a clear foundation.

## Phase 1 status

- Set up separate `frontend/` and `backend/` applications with modular directories.
- Added a responsive CricketScore home page shell based on the supplied design reference. Its match information is illustrative and is not connected to an API yet.
- Kept the Express health endpoint and MongoDB connection as the backend starting point.
- Added environment examples and root scripts for running each application.

Authentication, role checks, cricket models, scoring, Socket.IO, and data-backed pages are later phases. The current home page is a visual scaffold, not a completed scoring system.

## Requirements

- Node.js 20 or later and npm
- MongoDB Community Server running locally, or a MongoDB connection string

## Setup on Ubuntu

From the repository root:

```bash
# Install backend and frontend dependencies
cd backend && npm install
cd ../frontend && npm install
cd ..

# Create local environment files
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Edit `backend/.env` if your MongoDB connection differs. Keep real secrets in `.env`; these files are ignored by Git. `JWT_SECRET` is a placeholder for the authentication phase and must be replaced with a long random value before JWT is enabled.

Start the backend and frontend in separate terminals, both from the repository root:

```bash
npm run dev:backend
```

```bash
npm run dev:frontend
```

The Vite app runs at `http://localhost:5173`; the API health endpoint is `http://localhost:5000/api/health`. The backend connects to MongoDB before it starts listening.

## Useful commands

```bash
npm run build  # production-build the frontend
npm run lint   # lint the frontend
```

## Project layout

```text
frontend/
  src/{components,context,hooks,layouts,pages,routes,services,utils}
backend/
  {config,controllers,middleware,models,routes,seed,services,socket,utils}
```

The root scripts delegate to each app. Install dependencies in `frontend/` and `backend/` separately.
