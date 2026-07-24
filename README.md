# Website_Kogeros

Production-ready full-stack booking website starter for a seaside apartment rental business in Corfu, Greece.

## Project Description

Website_Kogeros is a professionally structured portfolio project that demonstrates how to organize and ship a full-stack booking platform. The repository includes a React frontend and a Node.js backend API with a clean folder layout for future expansion.

## Features

- Apartment listings API endpoint
- Booking quote endpoint (total cost based on nights and apartment rate)
- React landing page for the booking platform
- Monorepo workspace structure for frontend/backend separation
- Environment-based configuration with `.env.example`

## Tech Stack

- **Frontend:** React 19, Vite
- **Backend:** Node.js (native HTTP server)
- **Tooling:** npm workspaces, oxlint, Node test runner

## Project Structure

```text
.
├── apps
│   ├── backend
│   │   ├── src
│   │   │   ├── config
│   │   │   └── modules
│   │   └── tests
│   └── frontend
│       └── src
│           ├── components
│           └── pages
├── .env.example
├── .gitignore
└── README.md
```

## Installation Instructions

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy environment template:
   ```bash
   cp .env.example .env
   ```

## Environment Variables Setup

Use `.env.example` as a reference:

- `VITE_API_BASE_URL`: frontend API base URL
- `BACKEND_PORT`: backend server port
- `FRONTEND_ORIGIN`: allowed frontend origin for CORS

## Run Locally

Start backend:

```bash
npm run dev:backend
```

Start frontend:

```bash
npm run dev:frontend
```

## Testing

Run backend tests:

```bash
npm test
```

## Deployment Instructions

### Frontend (Vercel / Netlify)

- Build command: `npm run build`
- Output directory: `apps/frontend/dist`
- Set `VITE_API_BASE_URL` to your deployed backend URL

### Backend (Render / Railway / Fly.io)

- Start command: `npm --workspace @kogeros/backend run start`
- Set `BACKEND_PORT` and `FRONTEND_ORIGIN`
- Ensure CORS origin points to your deployed frontend domain

## Security Notes

- Never commit `.env` files or credentials
- Keep sensitive values in deployment platform secret managers
- `.gitignore` already excludes local env files and build artifacts
