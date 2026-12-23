# Full-Stack To-Do App (CSE 230)
React frontend, Express backend, MongoDB and JWT login.

## Requirements
Node.js, npm and MongoDB

## Database
1. Start MongoDB: `sudo systemctl start mongod`
2. The `taskdb` database is created automatically when the first record is saved.

## Environment variables
Create `backend/.env`:

    PORT=5000
    MONGO_URI=mongodb://localhost:27017/taskdb
    JWT_SECRET=your_long_random_secret
    UI_URI=http://localhost:5173

Create `frontend/.env`:

    VITE_API_URL=http://localhost:5000

## Run
Backend: `cd backend && npm install && npm run dev`

Frontend (second terminal): `cd frontend && npm install && npm run dev`

A successful start shows `MongoDB Connected: localhost`.

## API
| Method | Path | Purpose |
|---|---|---|
| POST | /auth/register | Sign up |
| POST | /auth/login | Log in and get a token |
| GET, POST | /tasks | View or add tasks |
| GET, PUT, DELETE | /tasks/:id | View, update or delete one task |

All /tasks routes need `Authorization: Bearer <token>`.