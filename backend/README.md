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
| GET    | `/check-in-catalog`       | Categories and items of the checklist                    |
| GET    | `/docs`                   | Interactive docs                                         |

Example request:

```bash
curl -X POST http://127.0.0.1:8000/daily-check-ins \
  -H 'Content-Type: application/json' \
  -d '{"mood":4,"scales":{"energy":3,"sleep":2,"water":5,"food":4},"items":{"gym":true,"creatine":true},"good_things":"Went to the gym","improvements":"Sleep earlier"}'
```

Fields:

* `mood`: required, an integer from 1 to 5.
* `scales`: optional extra 1-5 scales keyed by name (`energy`, `sleep`, `food`, `water`). Valid keys and their labels come from `GET /check-in-catalog`; unknown keys or values outside 1-5 return `422`.
* `items`: checklist answers keyed by item. Valid keys are listed by `GET /check-in-catalog` and defined in `app/catalog.py`, which is the single source of truth for the frontend and the backend. Unknown keys return `422`.
* `good_things`, `bad_things`, `improvements`, `gratitude`, `notes`: optional texts (up to 2000 characters).

Until authentication is added, every check-in belongs to a fixed user (`user_id = 1`).

## Database

Check-ins are stored in a local SQLite file at `backend/modyra.db`. It is created automatically when the server starts and is ignored by git, so your data stays on your machine. Back it up by copying the file.

Tables are created automatically but never altered. If you change the model, either add the column by hand (for example `ALTER TABLE daily_check_ins ADD COLUMN ...`) or move `modyra.db` aside so it is recreated with the new schema. Migrations (Alembic) are not set up yet.

CORS allows the Vite dev server at `http://localhost:5173` and `http://127.0.0.1:5173`.
