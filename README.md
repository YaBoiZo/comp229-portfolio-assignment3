# Full-Stack Portfolio Platform

[![Live](https://img.shields.io/badge/live-Render-46E3B7)](https://zohaib-syed-comp229-lab3.onrender.com/) ![Next.js](https://img.shields.io/badge/Next.js-black?logo=next.js) ![Express](https://img.shields.io/badge/Express-grey?logo=express) ![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white) ![Cypress](https://img.shields.io/badge/tested%20with-Cypress-17202C?logo=cypress)

**Live:** https://zohaib-syed-comp229-lab3.onrender.com/

A full-stack Next.js portfolio with public project, education, services, and contact pages. React forms use Material UI. Express APIs and MongoDB store projects, qualifications, contacts, and accounts.

## Highlights

- JWT auth with HTTP-only cookies, token revocation on signout and role-based access (admin vs user) enforced server-side.
- REST API on Express + MongoDB with integration tests, plus Cypress end-to-end tests against a disposable database.
- CI on GitHub Actions (lint, type checks, tests, build) that deploys to Render on green main builds. Dockerfile included.

Built for COMP229 (Web Application Development) at Centennial College.

## Run locally

Requires Node 22.13+ and MongoDB running locally (or an Atlas connection).

```sh
npm ci
npm --prefix client ci
cp .env.example .env
# Edit .env: configure JWT_SECRET, MongoDB, and admin credentials.
npm run seed
npm run dev
```

Open http://localhost:3001. Express runs on http://localhost:5002. The separate `PortfolioLab3` database preserves earlier assignment data. The seed command creates an admin directly in MongoDB and inserts the original portfolio content only when each content collection is empty. It preserves existing records and never resets an existing admin's password. Completion dates can be edited in the administrator dashboard.

Configure your own database connection and admin credentials in `.env` before seeding a new installation. The hosted application uses Atlas. Regular users register through `/signup`.

## Features and roles

- Signup, JWT signin, cookie-based session restoration, and signout with token invalidation.
- New accounts always have the `user` role. Public API calls cannot assign roles.
- Public project and education pages load current records from MongoDB.
- Admin dashboard: create, read, update, and delete projects, qualifications, and contacts.
- Regular-user dashboard: view-only portfolio links. The backend independently enforces admin permissions.
- Public contact form saves first/last name, email, optional phone, and message. Contact records and user records are private to admins.
- Controlled forms, required fields, email/password checks, loading/error/success states, and delete confirmation dialogs.

## Verification

```sh
npm --prefix client run test:unit
npm run verify
```

The unit tests render the shared PageIntro component and check its heading, copy, and escaping. The verify command runs the Express/MongoDB integration tests, frontend lint, TypeScript checks, and the production build. GitHub Actions runs these checks on pull requests and pushes to main. A successful main-branch run triggers Render using the repository's encrypted `RENDER_DEPLOY_HOOK` secret.

### Cypress browser tests

After the production build, start a local test site in one terminal. It seeds a disposable MongoDB instance and listens on port 4174.

```sh
npm run test:site
```

In another terminal, run Cypress with Chrome installed.

```sh
npm run test:e2e -- --expose localWrites=true,demo=true
```

Cypress checks that the project and education pages render records returned by the real API. With localWrites enabled, it also verifies required-field handling and saves a contact to the isolated database. Screenshots and the test video are saved under the Cypress directory. To check the deployed site without writing records, omit localWrites and pass its URL through the Cypress baseUrl configuration.

### Homepage performance

The global layout keeps the lightweight account provider. Material UI's theme and streaming style cache load through the interactive route layout, so the home, about, and services pages skip these libraries.

## API

All routes are under `/api` (or `/backend-api` through the frontend).

| Resource | Public | Admin |
| --- | --- | --- |
| Projects, qualifications | GET collection / GET by ID | POST, PUT by ID, DELETE by ID, DELETE collection |
| Contacts | POST | GET collection / GET by ID, PUT, DELETE |
| Users | POST (signup, user role only) | GET, PUT, DELETE |
| Auth | POST `/auth/signin` | — |

Any signed-in user may GET `/auth/profile` and POST `/auth/signout`; the assignment's GET `/auth/signout` alias is also supported. Authentication accepts the HTTP-only cookie or a bearer token. Cross-origin mutations are rejected. Signing out revokes all currently issued tokens for that account.

## Production hosting

The frontend and API can run together as one Node service, keeping cookies and requests on the same origin:

```sh
npm --prefix client run build
npm run start:production
```

Set `NODE_ENV=production`, `PORT`, an Atlas `MONGODB_URI`, `MONGODB_DB=PortfolioLab3`, a random `JWT_SECRET`, and `CLIENT_ORIGIN` equal to the exact HTTPS site origin. The Atlas database is already seeded. Admin credentials are only needed when running the seed script; they are not required as runtime environment variables. On Render, the service origin defaults to its provided `RENDER_EXTERNAL_URL`.

A Dockerfile and Render blueprint (`render.yaml`) are included. The live full-stack application uses Render and MongoDB Atlas.

- [Live portfolio](https://zohaib-syed-comp229-lab3.onrender.com/)
- [Source repository](https://github.com/YaBoiZo/comp229-portfolio-assignment3)
