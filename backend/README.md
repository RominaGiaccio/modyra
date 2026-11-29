# Modyra Backend

FastAPI backend for Modyra.

## Setup

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

On native Windows, activate with `.\.venv\Scripts\Activate.ps1`.

## Run

```bash
uvicorn app.main:app --reload --port 8000
```

## Endpoints

| Method | Path      | Description        |
| ------ | --------- | ------------------ |
| GET    | `/`       | Welcome message    |
| GET    | `/health` | Health check       |
| GET    | `/docs`   | Interactive docs   |

## Database

Check-ins are stored in a local SQLite file at `backend/modyra.db`. It is created automatically when the server starts and is ignored by git, so your data stays on your machine. Back it up by copying the file.

CORS allows the Vite dev server at `http://localhost:5173` and `http://127.0.0.1:5173`.
