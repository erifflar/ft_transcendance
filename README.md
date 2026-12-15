*This project has been created as part of the 42 curriculum by jogamber, anacharp, erifflar, nisalmon.*

# 料理 — ft_transcendence

## Description

`ft_transcendence` is a full-stack web application built around a real-time 2-player
fighting game, inspired by *Footsies (Rollback Edition)*. Players face off in short,
spacing-focused matches (best of 3 rounds) with normals, special moves, and a guard-shield
system, either locally, against a CPU opponent, or online against a remote player.

Around the game, the app provides a full social layer: account creation and login (email/
password, 42 OAuth, optional), user profiles with avatars, a friends system, and
real-time chat — all served over HTTPS through a single nginx reverse proxy in front of a
Fastify/PostgreSQL backend and a Vue 3 SPA frontend.

**Key features**
- Real-time 1v1 fighting game (local, vs. CPU, and online via WebSocket)
- Account system: email/password signup & login, 42 OAuth, optional (TOTP)
- User profiles, avatar upload, friends list, online status
- Real-time private chat
- French/English interface
- Fully containerized (Docker Compose), HTTPS via nginx with a self-signed certificate

## Instructions

### Prerequisites

- [Docker](https://docs.docker.com/get-docker/) and Docker Compose
- A `.env` file at the repository root (see `env.example` for the full list of required
  variables: database credentials, `JWT_SECRET`, `VITE_API_URL`, and the `FORTYTWO_*` /
  `VITE_FORTYTWO_*` OAuth variables from a [42 API application](https://profile.intra.42.fr/oauth/applications))
- `SERVER_IP` in `.env` must match the machine's actual IP (used to generate the nginx TLS
  certificate and must also match the Redirect URI registered on the 42 API application)

### Running the project

```bash
cp env.example .env   # then fill in the values
docker compose up --build
```

The whole stack (PostgreSQL, backend, frontend, nginx) starts with this single command.
Once it's up, open `https://<SERVER_IP>/` in the browser — the self-signed certificate will
trigger a one-time browser warning, which is expected in a local/campus dev setup.

### Local (non-Docker) development

```bash
npm run dev   # runs backend (nodemon) and frontend (vite) concurrently, from repo root
```

## Resources

- [Fastify documentation](https://fastify.dev/docs/latest/)
- [Prisma documentation](https://www.prisma.io/docs)
- [Vue 3 documentation](https://vuejs.org/guide/introduction.html)
- [Pinia documentation](https://pinia.vuejs.org/)
- [42 API OAuth guide](https://api.intra.42.fr/apidoc/guides/getting_started)
- [nginx reverse proxy documentation](https://nginx.org/en/docs/)

**AI usage**: [Claude Code](https://claude.com/claude-code) was used during development to:
diagnose and fix a browser-specific OAuth redirect loop (Chrome's automatic HTTPS-upgrade
behavior conflicting with a plain-HTTP `redirect_uri`), design and implement the nginx
HTTPS reverse-proxy setup (Dockerfile, entrypoint self-signed cert generation, proxy config
for the frontend, REST API, and WebSocket routes), and locate stale hardcoded campus IPs in
the WebSocket connection code. All AI-assisted changes were reviewed and understood by the
team before being committed.

## Team Information

| Login | Role(s) | Responsibilities |
|---|---|---|
| `<Jogamber>` | Developer — Game | Fighting game engine: local/CPU mode, online mode, matchmaking/WebSocket protocol on the game side. |
| `<Nisalmon>` | Developer — Game | Fighting game engine (see above). |
| `<Erifflar>` | Tech Lead / Developer — Backend & Infra | Fastify backend, Prisma/PostgreSQL schema, authentication (password + 42 OAuth +), Docker/nginx deployment, HTTPS. |
| `<Anacharp>` | Developer — Frontend | Vue SPA hub: profile, friends, settings, chat, Privacy Policy/ToS pages, notifications/i18n. |

## Project Management

- **Task organization: We've split the project in 3 groups of workers. 2 for the game, 1 for the backend and 1 for the frontend** 
- **Communication channel: Discord**
- **Meeting cadence: We've met 5 days a week and worked together 5-6h per day**

## Technical Stack

| Layer | Technology | Why |
|---|---|---|
| Frontend | Vue 3 (Composition/Options API) + Pinia + Vite | Component-based SPA with reactive state management; view switching is done through a Pinia store rather than a router, since the app is menu-driven. |
| Backend | Fastify (Node.js, ESM) | Lightweight, schema-validated REST + native WebSocket support (`@fastify/websocket`) for the game and chat. |
| Database | PostgreSQL via Prisma ORM (`@prisma/adapter-pg`) | Relational data (users, friendships, messages, match history) with clear foreign-key relations; Prisma gives type-safe queries and migrations. |
| Auth | `@fastify/jwt` (access + refresh tokens), bcrypt, `otplib`/`qrcode` ), 42 OAuth | Stateless auth suited to a WebSocket-heavy app; and OAuth cover the optional auth modules. |
| Reverse proxy | nginx (self-signed TLS) | Single HTTPS entry point in front of the frontend dev server and backend, terminating TLS and proxying REST/WebSocket traffic — required since all connections to the backend must use HTTPS. |
| Game engine | Vanilla JS + Canvas | Standalone engine (`game/`), not a Vue component tree, imported directly by the frontend. |
| Deployment | Docker Compose | Single-command startup for the whole stack (`docker compose up --build`). |

## Database Schema

Managed by Prisma (`backend/app/prisma/schema.prisma`):

- **User** — `id`, `email` (unique), `username` (unique), `password` (bcrypt hash),
  `status` (online/offline), `avatarBase64`, `isTwoFactorEnabled`, `twoFactorSecret`,
  `role` (`ADMIN` / `USER` / `GUEST` / `MODERATOR`), `createdAt`.
- **Friendship** — `id`, `senderId` → User, `receiverId` → User, `status`
  (`PENDING` / `ACCEPTED` / `DECLINED` / `BLOCKED`), `createdAt`.
- **Message** — `id`, `senderId` → User, `receiverId` → User, `content`, `createdAt`.
- **Game** — `id`, `player1Id` → User, `player2Id` → User, `winnerId` → User (nullable),
  `p1RoundsWon`, `p2RoundsWon`, `status` (`INPROGRESS` / `FINISHED` / `CANCELLED`),
  `createdAt`, `endedAt`.

All foreign keys cascade on delete. `User` is the hub of the schema: it owns its sent/
received friendships, sent/received messages, and matches played (as player 1, player 2,
or winner).

## Features List

| Feature | Description | Who |
|---|---|---|
| Signup / Login | Email + hashed password authentication | `erifflar, anacharp` |
| 42 OAuth login | Login via the 42 API (`/login/42`) | `erifflar` |
| TOTP two-factor authentication (enable/verify) | | `erifflar` |
| JWT session | Access token (15 min) + refresh token (7 days) | `erifflar, anacharp` |
| Profile & avatar | View/update profile, upload avatar (default provided) | `erifflar, anacharp` |
| Friends system | Send/accept/decline friend requests, online status | `erifflar, anacharp` |
| Real-time chat | Private messaging over WebSocket (`/api/messages/ws/chat`) | `erifflar, anacharp` |
| Local game | 2-player local match (keyboard) | `nisalmon, jogamber` |
| CPU game | Match against an AI opponent | `nisalmon` |
| Online game | Real-time matchmaking + remote play over WebSocket (`/ws/play`) | `nisalmon` |
| French / English UI | Language switcher, translated strings | `anacharp` |
| Privacy Policy / ToS | Accessible pages linked from the main menu | `anacharp` |

## Modules

Point target: **14**. Major = 2 points, Minor = 1 point. Only fully functional modules
count toward the final grade — this list must be kept honest and up to date as the project
progresses.

| Module | Category | Type | Points | Status | Justification |
|---|---|---|---|---|---|
| Use a frontend framework | Web | Minor | 1 | ✅ Implemented | Vue 3 SPA (`frontend/app`). |
| Use a backend framework | Web | Minor | 1 | ✅ Implemented | Fastify (`backend/app`). |
| Real-time features (WebSockets) | Web | Major | 2 | ✅ Implemented | `/ws/play` (game) and `/api/messages/ws/chat` (chat), with graceful connect/disconnect handling. |
| User interaction (chat, profile, friends) | Web | Major | 2 | ✅ Implemented | Basic chat, profile view, friends add/remove — see `Components/Chat.vue`, `Components/User.vue`, `Stores/friends.js`. |
| Use an ORM | Web | Minor | 1 | ✅ Implemented | Prisma (`@prisma/adapter-pg`). |
| Standard user management | User Management | Major | 2 | ✅ Implemented | Profile update, avatar upload, friends + online status, profile page. |
| Chuck Norris | He strong | Minor | 1 | ✅ Implemented | As strong as a fire man |
| Remote authentication (OAuth) | User Management | Minor | 1 | ✅ Implemented | 42 OAuth (`/api/auth/login/42`). |
| Web-based game | Gaming and UX | Major | 2 | ✅ Implemented | Fighting game, 2D canvas, clear win/loss conditions (`game/`). |
| Remote players | Gaming and UX | Major | 2 | ✅ Implemented | Online mode with matchmaking, reconnection handling (`game_online.js`, `routes/games_r.js`). |
| AI Opponent | Artificial Intelligence | Major | 2 | ✅ Implemented  | CPU logic exists (`game/ennemy.js`) — to confirm it meets "challenging but beatable" before claiming. |
| Game customization | Gaming and UX | Minor | 1 | ✅ Implemented| You can choose between several characters |
| Multiple languages (i18n) | Accessibility & i18n | Minor | 1 | ✅ Implemented | FR/EN/ESP |

Confirmed points so far: **1+1+2+2+1+2+1+1+2+2+2+1+1 = 19** (already above the 14-point target from
the Web / User Management / Gaming modules alone), before counting the modules still in
progress.

## Individual Contributions

- **`Jogamber` (game)**
- **`Nisalmon` (game)**
- **`Erifflar` (backend/infra)**
- **`Anacharp` (frontend hub)**
