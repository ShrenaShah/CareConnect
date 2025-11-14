# CareConnect Frontend

This is the frontend for CareConnect built with Vite + React + TailwindCSS.

Quick start:

1. Install dependencies:

```powershell
npm install
```

2. Start dev server:

```powershell
npm run dev
```

3. Configure backend URL in `.env` (copy from `.env.example`):

```
VITE_API_URL=http://localhost:5000/api
```

Notes:
- The frontend expects the backend API endpoints under `/api` and JWT stored in `localStorage` as `token`.
- Authentication: `POST /api/auth/register` and `POST /api/auth/login`.
- Posts endpoints are under `/api/issues` in the current backend.
