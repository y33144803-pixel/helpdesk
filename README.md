# Helpdesk Client

A role-based helpdesk / support-ticket web app built with React, TypeScript and Vite. Customers open support tickets, agents handle them, and admins manage users and oversee the whole system.

## Features

- **Authentication** – register, log in and persistent sessions via JWT (`/auth/me` restores the session on reload).
- **Role-based access** – separate dashboards and protected routes for `customer`, `agent` and `admin`.
- **Tickets** – create tickets (customers), browse the ticket list, view ticket details, and update status, priority and assignee (agents/admins).
- **Comments** – threaded discussion on each ticket.
- **User management** – admins can view and create users.
- **Forms & validation** – React Hook Form with Zod schemas.
- **UI** – Material UI components, responsive layout, SweetAlert2 notifications, loading and error states.

## Tech Stack

React 19 · TypeScript · Vite · React Router · Material UI · React Hook Form · Zod · Axios · SweetAlert2

State is managed with React Context + `useReducer` (user, tickets, comments).

## Getting Started

Prerequisites: Node.js 18+ and the Helpdesk API (`helpdesk-api`) running on `http://localhost:4000`.

```bash
npm install
npm run dev       # start the dev server
npm run build     # type-check and build for production
npm run preview   # preview the production build
npm run lint      # run ESLint
```

## Demo Users

The backend seeds these accounts when the database is empty:

| Role     | Email                  | Password   |
| -------- | ---------------------- | ---------- |
| Admin    | `admin@example.com`     | `password` |
| Agent    | `agent@example.com`     | `password` |
| Customer | `customer1@example.com` | `password` |

## Project Structure

```
src/
├── components/   # Navbar, ProtectedRoute, ticket update form, comments
├── context/      # Context providers and reducers (user, tickets, comments)
├── pages/        # Login, register, dashboards, tickets, admin pages
├── server/       # Axios API wrappers
└── types/        # Shared TypeScript types
```

## Notes

- The API base URL (`http://localhost:4000`) is currently hard-coded in `src/server/*`; moving it to a Vite env variable is a planned improvement.
- Role checks in the client are for UX only – authorization must be enforced by the backend.
