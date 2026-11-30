# Modyra

Modyra is a personal daily check-in web application designed to help users track their mood, energy, tiredness, habits and daily notes.

The goal of the project is to build a simple, mobile-friendly platform where a logged-in user can complete a daily personal check-in and later use that information to understand personal patterns and improve their routine.

## Project Goal

The initial version of Modyra focuses on the daily check-in flow.

A logged-in user should be able to access a main screen assigned to the current day and complete a checklist with personal wellbeing and habit-related items.

## Initial MVP Requirements

### Daily Check-in

A user can complete a daily check-in with the following items:

* Mood
* Energy
* Tiredness
* Completed habits
* Daily notes

Initially, completing the check-in means marking items with checkboxes.

## Main User Flow

1. The user logs into the platform.
2. The user accesses the main daily check-in screen.
3. The platform shows the check-in list for the current day.
4. The user marks the items completed for that day.
5. The platform stores the date and time when the check-in was submitted.
6. The user clicks a button labeled **Submit daily check-in**.
7. The daily check-in is saved.

## First Functional Screen

The first functional screen should include:

* Current day information
* Checklist of daily check-in items
* Submit button
* Basic confirmation after submitting

Example checklist:

* Mood
* Energy
* Tiredness
* Completed habits
* Daily notes

## Data to Store

For each daily check-in, the application should store:

* Check-in ID
* User ID
* Date of the check-in
* Submission time
* Checked items
* Optional notes
* Created at timestamp

## Initial Technical Stack

### Frontend

* React
* TypeScript
* Vite

### Backend

* Python
* FastAPI

### Future Database

* PostgreSQL

## API Endpoints

The daily check-in endpoints are implemented (see [backend/README.md](backend/README.md) for details):

```txt
GET /health
POST /daily-check-ins
GET /daily-check-ins/today
GET /daily-check-ins
GET /check-in-catalog
```

## Future Improvements

After the initial daily check-in flow is working, the project may include:

* User authentication
* Habit management
* Daily and monthly goals
* Dashboard with progress charts
* Weekly summaries
* AI-powered personal insights
* Mobile-first experience
* Reminder notifications

## Running Locally

### Prerequisites

* Node.js 20+ (developed with 24) and npm
* Python 3.11+

Run the backend and the frontend in two separate terminals. The commands below target Linux, macOS and WSL. See the per-package READMEs for more detail: [backend](backend/README.md) and [frontend](frontend/README.md).

### Backend (FastAPI)

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

* API: http://127.0.0.1:8000
* Health check: http://127.0.0.1:8000/health
* Interactive docs: http://127.0.0.1:8000/docs

### Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

* App: http://localhost:5173

> The frontend expects the backend at `http://127.0.0.1:8000`, so keep the backend on port 8000.

### Daily usage (already installed)

Once the dependencies are installed, start both servers in two terminals from the project root:

```bash
# Terminal 1: backend
cd backend && source .venv/bin/activate && uvicorn app.main:app --reload --port 8000

# Terminal 2: frontend
cd frontend && npm run dev
```

### Verify it works

```bash
curl http://127.0.0.1:8000/health   # {"status":"ok"}
```

Then open http://localhost:5173. The backend status badge should show the backend as available.

### Notes for Windows and WSL

* On native Windows (PowerShell), activate the virtual environment with `.\.venv\Scripts\Activate.ps1`.
* Do not share `.venv` or `node_modules` between Windows and WSL. They contain platform-specific binaries, so recreate them in each environment.
* On WSL, keep the project inside the Linux filesystem (for example `~/projects`) rather than `/mnt/c`. The app is reachable from the Windows browser at `localhost`.

## Project Status

This project is currently in early development.

Current focus:

* Define the initial product requirements
* Build the FastAPI backend base
* Build the React frontend base
* Connect frontend and backend
* Implement the first daily check-in flow
