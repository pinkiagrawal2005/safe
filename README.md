# AI-Powered Mock Technical Interview Platform

*(UI brand name: **MockInterview AI**)*

A web application for practicing technical interviews with an AI interviewer, built phase by phase as a full-stack and system-design learning project.

> **How to read this document.** Statements about the current system were checked against the code, and its behavior against a running copy. Statements about external services come from public documentation. **Implemented** means present in the repository and working. **Proposed** and **Planned** mean a design for future work that is *not* implemented. Performance is discussed only as hypotheses: **no benchmark has been run.**

**Current state in one line:** a Next.js frontend (mock data by default) plus a NestJS API with in-memory data (two read-only endpoints, with pagination). There is no database, authentication, AI, or deployment yet.

## Table of Contents

- [1. What This Project Is](#1-what-this-project-is)
- [2. Why This Project Exists](#2-why-this-project-exists)
- [3. Architecture](#3-architecture)
- [4. The Six Pages](#4-the-six-pages)
- [5. Backend API](#5-backend-api)
- [6. Database](#6-database)
- [7. Pagination](#7-pagination)
- [8. Indexing](#8-indexing)
- [9. External APIs](#9-external-apis)
- [10. Testing](#10-testing)
- [11. Scalability](#11-scalability)
- [12. Design Principles](#12-design-principles)
- [13. Setup and Developer Guide](#13-setup-and-developer-guide)
- [14. Current Status and Known Issues](#14-current-status-and-known-issues)
- [15. Future Roadmap](#15-future-roadmap)

## 1. What This Project Is

### 1.1 Overview

A web application for practicing technical interviews. A user sets up an interview (target role, type, difficulty, optional job description), answers questions in an interview room, and views a performance report.

The repository is a monorepo with two apps:

| Folder | Contents |
|---|---|
| `frontend/` | Next.js application containing all six pages |
| `backend/` | NestJS application exposing a read-only interviews API over in-memory data |

The "AI interviewer" is a product goal. No AI or LLM code exists yet: the interview room asks a fixed list of questions, and the report page shows static sample scores.

### 1.2 What Exists Today

| Feature | What exists in the code |
|---|---|
| Landing page | Hero, features, interview types, how-it-works steps, call-to-action buttons |
| Sign up / log in forms | Form UI only. Submitting does nothing. No sessions, no protected routes |
| Dashboard | Lists interviews with status, score, and a Resume or View report link. Has previous/next pagination controls |
| Interview setup | Form fields: target role, interview type, difficulty, optional job description |
| Interview room | Shows one question at a time from a fixed list, accepts typed answers, then links to the report. Answers are not stored or sent anywhere |
| Performance report | Overall score, four skill bars, strengths, weak areas, per-question scores. All values are static sample data |
| Interviews API | `GET /api/interviews` (pagination via `page` and `limit`, default 1 and 10, `limit` max 50) and `GET /api/interviews/:id`. Serves 25 generated records from memory |
| API client in frontend | Used only when `NEXT_PUBLIC_API_URL` is set, and only for list and get. All other service methods still use mock data |

**Not implemented:** database, authentication logic, resume upload, document processing, LLM or RAG code, speech features, real-time communication, caching, background jobs, observability, Docker or deployment configuration, frontend tests. See the [Future Roadmap](#15-future-roadmap).

### 1.3 Tech Stack

Versions are taken from `package.json`.

| Layer | Technology |
|---|---|
| Frontend | Next.js 14.2.15 (App Router), React 18.3.1, TypeScript 5.6.3, Tailwind CSS 3.4.14 |
| Backend | NestJS 10.4.5, TypeScript 5.6.3, class-validator 0.14.1, class-transformer 0.5.1 |
| Backend testing | Jest 29.7.0, ts-jest 29.2.5 |

There is no database, ORM, authentication library, or AI library in either `package.json`.

### 1.4 Repository Structure

```
ai-interview-platform/
├── README.md
├── .gitignore
├── frontend/                        # Next.js app (all six pages)
│   ├── package.json, tsconfig.json, next.config.mjs, tailwind.config.ts, postcss.config.mjs, .env.example
│   └── src/
│       ├── app/                     # routes: /, /login, /signup, /dashboard,
│       │                            #         /interviews/new, /interviews/[id], /interviews/[id]/results
│       ├── components/
│       │   ├── ui/                  # button, card, field, pagination, score-bar
│       │   ├── layout/              # navbar, footer, page-container
│       │   └── features/            # auth-form, interview-list, interview-room, setup-form
│       ├── content/                 # landing.ts (landing-page copy)
│       ├── lib/                     # types.ts, cn.ts
│       └── services/                # InterviewService interface, mock and HTTP implementations, index.ts
└── backend/                         # NestJS API (src/ is shown in section 3.2)
    └── package.json, tsconfig.json, nest-cli.json, .env.example, .gitignore
```

## 2. Why This Project Exists

### 2.1 Problem

Candidates preparing for technical interviews need realistic, role-specific practice with follow-up questions and structured feedback. The landing page presents these three ideas (role-aware questions, dynamic follow-ups, detailed feedback) as the platform's value. Only the screens for them exist so far, not the underlying behavior.

### 2.2 Goals

- Build a working interview-practice flow: setup, interview, report.
- Keep the codebase modular and simple (SOLID, KISS, DRY).
- Grow the system in phases, from a frontend prototype to a backend-backed application.
- Use the project as a vehicle for learning full-stack and system-design practice.

### 2.3 Target Users

Candidates preparing for technical interviews. This is inferred from the landing page copy and the setup form (target role, interview type, difficulty). The code has no concept of user roles or accounts.

### 2.4 Using This README as a Learning Guide

- Read the sections in order: what the system is, how it is built, what each part does, then how to run, test and extend it.
- Look for the **Learning note** boxes. Each names one engineering concept and points to where it appears in the code.
- Every important decision is written as **What → Why → Benefit → Trade-off** so you can explain it in an interview, including its downsides.
- Sections 6.4, 8, 9 and 11 describe *proposed* work. Treat them as exercises and designs, not as features.

## 3. Architecture

### 3.1 System Overview

```mermaid
flowchart LR
  subgraph Frontend [frontend - Next.js]
    P[Pages and components] --> S[InterviewService interface]
    S --> M[Mock service]
    S --> H[HTTP service]
  end
  subgraph Backend [backend - NestJS]
    C[InterviewsController] --> V[InterviewsService] --> R[InterviewRepository abstract class] --> I[InMemoryInterviewRepository]
  end
  H -- "list, get" --> C
```

- **Frontend:** pages depend on the `InterviewService` interface. `src/services/index.ts` selects the HTTP implementation when `NEXT_PUBLIC_API_URL` is set, otherwise the mock. The HTTP service forwards only `list` and `get` to the API.
- **Backend:** the controller handles routing and validation, the service builds the paginated response, and the repository is an abstract class with one in-memory implementation. Global prefix `api`, default port 4000, CORS allowed for `http://localhost:3000` by default (`main.ts`).

### 3.2 Backend Structure

A single NestJS application (a modular monolith) with one feature module. There is no database: data lives in an in-memory array.

```
backend/src/
├── main.ts                         # bootstrap: /api prefix, ValidationPipe, CORS, port
├── app.module.ts                   # root module, imports InterviewsModule
├── common/pagination/
│   ├── pagination-query.dto.ts     # page / limit validation and defaults
│   └── paginated.ts                # Paginated<T>, PageMeta, toPaginated()
└── interviews/
    ├── interviews.module.ts        # wiring (the DI configuration)
    ├── interviews.controller.ts    # HTTP layer
    ├── interviews.service.ts       # application layer
    ├── interview.repository.ts     # abstract data-access contract
    ├── in-memory-interview.repository.ts   # only implementation
    ├── interview.ts                # Interview type
    └── interviews.service.spec.ts  # 5 unit tests (passing)
```

### 3.3 NestJS Modules

| Module | File | Contents | Imports / exports |
|---|---|---|---|
| `AppModule` | `app.module.ts` | Nothing of its own | Imports `InterviewsModule` |
| `InterviewsModule` | `interviews/interviews.module.ts` | Controller `InterviewsController`; providers `InterviewsService` and `InterviewRepository` (bound to `InMemoryInterviewRepository`) | Imports nothing, exports nothing |

`common/pagination/` is an ordinary folder of shared code, not a Nest module. There is no config, database or auth module.

### 3.4 Controller → Service → Repository Flow

| Layer | Class | Responsibility in this code |
|---|---|---|
| Controller | `InterviewsController` | Routes `GET /interviews` and `GET /interviews/:id`; receives the validated query DTO; delegates to the service. Contains no logic |
| Service | `InterviewsService` | Converts `page`/`limit` into an offset (`(page - 1) * limit`); builds the paginated response; throws `NotFoundException` for an unknown id |
| Repository | `InterviewRepository` (abstract) / `InMemoryInterviewRepository` | `findPage(offset, limit)` returns `{ items, total }`; `findById(id)` returns an interview or `undefined` |

```mermaid
sequenceDiagram
  participant C as Client
  participant P as ValidationPipe
  participant K as InterviewsController
  participant S as InterviewsService
  participant R as InterviewRepository
  C->>P: GET /api/interviews?page=2&limit=10
  P->>K: PaginationQueryDto (numbers, defaults applied)
  K->>S: list(query)
  S->>R: findPage(offset=10, limit=10)
  R-->>S: { items, total }
  S-->>K: { data, meta }
  K-->>C: 200 JSON
```

### 3.5 Dependency Injection

- **Constructor injection.** `InterviewsController` receives `InterviewsService`; `InterviewsService` receives `InterviewRepository`. Nest resolves both from the module's providers.
- **Abstract class as token.** `InterviewRepository` is an abstract class, so it exists at runtime and serves as the injection token. No string tokens or `@Inject()` calls are needed.
- **Single binding point.** `InterviewsModule` declares `{ provide: InterviewRepository, useClass: InMemoryInterviewRepository }`. The service never names the concrete class.
- **Scope.** Providers use Nest's default (singleton) scope, so one repository instance, and therefore one in-memory array, is shared by all requests.
- **Tests.** `interviews.service.spec.ts` constructs the service by hand (`new InterviewsService(new InMemoryInterviewRepository())`) without Nest's test module. This works because dependencies are passed in through the constructor.

### 3.6 Architectural Decisions

**1. Modular monolith with a feature module**
- **What:** one NestJS app; the interview code lives in `InterviewsModule`.
- **Why:** a single deployable is the simplest structure, and a module gives the feature a clear boundary.
- **Benefit:** easy to run and debug; future features can be added as sibling modules.
- **Trade-off:** no independent deployment or scaling. With one module, the boundary is not yet tested by any cross-module interaction.

**2. Controller → Service → Repository layering**
- **What:** HTTP handling, application logic and data access are separate classes.
- **Why:** each class has one reason to change, and the data store can change without touching the others.
- **Benefit:** the service is unit-testable without HTTP; each controller handler is a single delegating call.
- **Trade-off:** more files and indirection than the current feature needs. The service currently adds only the offset calculation, response shaping and a 404.

**3. Repository as an abstract class with an in-memory implementation**
- **What:** the service depends on `InterviewRepository`; `InMemoryInterviewRepository` is the only implementation.
- **Why:** it defers choosing and wiring a database while the API shape is settled.
- **Benefit:** the storage can be replaced by editing one provider line in the module; no database is needed to run or test.
- **Trade-off:** no persistence, no real querying, ordering or indexing behavior, and the abstraction was introduced before a second implementation exists. The contract may need to change once a real database is introduced.

**4. Offset pagination (`page`, `limit`) with a maximum page size**
- **What:** `GET /api/interviews` takes `page` and `limit` and returns `meta` with `total` and `totalPages`.
- **Why:** the dashboard shows "Page n of N" with Previous/Next, which needs a total and page numbers. The cap of 50 stops a client from requesting everything.
- **Benefit:** simple to implement and to consume; the client can show page numbers.
- **Trade-off (general, not measured here):** with a real database, large offsets and a total count on every request become more expensive as tables grow, and results can shift between page loads if records are added. This repository has no database, so no cost was measured.

**5. Declarative validation with a global `ValidationPipe`**
- **What:** DTO decorators describe the allowed query values; one pipe enforces them for all routes.
- **Why:** invalid input is rejected at the boundary, and the validation rules sit next to the field definitions.
- **Benefit:** the controller and service need no manual checks; defaults come from the DTO.
- **Trade-off:** unknown parameters are dropped silently (no `forbidNonWhitelisted`), and `:id` is not validated.

**6. Pagination code in `common/pagination/`**
- **What:** `PaginationQueryDto` and `toPaginated` are kept outside the interviews folder.
- **Why:** any future list endpoint can reuse them.
- **Benefit:** page rules and the response shape are defined once.
- **Trade-off:** only one endpoint uses them today, so this is reuse prepared in advance rather than reuse that already exists.

**7. Minimal bootstrap configuration**
- **What:** `main.ts` sets the `/api` prefix, the pipe, CORS (origin from `FRONTEND_ORIGIN`, default `http://localhost:3000`) and the port (`PORT`, default `4000`) directly from `process.env`.
- **Why:** it keeps configuration to a few lines with no extra package.
- **Benefit:** nothing to learn or maintain beyond `main.ts`.
- **Trade-off:** no package loads a `.env` file (none is declared in `package.json`), so the values in `.env.example` take effect only if they are set in the shell environment. CORS allows a single origin.

**8. Frontend `InterviewService` interface with a mock and an HTTP implementation**
- **What:** pages call `interviewService`. `services/index.ts` picks the HTTP implementation when `NEXT_PUBLIC_API_URL` is set, otherwise the mock. The HTTP version overrides only `list` and `get` and reuses the mock for everything else.
- **Why:** the UI could be built and run before any backend existed, and can switch to the API without page changes.
- **Benefit:** the app runs standalone, and the backend can be integrated one endpoint at a time.
- **Trade-off:** in API mode the data comes from two sources (API for list and get, mock for the rest), so screens can disagree, for example the report score versus the dashboard score. The choice is fixed when the app starts or builds. The `Interview` and pagination types are duplicated in `frontend` and `backend` with no shared package.

**9. Pages load data on the server (Next.js server components)**
- **What:** the dashboard and interview pages are async server components that call `interviewService`. In API mode the requests to the backend come from the Next.js server, not the browser (observed, see section 10.2).
- **Why:** it keeps data loading free of client-side fetch and loading-state code.
- **Benefit:** the components stay small, and CORS is not exercised by any current page.
- **Trade-off:** there is no `error.tsx` or fallback, so an unreachable API produces a `500` page (observed on the dashboard). Because the variable is named `NEXT_PUBLIC_API_URL`, the URL is also bundled into browser code.

> **Learning note: Dependency Inversion in practice.** `InterviewsService` imports the abstract `InterviewRepository`, and only `interviews.module.ts` names the concrete class. As an exercise, write a second repository class and change the one provider line; the service and controller should not need edits. That is the payoff of decision 3 above.

## 4. The Six Pages

The frontend has six pages. Authentication is one page served on two routes, so there are seven routes in total.

**Data modes.** `src/services/index.ts` chooses the data source at startup:

- **Mock mode** (default, `NEXT_PUBLIC_API_URL` unset): all data is hard-coded in `mock-interview-service.ts`.
- **API mode** (`NEXT_PUBLIC_API_URL` set): only `list` and `get` call the backend. Setup, questions and evaluation still use mock data.

**Shared layout.** Every page is wrapped by `layout.tsx`, which renders `Navbar` (brand link, Dashboard, Log in, Sign up) above the page and `Footer` below it. The app has no `loading.tsx`, `error.tsx`, `not-found.tsx` or `middleware.ts`, so loading, error and 404 states use Next.js defaults and no route is protected.

### 4.1 Summary

| # | Page | Route | Purpose | Backend API used | Data today |
|---|---|---|---|---|---|
| 1 | Landing | `/` | Introduce the product and send visitors to sign up | None | Static content |
| 2 | Authentication | `/login`, `/signup` | Collect credentials (UI only) | None | None submitted |
| 3 | Dashboard | `/dashboard` | List past and in-progress interviews with paging | `GET /api/interviews?page={n}&limit=10` (API mode) | API or mock |
| 4 | Interview Setup | `/interviews/new` | Collect interview settings | None (no create endpoint exists) | Mock |
| 5 | Interview Room | `/interviews/[id]` | Answer interview questions in text | `GET /api/interviews/:id` (API mode) | Interview from API or mock; questions always mock |
| 6 | Performance Report | `/interviews/[id]/results` | Show scores and feedback | None | Always mock |

### 4.2 Landing — `/`

- **Purpose:** introduce the product and direct visitors to sign up.
- **UI sections:** hero (heading, one-line description, "Start practicing" button); Features (3 cards); Interview types (3 labels: Technical, Behavioral, System design); How it works (3 numbered steps); closing call to action ("Create free account").
- **Components:** `Card`, `buttonClass` (shared button styling), a local `Section` helper. Text comes from `src/content/landing.ts`.
- **Backend APIs:** none.
- **User flow:** both buttons go to `/signup`. The shared navbar also links to `/dashboard`, `/login` and `/signup`.
- **States/errors:** none. The page is static.

### 4.3 Authentication — `/login` and `/signup`

- **Purpose:** collect credentials. This is UI only.
- **UI sections:** card with a title; Name field (sign-up only); Email; Password; submit button; link to the other mode ("Sign up" or "Log in").
- **Components:** `AuthForm` (takes `mode="login" | "signup"`), `Card`, `Field`, `Input`, `Button`.
- **Backend APIs:** none. The backend has no auth endpoints.
- **User flow:** the user can switch between the two routes via the link. Pressing the submit button does nothing: the button has no handler, and the inputs are not inside a `<form>`. No redirect, session or protected route exists.
- **States/errors:** none. No validation, loading state, error message or success state. Form values are not stored in component state.

### 4.4 Dashboard — `/dashboard`

- **Purpose:** show interviews and let the user start a new one or continue an existing one.
- **UI sections:** page title; "Start new interview" button; interview list; pagination bar.
- **Interview card:** role; "type · difficulty · date"; either "Score N" or "In progress"; and a link, "View report" for completed interviews or "Resume" otherwise.
- **Components:** `PageContainer`, `InterviewList`, `Card`, `Pagination`, `buttonClass`.
- **Backend APIs:** `GET /api/interviews?page={n}&limit=10` in API mode, returning `{ data, meta: { page, limit, total, totalPages } }`. In mock mode no request is made. The mock returns its 3 sample interviews as a single page and ignores the page number.
- **User flow:**
  - "Start new interview" goes to `/interviews/new`.
  - "Resume" goes to `/interviews/[id]`.
  - "View report" goes to `/interviews/[id]/results`.
  - Previous/Next goes to `/dashboard?page=n`.
- **States/errors:**
  - The page number comes from the `page` query parameter. A missing or invalid value falls back to 1.
  - Previous/Next are disabled at the first and last page.
  - The pagination bar is hidden when there is only one page.
  - A page beyond the last returns an empty list with no empty-state message, and the bar then reads "Page n of N" with n > N.
  - If the API is unreachable or returns an error, the page throws and Next.js's default error screen appears.
  - Not present: filtering, search, sorting, delete, loading indicator.

### 4.5 Interview Setup — `/interviews/new`

- **Purpose:** collect the settings for a new interview.
- **UI sections:** title "Set up your interview"; form with Target role (text, required), Interview type (Technical / Behavioral / System design), Difficulty (Easy / Medium / Hard), Job description (optional textarea); "Start interview" button.
- **Components:** `PageContainer`, `SetupForm` (client component), `Field`, `Input`, `Select`, `Textarea`, `Button`.
- **Backend APIs:** none. `create()` exists only in the mock service, and the backend has no create endpoint.
- **User flow:** submit → mock `create()` → redirect to `/interviews/1`. The mock always returns id `1`, whatever was entered.
- **States/errors:**
  - Form values are held in React state.
  - An empty role is blocked by the browser's `required` validation.
  - Entered values, including the job description, are not saved or used anywhere.
  - No submit-in-progress state and no error handling around `create()`.
  - Not present: resume upload.

### 4.6 Interview Room — `/interviews/[id]`

- **Purpose:** run a text interview, one question at a time.
- **UI sections:** title "{role} interview"; question card with "Question n of N", the question text, an answer textarea and a "Submit answer" button; after the last question, an "Interview complete." card with a "View report" button.
- **Components:** `PageContainer`, `InterviewRoom` (client component), `Card`, `Textarea`, `Button`, `buttonClass`.
- **Backend APIs:** `GET /api/interviews/:id` in API mode, to load the interview (used for the title and id). The questions always come from the mock service: the same 3 fixed questions for every interview.
- **User flow:** arrive from the dashboard ("Resume") or from setup → answer each question → "View report" → `/interviews/[id]/results`.
- **States/errors:**
  - The current question index and the answer text are React state.
  - "Submit answer" is disabled while the answer is empty or whitespace.
  - After the last answer the completion card appears.
  - Progress is not saved, so a page refresh restarts at question 1. Answers are discarded, and the interview's status is not updated.
  - An unknown id renders Next.js's default 404 (`notFound()`). In mock mode only ids 1–3 exist; in API mode ids 1–25 exist. Other API failures throw to the default error screen.
  - The room opens for any existing interview, including completed ones.
  - Not present: timer, follow-up questions, answer evaluation, streaming, audio.

### 4.7 Performance Report — `/interviews/[id]/results`

- **Purpose:** show scores and feedback after an interview.
- **UI sections:** title "Performance report — {overall}/100"; skill-score card (Technical knowledge, Problem solving, Communication, Answer relevance, drawn as bars); Strengths card; Weak areas card; per-question cards (question, score, feedback text).
- **Components:** `PageContainer`, `Card`, `ScoreBar`, a local `Bullets` helper.
- **Backend APIs:** none. `getEvaluation()` always returns the same mock report.
- **User flow:** reached from the room's "View report" or the dashboard's "View report". There is no link back to the dashboard other than the navbar.
- **States/errors:** none handled. The id is ignored and not validated, so any id shows the same sample report (overall 72), even if the dashboard lists a different score for that interview. The per-question feedback is placeholder text.

## 5. Backend API

### 5.1 API Endpoints

Global prefix: `/api` (set in `main.ts`). Default port: `4000`.

| Method | Path | Query / params | Success | Errors |
|---|---|---|---|---|
| GET | `/api/interviews` | `page` (integer, min 1, default 1), `limit` (integer, 1 to 50, default 10) | `200` with `{ data, meta }` | `400` on invalid `page` or `limit` |
| GET | `/api/interviews/:id` | `id` (string, not validated) | `200` with one interview | `404` if no interview has that id |

There are no create, update or delete endpoints, and no filtering or sorting parameters.

**Interview object** (`interview.ts`): `id`, `role`, `type` (`technical`, `behavioral`, `system-design`), `difficulty` (`easy`, `medium`, `hard`), `status` (`in_progress`, `completed`), `score` (number or `null`), `createdAt` (`YYYY-MM-DD`).

**Request/response flow example.** `GET /api/interviews?page=1&limit=2`, derived from the seed logic (25 records in total, newest first):

```json
{
  "data": [
    { "id": "1", "role": "Backend Engineer", "type": "technical", "difficulty": "easy",
      "status": "in_progress", "score": null, "createdAt": "2026-09-28" },
    { "id": "2", "role": "Frontend Engineer", "type": "behavioral", "difficulty": "medium",
      "status": "completed", "score": 57, "createdAt": "2026-09-27" }
  ],
  "meta": { "page": 1, "limit": 2, "total": 25, "totalPages": 13 }
}
```

A page beyond the last is not an error: the service returns `data: []` with the real `total` and `totalPages` (this is one of the unit tests).

### 5.2 DTOs and Validation

`PaginationQueryDto` (`common/pagination/pagination-query.dto.ts`) is the only DTO:

| Field | Decorators | Default |
|---|---|---|
| `page` | `@IsOptional() @Type(() => Number) @IsInt() @Min(1)` | `1` |
| `limit` | `@IsOptional() @Type(() => Number) @IsInt() @Min(1) @Max(50)` | `10` |

A global `ValidationPipe({ transform: true, whitelist: true })` in `main.ts` applies it:

- `transform: true` converts the query strings to numbers (via `@Type`) and instantiates the class, which is how the defaults get applied.
- `whitelist: true` strips properties that have no validation decorator. `forbidNonWhitelisted` is not set, so unknown query parameters (for example `?status=completed`) are silently ignored, not rejected.
- The `:id` path parameter has no DTO or validation. It is passed to the service as a string.

### 5.3 Error Handling

| Case | Source | Result |
|---|---|---|
| Invalid `page` or `limit` | `ValidationPipe` | `400 Bad Request` in Nest's standard body: `{ "statusCode": 400, "message": [...], "error": "Bad Request" }` |
| Unknown interview id | `InterviewsService.get` throws `NotFoundException("Interview {id} not found")` | `404 Not Found`, same standard body shape |
| Anything else | Nest defaults | `500 Internal Server Error` |

The error bodies are Nest framework defaults; the 400 and 404 responses were observed on a running server (section 10.2). Nest's built-in logger prints startup and unhandled-error output. Not present: custom exception filters, application-level logging, guards, interceptors, or error codes beyond HTTP status.

> **Learning note: validate at the boundary.** The `ValidationPipe` and DTO reject bad input before the service runs, so the service can assume `page` and `limit` are valid integers. The cost: unknown query parameters are dropped silently, and `:id` is not validated at all.

## 6. Database

**Status: no database layer exists.** Neither `package.json` declares a database driver or ORM, and the repository contains no SQL, migration or Docker files. Data lives in an in-memory array inside the backend process.

Labels used in this section: **Implemented** (present in code), **Proposed** (a design written here for the future PostgreSQL phase; not in the repository).

### 6.1 Technology

| Item | State |
|---|---|
| Database engine | None implemented. PostgreSQL is the intended engine (named in the project brief and in code comments in `interview.repository.ts` and `interviews.module.ts`) |
| Driver / ORM | None |
| Data store today | `private readonly interviews` array in `InMemoryInterviewRepository`, filled at startup by `seed()` (25 records); lost on restart |

### 6.2 Entities, Fields, Relationships, Constraints, Indexes (Implemented)

The only entity is the `Interview` TypeScript type (`backend/src/interviews/interview.ts`).

| Field | Type | Notes |
|---|---|---|
| `id` | string | `"1"` to `"25"` in the seed; unique by construction |
| `role` | string | Cycles through 5 roles in the seed |
| `type` | `technical` / `behavioral` / `system-design` | |
| `difficulty` | `easy` / `medium` / `hard` | |
| `status` | `in_progress` / `completed` | |
| `score` | number or `null` | `null` for in-progress records in the seed |
| `createdAt` | string `YYYY-MM-DD` | Date only, no time. In the seed each record has a different date |

- **Relationships:** none. No users, questions, answers or evaluations exist as data.
- **Constraints:** none enforced at runtime. Only the TypeScript types restrict values, and no code writes interviews.
- **Indexes:** none. `findById` is a linear `Array.find`; `findPage` is an `Array.slice`.

### 6.3 Important Queries (Implemented)

| Repository method | Behavior today | Used by |
|---|---|---|
| `findPage(offset, limit)` | `interviews.slice(offset, offset + limit)` plus `total = interviews.length`. No sort is applied; "newest first" holds because the seed is generated in that order | `GET /api/interviews` |
| `findById(id)` | `interviews.find((i) => i.id === id)` | `GET /api/interviews/:id` |

### 6.4 Proposed PostgreSQL Design (not implemented)

Derived directly from the `Interview` type. One table only; other tables from the project brief (users, resumes, questions, answers, evaluations, documents) are not designed here and should be added when their features are built.

```sql
CREATE TABLE interviews (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  role        text        NOT NULL,
  type        text        NOT NULL CHECK (type IN ('technical', 'behavioral', 'system-design')),
  difficulty  text        NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')),
  status      text        NOT NULL CHECK (status IN ('in_progress', 'completed')),
  score       smallint,
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- Candidate index (to be kept or dropped based on EXPLAIN results, see sections 8 and 11):
CREATE INDEX interviews_created_at_id_idx ON interviews (created_at DESC, id DESC);
```

Design notes and open decisions:

- **Primary key** gives an index for `findById` automatically.
- **`created_at` as `timestamptz`**: the API currently returns a date-only string. A real table will hold many rows per day, so ordering by `created_at` alone would be ambiguous. `id` is added as a tie-breaker so page contents are deterministic.
- **`id` type**: the API returns ids as strings. A numeric database id would be converted to a string in the repository (an open decision).
- **`score` range**: no range constraint is proposed because the code defines none. The report page displays scores out of 100, so a `CHECK` could be added if that is confirmed.
- **Ownership**: there is no `user_id` because there are no users yet. Once authentication exists, the list becomes per-user and the candidate index would change to `(user_id, created_at DESC, id DESC)`.

**Proposed queries**, one for each repository method:

```sql
-- findPage: the rows
SELECT id, role, type, difficulty, status, score, created_at
FROM interviews
ORDER BY created_at DESC, id DESC
LIMIT $1 OFFSET $2;

-- findPage: the total
SELECT count(*) FROM interviews;

-- findById
SELECT id, role, type, difficulty, status, score, created_at
FROM interviews WHERE id = $1;
```

## 7. Pagination

### 7.1 How it works today (Implemented)

Offset pagination, in three places:

1. **Validation** (`PaginationQueryDto`): `page` is an integer of at least 1 (default 1); `limit` is an integer from 1 to 50 (default 10).
2. **Service** (`InterviewsService.list`): `offset = (page - 1) * limit`, then `repository.findPage(offset, limit)`, then `totalPages = Math.ceil(total / limit)`.
3. **Frontend** (`/dashboard`): reads `?page=` (falls back to 1), calls `list({ page })`. The HTTP service sends `?page={n}&limit=10`. The `Pagination` component shows "Page n of N" and disables Previous on the first page and Next on the last. It is hidden when there is one page or none.

### 7.2 Example

With the 25 seeded records and `limit=10` (newest first, ids 1 to 25):

| Request | offset | Rows returned | `meta` |
|---|---|---|---|
| `GET /api/interviews?page=1&limit=10` | 0 | ids 1 to 10 | `{ page: 1, limit: 10, total: 25, totalPages: 3 }` |
| `GET /api/interviews?page=2&limit=10` | 10 | ids 11 to 20 (`createdAt` 2026-09-18 down to 2026-09-09) | `{ page: 2, limit: 10, total: 25, totalPages: 3 }` |
| `GET /api/interviews?page=3&limit=10` | 20 | ids 21 to 25 | `{ page: 3, limit: 10, total: 25, totalPages: 3 }` |
| `GET /api/interviews?page=4&limit=10` | 30 | none (`data: []`) | `{ page: 4, limit: 10, total: 25, totalPages: 3 }` |
| `GET /api/interviews?limit=51` | n/a | validation error | `400` |

The first four rows follow the service and seed code and were checked against a running server (section 10.2); the validation error is shown there too. The unit tests cover page 1 with metadata, a partial last page, and an out-of-range page.

Notes:

- Mock mode (no `NEXT_PUBLIC_API_URL`) does not paginate: the mock returns its 3 interviews as one page.
- The dashboard UI cannot change `limit`.
- Zero records would give `totalPages: 0`; the pagination bar is then hidden.
- Ordering depends on the seed. A database version must order explicitly (section 6.4).

> **Learning note: offset versus cursor.** Offset pagination (`page`, `limit`) is what the dashboard needs for "Page n of N", and it is what is implemented. Its known weakness is that a database must walk past all skipped rows. Section 11.7 describes the cursor alternative; neither approach has been measured in this project.

## 8. Indexing

### 8.1 Current State (Implemented)

No indexes exist, because there is no database. `findById` is a linear `Array.find` and `findPage` is an `Array.slice` over a 25-element array. Nothing about indexing has been measured.

### 8.2 Why Indexes Matter for This Query

The list query sorts by newest first and returns one page. Without a suitable index, a database must sort every row before it can return the first ten. An index stored in the same order as the `ORDER BY` lets the database read rows in order and stop early. This is general database behavior and is the hypothesis the experiment in section 11 is designed to test, not a result.

### 8.3 Proposed Indexes (not implemented)

| Index | Serves | Why | Trade-off |
|---|---|---|---|
| Primary key on `id` | `findById` | Created automatically with the primary key | None worth noting |
| `(created_at DESC, id DESC)` | The paginated list | Matches the `ORDER BY`; `id` breaks ties between rows with the same timestamp so pages are deterministic | Uses storage and slows inserts. Keep it only if `EXPLAIN` shows the planner uses it and it helps |
| `(user_id, created_at DESC, id DESC)` | The per-user list, once users exist | Replaces the index above when the list is filtered by owner | Depends on authentication, which does not exist yet |

Deliberately **not** proposed: indexes on `role`, `type`, `difficulty` or `status`. No endpoint filters by them, so an index would cost writes for no benefit (YAGNI).

### 8.4 How an Index Decision Should Be Made

1. Load realistic data and run `ANALYZE`.
2. Run the query under `EXPLAIN (ANALYZE, BUFFERS)` with and without the index (procedure in section 11.3).
3. Keep the index only if the plan changes to use it and the measured time or buffer count improves. On very small tables PostgreSQL often prefers a sequential scan even when an index exists; that outcome is itself a valid finding.

> **Learning note.** An index is a trade: faster reads for slower writes and extra storage. The evidence is the query plan, not intuition.

## 9. External APIs

**Status: no external API is called by this codebase.** The only network call in the source is the frontend's `fetch` to its own backend (`http-interview-service.ts`). No LLM, speech, embedding or observability service is integrated, and no secrets exist in the repository.

The four services below are the only external APIs named in the project brief. All are **Planned**. Their endpoints and authentication were checked against public documentation and documentation summaries during October 2026; confirm against each provider's official docs before implementing, since these APIs change.

The brief also names Faster-Whisper (speech-to-text), Piper or Coqui (text-to-speech) and the all-MiniLM-L6-v2 embedding model. Those are libraries or models run by this project, not network APIs, so they are not listed. I did not find a fifth external API in the code or the brief, and this README does not invent one.

| # | API | Role | Base endpoint | Auth | Status |
|---|---|---|---|---|---|
| 1 | Ollama | Local LLM (first provider) | `http://localhost:11434/api` | None (local) | Planned |
| 2 | Groq | Hosted LLM (later provider) | `https://api.groq.com/openai/v1` | Bearer API key | Planned |
| 3 | Hugging Face Inference Providers | Hosted LLM (later provider) | `https://router.huggingface.co/v1` | Bearer HF token | Planned |
| 4 | Langfuse | LLM observability | `https://cloud.langfuse.com/api/public` (region-specific, or self-hosted) | Basic auth with public and secret key | Planned |

### 9.1 Shared Rules (planned)

- **One seam.** The backend will call LLMs through a single provider interface (the same pattern as `InterviewRepository`), so Ollama, Groq and Hugging Face are interchangeable. The `fetch` calls happen on the server only.
- **Secrets.** Keys live in environment variables, never in code, `.env.example` values, logs or the frontend. `.env` and `.env.local` are already in `.gitignore`. Never use the `NEXT_PUBLIC_` prefix for a secret, because those values are shipped to the browser. Suggested variable names (not yet present in any file): `OLLAMA_BASE_URL`, `GROQ_API_KEY`, `HF_TOKEN`, `LANGFUSE_PUBLIC_KEY`, `LANGFUSE_SECRET_KEY`, `LANGFUSE_HOST`. Commit only names with empty values.
- **Error handling policy.** Set a timeout on every call; retry only on 429 and 5xx with backoff, honoring `retry-after` when present; do not retry other 4xx; map provider errors to the project's own error type so the API never exposes provider details; do not log prompts that contain resume content.

### 9.2 Ollama

- **Purpose:** run open-source models locally; the first LLM provider.
- **Endpoint:** `http://localhost:11434/api/chat` (default address; configurable). `GET /api/tags` lists installed models.
- **Method:** `POST` (`GET` for `/api/tags`).
- **Parameters:** JSON body with `model`, `messages` (array of `{ role, content }`), `stream` (responses stream as newline-delimited JSON unless set to `false`) and optional `options` (for example temperature).
- **Response:** non-streaming returns one JSON object with `message` (`role`, `content`), `done`, `done_reason` and token counts such as `eval_count`. Streaming returns a series of JSON lines ending with a `done: true` object.
- **Authentication:** none by default for a local server.
- **Error handling:** non-2xx HTTP responses with an error message in the body (for example for an unknown model); if the server is not running the call fails at connection time. Planned: timeout, map both cases to an internal "LLM unavailable" error.
- **Where used:** planned LLM provider behind the Interview Engine (question generation, follow-ups, answer evaluation). Not in code.

### 9.3 Groq

- **Purpose:** hosted LLM inference through an OpenAI-compatible API; a later alternative provider.
- **Endpoint:** `https://api.groq.com/openai/v1/chat/completions`. `GET /openai/v1/models` lists models.
- **Method:** `POST` (`GET` for models).
- **Parameters:** OpenAI-style JSON body: `model`, `messages`, optional `stream`, `temperature`, `max_tokens`.
- **Response:** OpenAI-style JSON with `choices[].message.content` and token `usage`.
- **Authentication:** `Authorization: Bearer <GROQ_API_KEY>`.
- **Error handling:** `401` for an invalid key; `429` when requests-per-minute or tokens-per-minute limits are exceeded (the response carries `retry-after` and rate-limit headers); `5xx` for provider problems. Planned: follow the shared retry policy.
- **Where used:** planned second implementation of the LLM provider interface. Not in code.

### 9.4 Hugging Face Inference Providers

- **Purpose:** hosted open-model inference through a single router; a later alternative provider.
- **Endpoint:** `https://router.huggingface.co/v1/chat/completions`. `GET https://router.huggingface.co/v1/models` lists models.
- **Method:** `POST` (`GET` for models).
- **Parameters:** OpenAI-style JSON body (`model`, `messages`, optional `stream` and generation settings). A suffix on the model id such as `:fastest` or `:cheapest` selects the backend provider.
- **Response:** OpenAI-style chat-completion JSON.
- **Authentication:** `Authorization: Bearer <HF_TOKEN>`, using a fine-grained token with the "Make calls to Inference Providers" permission.
- **Error handling:** standard HTTP status codes. Specific error bodies were not verified for this README; check the provider documentation when implementing. Planned: follow the shared retry policy.
- **Where used:** planned third implementation of the LLM provider interface. Not in code.

### 9.5 Langfuse

- **Purpose:** observe LLM calls (traces, latency, token usage, failures). The brief says to add it only after the basic AI flow works.
- **Endpoint:** trace ingestion at `https://<langfuse-host>/api/public/otel/v1/traces` (OpenTelemetry over HTTP). Read APIs live under `https://<langfuse-host>/api/public` (for example `GET /api/public/v2/observations`). The older ingestion API is documented as deprecated, so new work should use the OpenTelemetry endpoint.
- **Method:** `POST` for trace ingestion; `GET` for reads.
- **Parameters:** ingestion takes an OTLP/HTTP trace payload (normally produced by an OpenTelemetry exporter or the Langfuse SDK, not hand-written); read endpoints take filter query parameters.
- **Response:** standard OTLP export response for ingestion; JSON for read endpoints.
- **Authentication:** HTTP Basic, with the public key as the username and the secret key as the password. A bearer token is rejected with `401`.
- **Error handling:** `401` for bad credentials. Planned: tracing must never break an interview, so export failures are caught and logged without failing the request.
- **Where used:** planned wrapper around every LLM provider call. Not in code.

## 10. Testing

Test status: the backend has 5 unit tests (service layer), all passing. The frontend has no tests. API behavior was verified manually with `curl` (section 10.2). Nothing else is automated.

### 10.1 Automated Tests

```bash
cd backend
npm test             # jest
```

Verified result: 1 test suite, 5 tests, all passed. The frontend has no test script and no tests. There are no end-to-end or coverage scripts, and the frontend `lint` script is unusable (section 13.6).

**Automated** (`backend/src/interviews/interviews.service.spec.ts`, all passing):

| Test | What it protects |
|---|---|
| returns the first page with metadata | Offset and `meta` arithmetic (`totalPages` 3 for 25 records at limit 10) |
| returns a partial last page | The final page has 5 items |
| returns empty data beyond the last page | Out-of-range pages are not errors |
| orders newest first | Ordering of the seed data |
| throws NotFound for an unknown id | The 404 path |

### 10.2 API Testing

Start the backend (`npm run build`, then `npm run start`), and in another terminal run the commands below. All results were observed on a running server.

| Command | Expected result |
|---|---|
| `curl -i http://localhost:4000/api/interviews` | `200`; `data` holds 10 interviews; `meta` is `{ page: 1, limit: 10, total: 25, totalPages: 3 }` |
| `curl "http://localhost:4000/api/interviews?page=1&limit=2"` | `200`; ids `1` and `2`; `meta.totalPages` is `13` (matches the example in section 5.1) |
| `curl "http://localhost:4000/api/interviews?page=3&limit=10"` | `200`; 5 interviews |
| `curl "http://localhost:4000/api/interviews?page=4&limit=10"` | `200`; `data: []`; `meta.totalPages` still `3` |
| `curl "http://localhost:4000/api/interviews?limit=51"` | `400`; message `limit must not be greater than 50` |
| `curl "http://localhost:4000/api/interviews?page=0"` | `400`; message `page must not be less than 1` |
| `curl "http://localhost:4000/api/interviews?page=abc"` | `400`; messages `page must not be less than 1` and `page must be an integer number` |
| `curl -i "http://localhost:4000/api/interviews?status=completed"` | `200`; the unknown parameter is ignored |
| `curl http://localhost:4000/api/interviews/2` | `200`; the interview with id `2` |
| `curl http://localhost:4000/api/interviews/999` | `404`; message `Interview 999 not found` |
| `curl http://localhost:4000/interviews` | `404`; `Cannot GET /interviews` (the `/api` prefix is required) |

CORS: with `-H "Origin: http://localhost:3000"` the response includes `Access-Control-Allow-Origin: http://localhost:3000`. The server returns the configured origin even when the request comes from a different origin; the browser is what blocks the mismatch, so `curl` cannot demonstrate a CORS rejection.

**Frontend against the API.** With the backend running and `NEXT_PUBLIC_API_URL` set, verified results:

- `/dashboard` shows "Page 1 of 3"; `/dashboard?page=3` shows "Page 3 of 3"; `/dashboard?page=9` shows an empty list with "Page 9 of 3".
- `/interviews/2` shows "Frontend Engineer interview"; `/interviews/999` returns `404`.
- `/`, `/login`, `/signup`, `/interviews/new` and `/interviews/2/results` return `200`.
- In API mode the requests come from the Next.js server, not the browser, so they do not appear in the browser's Network tab. Errors appear in the terminal running Next.js.

### 10.3 Manual Checks and Coverage Gaps

**Manual checklist.** The API items were verified with `curl` (section 10.2). The UI items have not yet been performed in a browser:

- Pagination boundaries: page 1 has Previous disabled; the last page has Next disabled; one page or none hides the bar.
- Validation: `page` below 1, `limit` above 50, and non-numeric values return `400`.
- Dashboard links: "Resume" opens `/interviews/[id]`; "View report" opens `/interviews/[id]/results`.
- Interview room: "Submit answer" stays disabled until text is entered; after question 3 the completion card appears.
- Backend down: with the backend stopped, the dashboard fails (see section 13.8), while `/`, `/login` and `/interviews/new` keep working.

**Not covered by any test:** the controller, DTO validation, HTTP responses, CORS, and everything in the frontend.

> **Learning note.** The service test builds `new InterviewsService(new InMemoryInterviewRepository())` by hand. That works only because dependencies arrive through the constructor, which is the practical benefit of dependency injection.

## 11. Scalability

**Experiment: 100 → 1,000 → 5,000 records.**

**Status: planned, not run. No measurements exist, and none are reported here.** This section is the experiment design. The results table at the end stays empty until the experiment is executed.

### 11.1 Goal

Learn how the paginated list query behaves as the `interviews` table grows from 100 to 1,000 to 5,000 rows, how to read the evidence (`EXPLAIN` / `EXPLAIN ANALYZE`), and where offset pagination begins to cost more. This requires the PostgreSQL work from section 6.4 first.

### 11.2 Setup

- Table and optional index from section 6.4.
- Record the environment with every run: PostgreSQL version, CPU/RAM, local or container, default or changed settings. Run the database and the load script on the same machine.
- Load data with `generate_series`, mirroring the seed logic:

```sql
-- psql: \set n 5000
INSERT INTO interviews (role, type, difficulty, status, score, created_at)
SELECT (ARRAY['Backend Engineer','Frontend Engineer','Full-Stack Engineer','Data Engineer','DevOps Engineer'])[1 + g % 5],
       (ARRAY['technical','behavioral','system-design'])[1 + g % 3],
       (ARRAY['easy','medium','hard'])[1 + g % 3],
       CASE WHEN g % 3 = 0 THEN 'in_progress' ELSE 'completed' END,
       CASE WHEN g % 3 = 0 THEN NULL ELSE 50 + (g * 7) % 50 END,
       now() - (g || ' hours')::interval
FROM generate_series(1, :n) AS g;
ANALYZE interviews;
```

- Also run a variant where many rows share the same `created_at` (for example truncate to the day), because real data will have ties and the tie-breaker matters.

### 11.3 Procedure

For each size N in 100, 1,000, 5,000, and for each of two variants (**A:** primary key only; **B:** primary key plus the composite index):

1. Truncate, load N rows, run `ANALYZE`.
2. Run the page query at three offsets: first page (0), middle (about N/2) and last page (N − 10), with `LIMIT 10`.
3. Run the count query and the by-id query.
4. For each, run a warm-up, then repeat several times and record the median. Decide the repeat count before starting and record it.

```sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, role, type, difficulty, status, score, created_at
FROM interviews
ORDER BY created_at DESC, id DESC
LIMIT 10 OFFSET 2500;
```

### 11.4 What to Read in the Output

| Item in `EXPLAIN (ANALYZE, BUFFERS)` | Why it matters |
|---|---|
| Node type: `Seq Scan` + `Sort`, or `Index Scan` | Shows whether the index is used and whether a sort is needed |
| `actual time`, `Execution Time` | Measured cost (as opposed to the planner's estimate) |
| `rows` returned by the scan node versus rows returned by the `Limit` node | With OFFSET, the scan must produce `offset + limit` rows even though only `limit` are returned |
| `Buffers: shared hit/read` | How much data was touched, and whether it came from cache |
| Estimated versus actual rows | Large mismatches suggest stale statistics (run `ANALYZE`) |

`EXPLAIN` alone shows the plan and estimates without running the query; `EXPLAIN ANALYZE` runs it, so use a transaction and roll back for any statement that modifies data.

### 11.5 Concepts Being Tested

- **Indexing.** See section 8. Whether the planner uses the proposed index is a measured outcome, not an assumption.
- **OFFSET.** The database cannot jump to row `offset`; it produces and discards that many rows first, so the work for a page grows with the page number. The last-page query at each N exposes this.
- **`count(*)`.** The total used for "Page n of N" needs a count on every list request; PostgreSQL must scan the table or an index to count.
- **Hypothesis to confirm, not a result:** at 100 to 5,000 rows all three queries may all take so little time in absolute terms that differences between variants are hard to see. If so, that is itself the finding.

### 11.6 Limitations

- 5,000 rows is far smaller than the 1,000,000-record scenario this project wants to understand. These results cannot be extrapolated to that size.
- A single machine and a single sequential client: no concurrent load, no network latency, no connection pooling.
- Results depend on cache state and hardware, so they are comparable only with one another.
- Synthetic data has a uniform distribution; real data will not.
- The experiment covers the list query only, not writes or the per-user query that authentication will introduce.
- If the experiment is later scaled up, state the actual row count; do not describe a 5,000-row result as evidence for 1 million rows.

### 11.7 Future: Cursor (Keyset) Pagination (not implemented)

Instead of an offset, the client sends the position of the last row it received:

```sql
SELECT id, role, type, difficulty, status, score, created_at
FROM interviews
WHERE (created_at, id) < ($1, $2)
ORDER BY created_at DESC, id DESC
LIMIT 11;   -- one extra row tells us whether another page exists
```

- **Benefit:** with the composite index, the database starts at the cursor position, so the cost of a page should not grow with how deep it is (a general property of keyset pagination, not measured here). It also does not skip or repeat rows when new records are inserted while the user is paging.
- **Trade-offs:** no direct jump to page N; "Page n of N" disappears unless a separate count is kept; the ordering must be total and fixed (hence the `id` tie-breaker), and each new sort order needs its own index.
- **Changes it would require:** a `cursor` parameter and a `nextCursor` / `hasMore` response shape in the backend; the dashboard's `Pagination` component moving from page numbers to Previous/Next or "Load more".
- **When to adopt:** decide after the experiment, using a latency target set before measuring. Until then, offset pagination remains the implementation.

### 11.8 Results (to be filled in after running)

| N | Variant | Offset | Plan node | Execution time (ms) | Buffers | Notes |
|---|---|---|---|---|---|---|
| 100 | A / B | 0 / mid / last | not measured | not measured | not measured | |
| 1,000 | A / B | 0 / mid / last | not measured | not measured | not measured | |
| 5,000 | A / B | 0 / mid / last | not measured | not measured | not measured | |

> **Learning note.** The point of this experiment is the method: state a hypothesis, load data, read the query plan, record the numbers, and say what the numbers do not show. A result at 5,000 rows must never be presented as evidence about 1,000,000 rows.

## 12. Design Principles

What the code actually supports, and where the evidence is thin.

| Principle | Evidence in the code | Limits |
|---|---|---|
| **Separation of Concerns** | Controller (routing), service (pagination and not-found logic), repository (data access), DTO (input rules) and `main.ts` (bootstrap) are separate. The controller contains no logic | Clearly visible |
| **Single Responsibility** | Each class has one job: `InterviewsController`, `InterviewsService`, `InMemoryInterviewRepository`, `PaginationQueryDto` | Visible |
| **Dependency Inversion** | `InterviewsService` imports and depends on the `InterviewRepository` abstraction. Only `interviews.module.ts` references the concrete class | Visible |
| **Dependency Injection** | Constructor injection in controller and service; provider binding in `InterviewsModule`; the unit test supplies dependencies by hand | Visible |
| **Open/Closed** | A new storage can be added as a new class plus a one-line provider change, without editing the service | Structurally supported, but not demonstrated: only one implementation exists |
| **Liskov Substitution** | `InMemoryInterviewRepository` implements the full abstract contract | Not demonstrated: with one implementation, nothing is substituted yet |
| **Interface Segregation** | The repository contract has two methods | Weak evidence: it is small, but there is only one consumer |
| **DRY** | Pagination validation and response shaping are defined once in `common/pagination/`; the seed uses a loop, not repeated literals | Partial: reuse is available but has one user. The `Interview`, `PageMeta` and `Paginated` types are duplicated between `backend` and `frontend` |
| **KISS** | No ORM, config module, custom filters, logging, auth or extra endpoints. Few files; `main.ts` is 13 lines | Visible, though the layering is more structure than an in-memory list strictly needs |
| **YAGNI** | No write endpoints, filters, sorting, database code or caching | Mixed: the abstract repository and the `common/pagination` folder were created before a second use exists |

The unit tests (`interviews.service.spec.ts`: first page and metadata, partial last page, empty page beyond the end, newest-first order, 404 for unknown id) cover only the service. Nothing tests the controller, the DTO validation or the HTTP responses.

## 13. Setup and Developer Guide

Commands in this section come from the `scripts` in `backend/package.json` and `frontend/package.json`. Where a result is stated as **verified**, it was observed on 2026-10-03 by running the command in a clean copy of the repository (Node.js v22.22.2, npm 10.9.7, Linux). Anything marked **not run** was not executed.

### 13.1 Prerequisites

| Requirement | Notes |
|---|---|
| Node.js and npm | Next.js 14 requires Node.js 18.17 or later. The project declares no `engines` field and no `.nvmrc`. Verified with Node.js v22.22.2 |
| `curl` | Only for the API checks in section 10.2 |
| Docker, PostgreSQL | **Not needed.** The project does not use them yet |

The repository root has no `package.json`. The two apps are installed and run separately.

### 13.2 Installation

```bash
cd backend && npm install
cd ../frontend && npm install
```

Verified: both installs complete without errors. No `package-lock.json` is committed, so the first install creates one in each folder; commit them. Runtime dependencies are pinned to exact versions in `package.json`.

### 13.3 Environment Variables

| Variable | App | Default | Purpose |
|---|---|---|---|
| `PORT` | backend | `4000` | Port the API listens on |
| `FRONTEND_ORIGIN` | backend | `http://localhost:3000` | Single origin allowed by CORS |
| `NEXT_PUBLIC_API_URL` | frontend | unset | When set, the dashboard and room load interviews from this API. When unset, the frontend uses built-in mock data |

- **Backend:** the values are read from `process.env`, and **`.env` files are not loaded**. No dotenv or config package is installed. Verified: a `backend/.env` containing `PORT=4200` was ignored and the server stayed on 4000. Set variables in the shell:

  ```bash
  PORT=4100 npm run start
  ```

  `backend/.env.example` only documents the names and defaults. Windows shells use a different syntax for setting variables (not tested).
- **Frontend:** Next.js reads `frontend/.env.local` automatically. Create it from the example:

  ```bash
  cd frontend && cp .env.example .env.local
  ```

  `NEXT_PUBLIC_*` values are embedded when the app starts or builds. Verified: a production build made with the variable set called the API. Restart `npm run dev`, or rebuild, after changing it.
- No secrets are required by any current feature. Never put secrets in a `NEXT_PUBLIC_` variable.

### 13.4 Database Setup

**Not applicable.** There is no database layer; the backend serves 25 generated records from memory. The proposed PostgreSQL schema is in section 6.4 and is not part of any runnable setup.

### 13.5 Docker Setup

**Not used.** The repository contains no `Dockerfile`, `docker-compose` file or `.dockerignore`.

### 13.6 Run the Frontend

```bash
cd frontend
npm run dev      # next dev, http://localhost:3000
npm run build    # next build (also type-checks)
npm run start    # next start (requires a prior build)
```

| Command | Result |
|---|---|
| `npm run build` | Verified in mock mode and in API mode: succeeds, 8 route entries generated, including `/_not-found`, type check passes |
| `npm run start` | Verified after a build: serves on port 3000 |
| `npm run dev` | Not run |
| `npm run lint` | **Does not work yet.** Verified: it starts an interactive prompt asking how to configure ESLint, because the project has no ESLint configuration or dependency |

**Mock mode** (default): run `npm run dev` with no `.env.local`. The dashboard shows 3 sample interviews on a single page.

**API mode**: start the backend first (section 13.7), then create `frontend/.env.local` with `NEXT_PUBLIC_API_URL=http://localhost:4000/api` and start the frontend. Only the interview list and single-interview lookup use the API. Setup, questions and the report remain mock data.

### 13.7 Run the Backend

```bash
cd backend
npm run build        # nest build, outputs to dist/
npm run start        # node dist/main (requires a prior build)
npm run start:dev    # nest start --watch
```

| Command | Result |
|---|---|
| `npm run build` | Verified: succeeds |
| `npm run start` | Verified: logs `Mapped {/api/interviews, GET} route` and `Mapped {/api/interviews/:id, GET} route`, then serves on port 4000 |
| `npm run start:dev` | Not run |

Tests are covered in section 10.

### 13.8 Common Errors

| Symptom | Cause | Fix | Reproduced |
|---|---|---|---|
| `Error: listen EADDRINUSE: address already in use 0.0.0.0:4000` when starting the backend | Another process already uses the port | Stop it, or `PORT=4100 npm run start`. If you change the port, update `NEXT_PUBLIC_API_URL` to match | Yes (and `PORT=4100` served requests) |
| `/dashboard` returns `500`; the Next.js terminal shows `TypeError: fetch failed` with `ECONNREFUSED 127.0.0.1:4000` | `NEXT_PUBLIC_API_URL` is set but the backend is not running or the URL is wrong | Start the backend, or remove the variable to use mock mode | Yes. Other pages still returned `200` |
| `400` with `limit must not be greater than 50` (or a `page` message) | Query parameter outside the allowed range | Use `page >= 1` and `1 <= limit <= 50` | Yes |
| `404` with `Cannot GET /interviews` | Missing `/api` prefix | Call `/api/interviews` | Yes |
| `404` with `Interview 999 not found` | No interview has that id (valid ids are `1` to `25`) | Use an existing id | Yes |
| `npm run lint` shows a configuration prompt | The project has no ESLint setup | Choose Cancel; linting must be set up before it can be used | Yes |
| Backend ignores values in `.env` | `.env` files are not loaded | Set variables in the shell (section 13.3) | Yes |
| Dashboard shows only 3 interviews and no pagination | Mock mode: `NEXT_PUBLIC_API_URL` was not set when the app started or was built | Set it, then restart `npm run dev` or rebuild | Not run (follows from the code) |
| `Cannot find module '.../dist/main'` on `npm run start` | The backend was not built | Run `npm run build` first | Not run (follows from the script) |
| `nest: command not found` or `jest: not found` | Dependencies not installed | Run `npm install` in that folder | Not run |
| Browser CORS error | A browser calls the API from an origin other than `FRONTEND_ORIGIN` | Set `FRONTEND_ORIGIN` to the page's origin. No browser-side API calls exist yet, so this is not expected today | Not run |

### 13.9 Debugging Steps

1. **Is the backend up?** Run `curl -i http://localhost:4000/api/interviews`. A connection error means it is not running. The startup log should list the two `Mapped ... GET` routes.
2. **Port conflict?** Look for `EADDRINUSE` in the backend output.
3. **Which mode is the frontend in?** If `/dashboard` shows 3 interviews and no "Page n of N" bar, it is in mock mode. Check `frontend/.env.local` and restart.
4. **Where did the error happen?** In API mode, failed requests show in the terminal running Next.js (`fetch failed`, `ECONNREFUSED`), not in the browser console.
5. **Read the status and body.** Use `curl -i`; validation and not-found errors return a JSON body with `message`, `error` and `statusCode`.
6. **Isolate the logic.** Run `npm test` in `backend/`. If the 5 tests pass but the endpoint is wrong, look at the controller, DTO or `main.ts`.
7. **Find type errors.** `npm run build` in either app runs the TypeScript compiler.
8. **Reset.** Delete `node_modules` and `dist` (or `.next`) in the affected app and repeat the install and build.

### 13.10 What Was and Was Not Verified

Verified (2026-10-03, scratch copy of the repository): both `npm install` runs; backend `build`, `start` and `test`; all API requests in section 10.2; frontend `build` in mock mode and API mode; frontend `start` with page requests against the running backend; the failure cases in section 13.8 marked "Yes".

Not run: `npm run dev`, `npm run start:dev`, mock-mode runtime (only its build), any browser-based check, Windows and macOS, and the manual UI checks in section 10.3. The verification was done on a copy of the repository. `node_modules` is not part of the repository (it is listed in `.gitignore`).

## 14. Current Status and Known Issues

**Phase:** the frontend is a complete mock-data UI. The backend API (Phase 2) is implemented over in-memory data and works. There is no database yet.

**Verification state** (2026-10-03, run in a clean copy of the repository; details in section 13.10):

- Both apps install, build and start. Backend `build`, `start` and `test` succeed, and all 5 unit tests pass.
- The two API endpoints behave as documented in section 5, including the 400 and 404 cases.
- With `NEXT_PUBLIC_API_URL` set, the frontend shows live paginated data (Page 1 of 3, Page 3 of 3).
- Not verified: `npm run dev`, `npm run start:dev`, mock-mode runtime, any browser interaction.
- **No performance measurement of any kind has been made.** Section 11 is a plan.

**Known issues found in the code:**

- `frontend/src/lib/types.ts` declares `PageMeta` and `ListParams` twice and defines both `Paginated` and `Page`; `Page` is unused. The build still succeeds.
- `ListParams` has a `status` filter that nothing uses; the backend ignores unknown parameters.
- The mock service's `list()` ignores `page` and `limit` and returns all three sample interviews as one page.
- `npm run lint` is unusable: no ESLint configuration exists.
- Backend `.env` files are not loaded; `PORT` and `FRONTEND_ORIGIN` must be set in the shell.
- No `package-lock.json` is committed.
- In API mode the dashboard returns a `500` when the backend is unreachable.
- The setup form always redirects to `/interviews/1`, and the report page shows the same sample report for every id.
- The auth forms do nothing on submit.

## 15. Future Roadmap

Everything here is **Planned** and not implemented. The phases follow the project brief; the first row lists clean-up of the known issues above.

| Step | Goal | Notes |
|---|---|---|
| Clean-up | Fix the duplicated frontend types, make the mock honor pagination, add ESLint, commit lockfiles, add an error page for failed API calls, add controller and validation tests | Small, and unblocks the rest |
| Phase 2, remainder | Replace the in-memory repository with PostgreSQL; run the experiment in section 11 and record real results | One provider line changes in `interviews.module.ts` if the repository contract holds |
| Phase 3 | Authentication, user accounts, protected routes, per-user interview lists | Changes the list index (section 8.3) |
| Phase 4 | Interview engine: LLM-generated questions, follow-ups, answer evaluation | Ollama first, behind a provider interface (section 9) |
| Phase 5 | RAG: resume and job-description upload, chunking, embeddings, pgvector retrieval | One RAG framework only |
| Phase 6 | Audio: speech-to-text and text-to-speech | Local libraries, not network APIs |
| Phase 7 | Real-time: WebSockets, streaming, session state, timeouts | |
| Phase 8 | Production engineering: caching, rate limiting, background jobs, logging, monitoring (including Langfuse) | Add each only when a measured need exists |

A modular monolith stays the default. Splitting into services is worth considering only when a part needs to scale or deploy independently, for example audio processing.
#   m o c k - i n t e r v i e w  
 