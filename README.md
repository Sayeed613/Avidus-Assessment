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

## Deployment (Render)

This project includes a `render.yaml` for deploying on Render.

### Deploy Backend First

1. Go to [dashboard.render.com](https://dashboard.render.com) and click **New +** → **Blueprint**
2. Connect your GitHub repo (`Sayeed613/Avidus-Assessment`)
3. Select the `feature/role-based-access` branch
4. Render will read `render.yaml` and create both services
5. **Before deploying**, set the env vars with `sync: false`:
   - Backend: `MONGODB_URI` (your Atlas connection string), `JWT_SECRET` (a secure random string)
   - Frontend: `VITE_API_URL` (the backend's Render URL, e.g. `https://task-manager-backend.onrender.com/api`)
6. Deploy

### Deploy Manually (Alternative)

#### Backend Web Service
1. Click **New +** → **Web Service**
2. Connect repo → branch `feature/role-based-access` → root dir `backend`
3. Build: `npm install` | Start: `node server.js`
4. Add env vars: `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRY`

#### Frontend Static Site
1. Click **New +** → **Static Site**
2. Connect repo → branch `feature/role-based-access` → root dir `frontend`
3. Build: `npm install && npm run build` | Publish: `dist`
4. Add env var: `VITE_API_URL` (your backend's Render URL + `/api`)
5. SPA routing is handled by `public/_redirects`
