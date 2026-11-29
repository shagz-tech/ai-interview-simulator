# AI Interview Simulator

An AI-powered mock interview platform where students choose a role, answer interview questions (typed or spoken) and get a score with feedback.

> **Status: work in progress.**

## Tech Stack

- **Frontend:** React (Vite), React Router
- **Backend:** Python, FastAPI, SQLAlchemy
- **Database:** PostgreSQL
- **Auth:** JWT, bcrypt
- **AI:** Google Gemini API (planned)

## Progress

- [x] Database schema (users, interviews, messages, evaluations)
- [x] Frontend pages: Home, Login, Sign Up, Dashboard, Interview, Report, Profile
- [x] Backend: register, login, dashboard and interview endpoints
- [ ] Connect Interview and Report pages to the backend
- [ ] AI-based questions and answer evaluation
- [ ] Interview history and testing

## Project Structure

```
ai-interview-simulator/
├── frontend/     React app
├── backend/      FastAPI app
├── database/     schema.sql
├── docs/         Project documents
└── README.md
```

## Run Locally

**Database**

```
psql -U postgres -c "CREATE DATABASE interview_db;"
psql -U postgres -d interview_db -f database/schema.sql
```

**Environment:** create a `.env` file in the project root:

```
DATABASE_URL=postgresql+psycopg2://postgres:YOUR_PASSWORD@localhost:5432/interview_db
SECRET_KEY=a_long_random_secret_text
```

**Backend**

```
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

API docs: `http://localhost:8000/docs`

**Frontend**

```
cd frontend
npm install
npm run dev
```

App: `http://localhost:5173`
