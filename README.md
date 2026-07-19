# Evently — Event Management System

Evently is a full-stack event management product built with React, Express, and MongoDB. It provides secure accounts, event discovery, event hosting, registration management, and a personal dashboard.

## Run locally

1. Copy `server/.env.example` to `server/.env` and fill in your MongoDB connection string and JWT secret.
2. In `server`, run `npm install` then `npm run dev`.
3. In `client`, run `npm install` then `npm run dev`.
4. Visit `http://localhost:5173`.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `PORT` | API port (defaults to 5000) |
| `MONGODB_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Secret used to sign authentication tokens |
| `CLIENT_URL` | Allowed frontend origin for CORS |

## API

| Method | Route | Purpose |
| --- | --- | --- |
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Sign in |
| GET / PUT | `/api/auth/profile` | Read or edit profile |
| GET / POST | `/api/events` | Browse or host events |
| GET / PUT / DELETE | `/api/events/:id` | View, edit, or remove an event |
| POST | `/api/registrations` | Register for an event |
| GET | `/api/registrations/my` | Current user's registrations |
| DELETE | `/api/registrations/:id` | Cancel a registration |

## Deployment

Deploy `client` to Vercel with `VITE_API_URL` set to the hosted API URL plus `/api`. Deploy `server` to Render, set the environment variables above, and configure `CLIENT_URL` to the Vercel URL. MongoDB Atlas should allow connections from the Render service.
