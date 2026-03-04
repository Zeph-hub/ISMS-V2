# School Management System

This repository contains a **FastAPI backend** and a **React frontend** for a school management system.

## Backend

The backend services are provided by the existing [ISM GitHub repository](https://github.com/Zeph-hub/ISM) which should be cloned alongside this frontend.
The code lives under `backend-repo/` in this workspace and contains multiple microservices (auth, student, staff, etc.).

### Running backend services locally

Each service has its own `main.py` and listens on a distinct port. The two you will most likely need for the frontend are:

- **Auth service** (port 8001) – handles login/verify
- **Student service** (port 8005) – exposes `/api/students` endpoints

Start them in separate shells:

```bash
# from workspace root
cd backend-repo/auth_service
python -m venv venv            # if not already created
venv\Scripts\Activate.ps1
pip install -r ../requirements.txt   # install shared dependencies
uvicorn main:app --reload --port 8001
```

```bash
cd backend-repo/student_service
venv\Scripts\Activate.ps1        # reuse or create another environment
pip install -r ../requirements.txt
uvicorn main:app --reload --port 8005
```

> The services are configured with `CORSMiddleware` allowing the frontend to call them from `http://localhost:3000`.

For convenience you can also run the entire microservice suite or the API gateway as described in the ISM repository's own documentation.

> **Tip:** the auth service uses a SQLite database. Run `python seed_db.py` in the root of `backend-repo` to create default users and data if you need test accounts (see the ISM repo docs).

### Frontend configuration

The React app reads two Vite environment variables from `frontend/.env`:

- `VITE_API_BASE` – base URL for service endpoints (default `http://localhost:8005/api`).
- `VITE_AUTH_BASE` – base URL for authentication (default `http://localhost:8001/api`).

These are used by `src/api.js` and `src/Login.jsx`. You may override them if you run services on different ports.

The login form posts to the auth service; after a successful login the access token is stored in `localStorage` and attached to subsequent API requests. The app then fetches your user profile and permissions from the auth service and uses them to control access to pages.

Once logged in you can navigate using the top bar. The available sections are:

- **Dashboard** – summary stats for students and staff
- **Students** – list and create students
- **Staff** – list and create staff
- **Courses** – placeholder for course catalog or management (requires the curriculum service running on port 8002)
- **Grades** – placeholder for grade entry/reporting
- **Profile** – view your own user information

Navigation items are protected by permissions returned by the auth service (see `AuthContext` and `ProtectedRoute`). Unauthorized access redirects to the dashboard.

The student and staff pages call their respective microservices directly using `STUDENT_BASE` and `STAFF_BASE` environment variables. New student/staff creations POST to those services.


### Database

The repository uses a simple SQLite DB via SQLAlchemy; review `db/` if you need to seed users or data (see `seed_db.py`).


## Frontend

- Located in `frontend/`
- Built with **React** and **Vite**
- Axios used for HTTP requests to backend

### Setup

```bash
cd frontend
npm install             # installs react, axios, react-router-dom, etc.
npm run dev
```

> Note: Node.js and npm must be installed.

## Notes

- CORS may be needed; add `fastapi.middleware.cors.CORSMiddleware` in backend if required.
- The frontend expects the backend to run on `http://localhost:8000`.

Feel free to extend the data models and add features such as authentication, teacher management, etc.
