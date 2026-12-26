# RAH | راه

RAH is a web application for parcel creation and tracking, communication between senders and recipients, and coordination with approved drivers.

## Core capabilities

- Create, view, track, and cancel eligible parcel requests.
- Browse parcel opportunities available to approved drivers.
- Submit driver applications for administrator review.
- Direct and parcel-related messaging, including read status.
- User profiles, profile image uploads, and user blocking.
- Administrative workflows for users, roles, and driver applications.
- Real-time presence and application updates with Socket.IO.
- Password recovery and email verification.

## Technology

| Area | Stack |
| --- | --- |
| Frontend | React 19, JavaScript, Vite 8, Tailwind CSS 4 |
| Routing and state | React Router 7, Zustand 5 |
| Forms and validation | React Hook Form, Zod |
| Animation and 3D | GSAP, Three.js |
| Backend | Node.js, Express 5, Socket.IO |
| Database | PostgreSQL, `pg` |
| Authentication | bcrypt, JWT, HttpOnly cookies |
| Web security middleware | Helmet, CORS, rate limiting, request validation |

## Repository layout

- `FrontEnd/` - React client.
- `BackEnd/` - Express API and real-time server.
- `DataBase/` - database assets.
- `docs/` - project documentation.

## Local development

Install the root dependencies:

```bash
npm install
```

Install frontend and backend dependencies if they are maintained as separate packages:

```bash
npm install --prefix FrontEnd
npm install --prefix BackEnd
```

Configure the backend environment using the supplied example:

```bash
cp .env.example BackEnd/.env
```

Review the environment variable names and database settings before starting the services:

```bash
npm run dev
```

## Checks

Backend tests:

```bash
cd BackEnd && npm test
```

Frontend lint and production build:

```bash
cd FrontEnd && npm run lint && npm run build
```

## Security notes

- Keep real credentials and production secrets out of Git.
- Use a unique, strong JWT secret in every deployed environment.
- Restrict CORS to the actual frontend origin.
- Review upload validation, authorization checks, and rate limits before production deployment.

> This README describes the repository's documented stack and workflows. Run the checks above in the target environment before treating a deployment as production-ready.
