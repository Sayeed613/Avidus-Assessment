# Task Manager

A full-stack task management application with role-based access control built with the MERN stack.

## Tech Stack

- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT
- **Frontend:** React (Vite), React Router v6, Axios
- **Styling:** Plain CSS (responsive, no libraries)

## Features

- JWT authentication (register / login)
- Role-based access (user / admin)
- Full task CRUD with ownership enforcement
- Admin dashboard with user, task, and log management
- Activity logging for all key actions
- Inline task creation and editing with modal forms
- Status and priority filtering
- Clean, responsive design

## Project Structure

```
backend/
  src/
    config/         db.js
    controllers/    auth.js, user.js, task.js, admin.js, activityLog.js
    middleware/     auth.js, role.js, errorHandler.js
    models/         User.js, Task.js, ActivityLog.js
    routes/         auth.js, user.js, task.js, admin.js
    utils/          logger.js
  server.js
  .env
  .env.example

frontend/
  src/
    api/            axios.js
    components/     Navbar.jsx, PrivateRoute.jsx, AdminRoute.jsx, Spinner.jsx, TaskCard.jsx, UserRow.jsx, LogRow.jsx
    context/        AuthContext.jsx
    pages/          Login.jsx, Register.jsx, Dashboard.jsx, Tasks.jsx
    pages/admin/    AdminDashboard.jsx, UserManagement.jsx, TaskMonitoring.jsx, ActivityLogs.jsx
    styles/         global.css, dashboard.css, admin.css, auth.css
  App.jsx
  main.jsx
```

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)

### Backend Setup

```bash
cd backend
cp .env.example .env
# Edit .env with your MongoDB URI and a secure JWT secret
npm install
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend dev server runs on port 3000 and proxies `/api` requests to `localhost:5000`.

## API Routes

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and receive JWT |

### Tasks (authenticated)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get user's tasks (supports `?status=&priority=` filters) |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update own task |
| DELETE | `/api/tasks/:id` | Delete own task |

### Admin (admin only)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/users` | All users with task counts |
| PUT | `/api/admin/users/:id/status` | Toggle user active/inactive |
| DELETE | `/api/admin/users/:id` | Delete user and their data |
| GET | `/api/admin/tasks` | All tasks with creator info |
| DELETE | `/api/admin/tasks/:id` | Delete any task |
| GET | `/api/admin/logs` | All activity logs |
| GET | `/api/admin/stats` | Aggregate stats (users, tasks) |

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/task-manager
JWT_SECRET=your-secret-key
JWT_EXPIRY=7d
```

### Frontend
Create `.env` in the `frontend/` directory:
```
VITE_API_URL=http://localhost:5000/api
```
If omitted, the proxy configured in `vite.config.js` handles API requests in development.
