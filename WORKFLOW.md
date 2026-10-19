# Workflow and Requirements Guide

*Companion to [`README.md`](README.md). The README explains how the system is built; this file explains how a user moves through it, what each stage needs to be complete, and what your machine and project need.*

> **Reading rules.** **Done** means it exists in the code and was checked. **Static** means it exists but shows fixed sample data. **Not built** means it is not in the repository. **Planned** items come from the project brief and are not implemented. Hardware sizes and speeds are not stated anywhere here because none were measured.

**How "6 phases" is used here.** The product has six pages, so the workflow is described as **six stages, one per page**. The project brief also defines **eight build phases** (frontend, backend, auth, interview engine, RAG, audio, real-time, production engineering). Section 4 shows which build phase completes which stage.

## Contents

1. [The six-stage workflow at a glance](#1-the-six-stage-workflow-at-a-glance)
2. [Stage by stage](#2-stage-by-stage)
3. [How data moves: today and target](#3-how-data-moves-today-and-target)
4. [Which build phase completes which stage](#4-which-build-phase-completes-which-stage)
5. [System requirements](#5-system-requirements)
6. [Project requirements checklist](#6-project-requirements-checklist)
7. [Small things to remember](#7-small-things-to-remember)
8. [Quick start](#8-quick-start)
9. [Glossary](#9-glossary)

---

## 1. The Six-Stage Workflow at a Glance

```mermaid
flowchart LR
  A["Stage 1<br/>Landing<br/>/"] --> B["Stage 2<br/>Authentication<br/>/login, /signup"]
  B --> C["Stage 3<br/>Dashboard<br/>/dashboard"]
  C --> D["Stage 4<br/>Setup<br/>/interviews/new"]
  D --> E["Stage 5<br/>Interview Room<br/>/interviews/id"]
  E --> F["Stage 6<br/>Report<br/>/interviews/id/results"]
  F --> C
  C -- "Resume" --> E
  C -- "View report" --> F
```

Today the navbar also links straight to the dashboard, so a visitor can skip Stage 2: authentication is UI only and nothing is protected.

| Stage | Page | Route | What the user does | Status today |
|---|---|---|---|---|
| 1 | Landing | `/` | Reads the pitch, clicks a sign-up button | Done (static page) |
| 2 | Authentication | `/login`, `/signup` | Enters credentials | UI only; submit does nothing |
| 3 | Dashboard | `/dashboard` | Sees interviews, pages through them, starts or resumes one | Done; live data only in API mode |
| 4 | Interview Setup | `/interviews/new` | Chooses role, type, difficulty, optional job description | Form done; values are discarded |
| 5 | Interview Room | `/interviews/[id]` | Answers questions one at a time | Done with 3 fixed questions; answers discarded |
| 6 | Performance Report | `/interviews/[id]/results` | Reads scores and feedback | Static sample report |

---

## 2. Stage by Stage

### Stage 1: Landing (`/`)

- **Purpose:** introduce the product and send the visitor to sign up.
- **Today:** hero with heading and a "Start practicing" button; three feature cards (Role-aware questions, Dynamic follow-ups, Detailed feedback); three interview types (Technical, Behavioral, System design); three "how it works" steps; a closing "Create free account" button. Both buttons go to `/signup`.
- **Small details:** the text comes from `frontend/src/content/landing.ts`. The page needs no backend.
- **Not built (listed in the brief):** a feedback/analytics preview section and a "why use the platform" section.
- **To be complete:** nothing is blocking. Add the two missing sections if you want the brief's full landing page.

### Stage 2: Authentication (`/login`, `/signup`)

- **Purpose:** identify the user so interviews belong to someone.
- **Today:** one `AuthForm` component used by both routes. Sign-up has Name, Email, Password; login has Email, Password. A link switches between the two.
- **Small details:** the button has no handler and the inputs are not inside a `<form>`, so pressing it does nothing. No validation, error text, session or redirect. The navbar shows "Log in" and "Sign up" at all times.
- **Not built:** logout, protected routes, session handling.
- **To be complete (Planned, Phase 3):** an auth API, password storage, sessions, route protection, and per-user interview lists. The brief postpones email verification, password reset and OAuth.

### Stage 3: Dashboard (`/dashboard`)

- **Purpose:** the user's home: history, status, scores, and the way back into an interview.
- **Today:** a "Start new interview" button; one card per interview (role, "type · difficulty · date", "Score N" or "In progress", and a "Resume" or "View report" link); Previous / Next with "Page n of N".
- **Data:** API mode returns 10 per page from the backend (25 records, so 3 pages). Mock mode returns 3 records as one page with no pagination bar.
- **Small details:** the URL carries the page (`/dashboard?page=2`); a bad value falls back to page 1; a page past the end shows an empty list with "Page 9 of 3" and no message. If the backend is down in API mode the page returns a `500`.
- **Not built (listed in the brief):** filter, search, sort controls, delete, a "recent performance" summary.
- **To be complete (Planned):** database-backed list (Phase 2 remainder), per-user scoping (Phase 3), `POST` and `DELETE` endpoints, filtering and searching, an error and empty state.

### Stage 4: Interview Setup (`/interviews/new`)

- **Purpose:** collect what the interviewer needs to generate questions.
- **Today:** Target role (required), Interview type, Difficulty, Job description (optional). "Start interview" runs the mock `create()` and redirects.
- **Small details:** the redirect is always `/interviews/1`, whatever you typed. The job description is held in the form but never used. There is no loading or error state.
- **Not built (listed in the brief):** resume upload, skills, experience.
- **To be complete (Planned):** a `POST /api/interviews` endpoint, saved settings (Phase 2 remainder), resume and job-description processing (Phase 5).

### Stage 5: Interview Room (`/interviews/[id]`)

- **Purpose:** the core experience: a question, an answer, the next question.
- **Today:** title "{role} interview"; "Question n of N"; the question; an answer box; "Submit answer" (disabled while the box is empty); then an "Interview complete." card with a "View report" button.
- **Small details:** the same three fixed questions appear for every interview. Answers are not saved or sent. A refresh restarts at question 1. Completed interviews can be reopened. An unknown id shows Next.js's 404 page. Valid ids are `1` to `25` in API mode and `1` to `3` in mock mode.
- **Not built:** timer, follow-up questions, evaluation, streaming, audio, WebSockets.
- **To be complete (Planned):** the interview engine and LLM (Phase 4), speech in and out (Phase 6), real-time streaming and session state (Phase 7).

### Stage 6: Performance Report (`/interviews/[id]/results`)

- **Purpose:** turn an interview into feedback.
- **Today:** "Performance report — 72/100"; four skill bars (Technical knowledge, Problem solving, Communication, Answer relevance); Strengths; Weak areas; one card per question with a score and placeholder feedback.
- **Small details:** the id is ignored, so every interview shows the same report. In mock mode the dashboard lists a score of 85 for interview 3 but its report says 72. There is no link back to the dashboard except the navbar.
- **Not built (listed in the brief):** confidence/clarity indicators, an improvement-suggestions section.
- **To be complete (Planned):** real evaluation stored per interview and read by id (Phase 4), kept separate from the frontend as the brief requires.

---

## 3. How Data Moves: Today and Target

**Today (Implemented).** Pages call `interviewService`; one switch decides where data comes from.

```mermaid
flowchart LR
  Page["Dashboard / Interview pages"] --> S{"NEXT_PUBLIC_API_URL set?"}
  S -- "no" --> M["Mock data in the frontend"]
  S -- "yes: list and get only" --> A["NestJS API"] --> R["In-memory repository (25 records)"]
  S -- "yes: everything else" --> M
```

**Target (Planned, from the brief; none of this exists).**

```mermaid
flowchart LR
  Setup["Setup: resume + job description + role"] --> Doc["Text extraction and chunking"] --> Emb["Embeddings"] --> Vec["pgvector"]
  Vec --> Ctx["Relevant context"] --> LLM["LLM provider interface"] --> Q["Question"]
  Q --> Ans["User answer"] --> State["Conversation state"] --> LLM
  Ans --> Eval["Evaluation"] --> Rep["Scores and report"]
```

---

## 4. Which Build Phase Completes Which Stage

All rows other than "Done" are **Planned**.

| Build phase (from the brief) | Stage 1 Landing | Stage 2 Auth | Stage 3 Dashboard | Stage 4 Setup | Stage 5 Room | Stage 6 Report |
|---|---|---|---|---|---|---|
| 1. Frontend UI | Done | UI only | Done | Done | Done (fixed questions) | Static |
| 2. Backend + REST API | n/a | n/a | List and get endpoints done (in-memory) | Needs `POST` | Needs interview data | Needs evaluation data |
| 2 (remainder). PostgreSQL | n/a | n/a | Real persistence | Saved settings | Saved answers | Saved scores |
| 3. Authentication | n/a | Real login and sessions | Per-user list | Interview owner | Access control | Access control |
| 4. Interview engine | n/a | n/a | n/a | Starts generation | Questions, follow-ups | Evaluation and scores |
| 5. RAG | n/a | n/a | n/a | Resume and job description upload | Context-aware questions | Better evaluation context |
| 6. Audio | n/a | n/a | n/a | n/a | Speech in, speech out | n/a |
| 7. Real-time | n/a | n/a | n/a | n/a | Streaming, timers, retries | n/a |
| 8. Production engineering | n/a | Rate limits | Caching, indexes | Background jobs | Queues | Monitoring |

---

## 5. System Requirements

### 5.1 To run the project today

| Requirement | Detail | Checked? |
|---|---|---|
| Node.js | Next.js 14 requires 18.17 or later. No `engines` field or `.nvmrc` is in the repo | Verified on v22.22.2 |
| npm | The project uses npm scripts | Verified on 10.9.7 |
| Operating system | Any that runs Node.js | Verified on Linux only |
| Internet access | Needed for `npm install` | Yes |
| Terminal | Two terminals (one per app) | n/a |
| `curl` | Only for the API checks in README section 10.2 | n/a |
| Browser | To open the frontend | Not tested in a browser |
| Free ports | `3000` (frontend) and `4000` (backend) | Port conflict reproduced and documented |

**Not required today:** Docker, PostgreSQL, Python, a GPU, any account, or any API key.

### 5.2 Ports and URLs

| What | Address |
|---|---|
| Frontend | `http://localhost:3000` |
| Backend API | `http://localhost:4000/api` |
| Interview list | `http://localhost:4000/api/interviews?page=1&limit=10` |

### 5.3 Environment variables

| Variable | App | Default | Notes |
|---|---|---|---|
| `PORT` | backend | `4000` | Set in the shell; `.env` is **not** read |
| `FRONTEND_ORIGIN` | backend | `http://localhost:3000` | One allowed origin |
| `NEXT_PUBLIC_API_URL` | frontend | unset | Set to `http://localhost:4000/api` for API mode; read from `frontend/.env.local`; restart after changing |

No secrets are needed now. Keep any future key out of git and never give a secret a `NEXT_PUBLIC_` prefix.

### 5.4 Needed only in later phases (Planned)

| Item | Needed for | Notes |
|---|---|---|
| PostgreSQL and the pgvector extension | Persistence (Phase 2 remainder) and RAG (Phase 5) | Not installed or configured in the repo |
| Ollama and a downloaded model | First LLM provider (Phase 4) | Model size and the memory it needs depend on the model chosen; not measured |
| Groq API key, Hugging Face token | Optional hosted LLM providers | Store as environment variables only |
| Langfuse keys | LLM observability (Phase 8) | Add only after the basic AI flow works |
| Faster-Whisper, a TTS engine (Piper or Coqui) | Audio (Phase 6) | Faster-Whisper is a Python library, so a Python runtime or separate service is likely involved. The approach is not decided |
| An embedding model (all-MiniLM-L6-v2) | RAG (Phase 5) | Run by the project, not a network API |
| Microphone permission in the browser | Audio (Phase 6) | |
| Vercel account | Frontend deployment | No deployment config exists |

---

## 6. Project Requirements Checklist

Taken from the project brief and checked against the code.

### 6.1 The six pages

| Page | Requirement from the brief | Status |
|---|---|---|
| Landing | Navbar, hero, main CTA, features, interview types, how it works, final CTA, footer | Done |
| Landing | Feedback/analytics preview; "why use the platform" | Not built |
| Authentication | Sign-up and login forms | UI only |
| Authentication | Logout, protected routes, session management | Not built |
| Dashboard | Start new, view previous, status, scores, resume unfinished | Done (resume is a link) |
| Dashboard | Recent performance, filter and search | Not built |
| Setup | Target role, difficulty, interview type, job description | Done (values unused) |
| Setup | Resume upload, skills, experience | Not built |
| Room | Text interview | Done (fixed questions) |
| Room | Speech-to-text, text-to-speech, streaming, follow-ups, timer, WebSockets | Not built |
| Report | Overall score, technical knowledge, problem solving, communication, answer relevance, strengths, weak areas, question-wise evaluation | Static |
| Report | Confidence/clarity indicators, improvement suggestions | Not built |

### 6.2 API and data

| Requirement | Status |
|---|---|
| `GET /api/interviews` with pagination | Done |
| `GET /api/interviews/:id` | Done |
| `POST /api/interviews`, `DELETE /api/interviews/:id` | Not built |
| Filtering and sorting parameters | Not built (order is fixed, newest first) |
| PostgreSQL and the entity tables | Not built |
| Database indexing | Not built (proposed in README section 8) |
| Caching | Not built |

### 6.3 Technology choices from the brief

| Choice | Status |
|---|---|
| Next.js, React, TypeScript, Tailwind CSS | Done |
| NestJS as a modular monolith | Done (one module) |
| LLM provider behind an interface | Design only for the repository; no LLM code |
| Ollama, Groq, Hugging Face | Not built |
| One RAG framework (LangChain or LlamaIndex) | Not chosen |
| Langfuse | Not built |
| Vercel deployment | Not built |

### 6.4 Quality requirements

| Requirement | Status |
|---|---|
| README that matches the real state | Done (kept current) |
| Input validation on the list endpoint | Done |
| Unit tests | 5 backend tests, passing; none for the frontend |
| Error handling | 400 and 404 only; no error page in the frontend |
| Security (auth, rate limiting) | Not built |
| Observability | Not built |

---

## 7. Small Things to Remember

**Setup**
- There is no root `package.json`. Install and run the two apps separately, in two terminals.
- Versions in `package.json` are exact, but no `package-lock.json` is committed.
- The backend does **not** read `.env`; export variables in the shell (`PORT=4100 npm run start`).
- `npm run start` in the backend needs `npm run build` first.
- `npm run lint` in the frontend asks you to configure ESLint; it is not usable yet.

**Switching modes**
- The frontend runs on mock data unless `NEXT_PUBLIC_API_URL` is set.
- That variable is fixed when the app starts or builds. Restart `npm run dev` or rebuild after changing it.
- If you change the backend `PORT`, change `NEXT_PUBLIC_API_URL` to match. If the frontend moves off port 3000, change `FRONTEND_ORIGIN`.
- In API mode only the list and single-interview lookups use the backend. Setup, questions and the report stay mock.

**Data**
- The API serves 25 generated records with ids `"1"` to `"25"`, newest first, dated from `2026-09-28` back to `2026-09-04`. Nine are in progress (ids 1, 4, 7, 10, 13, 16, 19, 22, 25) and sixteen are completed.
- The mock has 3 interviews (ids `"1"` to `"3"`: Backend Engineer in progress, Full-Stack Engineer completed with 72, Frontend Engineer completed with 85).
- Dates are plain `YYYY-MM-DD` strings, with no time.
- Backend data is in memory and resets on restart. The API is read-only anyway.

**API behavior**
- The `/api` prefix is required (`/interviews` returns 404).
- `page` must be 1 or more; `limit` must be 1 to 50; defaults are 1 and 10.
- Unknown query parameters (such as `?status=completed`) are ignored, not rejected.
- A page past the end returns `200` with an empty `data` array.
- The dashboard cannot change `limit`; it always asks for 10.
- CORS allows one origin. No current page calls the API from the browser (the Next.js server does), so CORS is not exercised yet. Those calls also do not show in the browser's Network tab.

**UI behavior**
- The brand name in the UI is "MockInterview AI"; the repository and README call it the AI-Powered Mock Technical Interview Platform.
- The setup form always lands on `/interviews/1`.
- A refresh in the interview room restarts the interview.
- Every interview shows the same report, with an overall score of 72.
- Tailwind has no custom theme; the project uses only core utility classes.
- The frontend declares `PageMeta` and `ListParams` twice in `types.ts`. It compiles anyway; cleaning it up is on the roadmap.

**Honesty reminders**
- No performance benchmark has been run. The 100 / 1,000 / 5,000-record experiment is a plan.
- PostgreSQL, indexes, authentication, AI and audio are not in the code.

---

## 8. Quick Start

Real commands from the project's `package.json` files. Backend first, then frontend.

**Terminal 1: backend**

```bash
cd backend
npm install
npm run build
npm run start          # http://localhost:4000/api
```

**Terminal 2: frontend in API mode**

```bash
cd frontend
npm install
cp .env.example .env.local     # sets NEXT_PUBLIC_API_URL=http://localhost:4000/api
npm run build
npm run start          # http://localhost:3000
```

`npm run build` and `npm run start` were verified, with the variable set inline in the shell. Reading `.env.local` is standard Next.js behavior but was not tested separately. `npm run dev` is the usual development alternative but was not run during verification. For mock mode, skip `.env.local` and the backend entirely.

**Check it works**

```bash
curl "http://localhost:4000/api/interviews?page=1&limit=2"
```

Expect two interviews and `"totalPages":13`. Then open `/dashboard`: it should read "Page 1 of 3".

**Run the tests**

```bash
cd backend
npm test               # 5 tests
```

---

## 9. Glossary

| Term | Meaning in this project |
|---|---|
| Mock mode | The frontend uses hard-coded sample data; no backend needed |
| API mode | `NEXT_PUBLIC_API_URL` is set, so list and single-interview lookups call the backend |
| In-memory repository | The backend's data store: a plain array inside the running process |
| Offset pagination | Choosing a page with `page` and `limit`, as the dashboard does |
| DTO | A class describing and validating the input to an endpoint (`PaginationQueryDto`) |
| Dependency injection | The service receives its repository through its constructor, so the storage can change without changing the service |
| Server component | A Next.js page that runs on the server and fetches its own data |
| Proposed / Planned | A design or goal that is not implemented |
