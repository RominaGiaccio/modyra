# Modyra Frontend

React + TypeScript + Vite frontend for Modyra, styled with Tailwind CSS.

## Setup

```bash
npm install
```

## Scripts

| Command           | Description                         |
| ----------------- | ----------------------------------- |
| `npm run dev`     | Start the dev server (port 5173)    |
| `npm run build`   | Type-check and build for production |
| `npm run lint`    | Run ESLint                          |
| `npm run preview` | Preview the production build        |

## Backend

The app calls the API at `http://127.0.0.1:8000` by default. To use another URL, copy `.env.example` to `.env` and set `VITE_API_URL` (see `src/api.ts`). Start the [backend](../backend/README.md) on port 8000 first. On load, the page asks the API for today's check-in: if one exists it shows the confirmation, otherwise the form.

Do not reuse `node_modules` between Windows and WSL. Delete it and run `npm install` again when switching environments.
