# Property Registration Backend

Modular Express/Mongoose REST API for the Somalia property registration, lost/stolen reporting, shop verification and police investigation workflows.

## Setup

1. Install Node.js 20+ and MongoDB.
2. Copy `.env.example` to `.env` and set strong JWT secrets.
3. Run `npm install`, then `npm run dev`.

The API is available at `http://localhost:5000/api/v1`; health is `/health` and development OpenAPI UI is `/api-docs`. The React app should use that base URL and is allowed by `FRONTEND_URL`.

Authentication uses short-lived JWT access tokens. Passwords use bcryptjs with cost 12; refresh tokens are stored only as hashes. Roles are USER, SHOPKEEPER and POLICE. Public registration can create USER or pending SHOPKEEPER accounts; police accounts are provisioned by a seed/protected process.

Collections cover users, properties, reports, transactions, device encounters, verification logs, notifications, audit logs, ownership histories, sessions and atomic counters. Property codes use counters, identifiers are normalized and checked for collisions, police reports are district-scoped while verification is national, and transfer/report state transitions are enforced server-side.

`npm run seed` creates a development police officer (`police@example.com` / `ChangeMe123!`) only if absent. Change it immediately outside development.
