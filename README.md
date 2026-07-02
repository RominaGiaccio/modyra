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

## Initial API Ideas

The first backend endpoints may include:

```txt
GET /health
POST /daily-check-ins
GET /daily-check-ins/today
GET /daily-check-ins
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

## Project Status

This project is currently in early development.

Current focus:

* Define the initial product requirements
* Build the FastAPI backend base
* Build the React frontend base
* Connect frontend and backend
* Implement the first daily check-in flow
