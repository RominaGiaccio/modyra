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

The app calls the API at `http://127.0.0.1:8000` (see `src/components/BackendStatusBadge.tsx`), so start the [backend](../backend/README.md) on port 8000.

Do not reuse `node_modules` between Windows and WSL. Delete it and run `npm install` again when switching environments.
