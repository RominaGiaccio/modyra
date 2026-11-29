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

| Method | Path                      | Description                                              |
| ------ | ------------------------- | -------------------------------------------------------- |
| GET    | `/`                       | Welcome message                                          |
| GET    | `/health`                 | Health check                                             |
| POST   | `/daily-check-ins`        | Submit today's check-in (`409` if already submitted)     |
| GET    | `/daily-check-ins/today`  | Get today's check-in (`404` if none)                     |
| GET    | `/daily-check-ins`        | List check-ins, most recent first                        |
| GET    | `/docs`                   | Interactive docs                                         |

Example request:

```bash
curl -X POST http://127.0.0.1:8000/daily-check-ins \
  -H 'Content-Type: application/json' \
  -d '{"items":{"mood":true,"energy":false,"tiredness":false,"habits":true,"notes":true},"notes":"Good day"}'
```

`items` accepts only `mood`, `energy`, `tiredness`, `habits` and `notes`. Until authentication is added, every check-in belongs to a fixed user (`user_id = 1`).

## Database

Check-ins are stored in a local SQLite file at `backend/modyra.db`. It is created automatically when the server starts and is ignored by git, so your data stays on your machine. Back it up by copying the file.

CORS allows the Vite dev server at `http://localhost:5173` and `http://127.0.0.1:5173`.
