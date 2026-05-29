# TaskManagerWeb

A full-stack task manager web app with user authentication, task creation, editing, completion tracking, filtering, and search.

## Project Structure

```text
TaskManagerWeb/
  task-manager-api/   Express + MySQL backend
  task-manager-ui/    React frontend
```

## Tech Stack

- Frontend: React, React Router
- Backend: Node.js, Express
- Database: MySQL
- Auth: bcrypt password hashing and JWT authentication

## Prerequisites

- Node.js 20 or newer
- npm
- MySQL

## Backend Setup

Go to the API folder:

```bash
cd task-manager-api
```

Install dependencies:

```bash
npm install
```

Create a `.env` file using `.env.example` as a guide:

```env
JWT_SECRET=replace_with_a_long_random_secret
PORT=5000
CORS_ORIGIN=http://localhost:3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=replace_with_database_password
DB_NAME=task_db
DB_CONNECTION_LIMIT=10
DB_SSL=false
```

Start the API:

```bash
npm start
```

The API runs at:

```text
http://localhost:5000
```

## Frontend Setup

Go to the UI folder:

```bash
cd task-manager-ui
```

Install dependencies:

```bash
npm install
```

Start the React app:

```bash
npm start
```

The UI runs at:

```text
http://localhost:3000
```

## API Routes

Auth routes:

```text
POST /auth/register
POST /auth/login
```

Task routes:

```text
GET    /tasks
POST   /tasks
PUT    /tasks/:id/completed
PUT    /tasks/:id/title
DELETE /tasks/:id
```

Task routes require a JWT bearer token.

## Deployment Notes

- Do not commit `.env` files.
- Use `.env.example` to document required environment variables.
- Use a hosted MySQL database for production.
- Set `CORS_ORIGIN` to the deployed frontend URL.
- Set frontend API URLs to the deployed backend URL before deploying the UI.

