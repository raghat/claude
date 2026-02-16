# Office Chores Management App

A client-side chores management app for office teams. Users view chores on a calendar (month/week views), create recurring chores, assign them to team members, and track completions. All data persists in localStorage — no backend.

## Tech Stack

| Layer | Library | Notes |
|---|---|---|
| Framework | React 18 + TypeScript 5.6 | Vite 5 bundler |
| Calendar | react-big-calendar + date-fns 4 | Month/week views with custom event renderer |
| UI | shadcn/ui (local primitives) + Tailwind CSS 4 | Radix UI + CVA for variants |
| State | Zustand 5 with `persist` middleware | Two stores: chores + team, localStorage-backed |
| IDs | nanoid | Used in store actions for all entity IDs |
| Testing | Vitest 4 + jsdom | `npm test` runs all tests |

## Project Structure

```
src/
├── types/index.ts          # All TypeScript interfaces (single source of truth)
├── store/                  # Zustand stores (domain data + persistence)
│   ├── useChoreStore.ts    #   Chores + completions CRUD
│   └── useTeamStore.ts     #   Team member CRUD
├── lib/                    # Pure logic (no React)
│   ├── recurrence.ts       #   Expands chore templates into dated instances
│   └── utils.ts            #   cn(), color constants, getInitials()
├── hooks/
│   └── useCalendarEvents.ts  # Joins stores → CalendarEvent[] for visible range
├── components/
│   ├── ui/                 # shadcn/ui primitives (button, dialog, select, input, label, badge)
│   ├── layout/             # Layout, Sidebar, Toolbar
│   ├── calendar/           # CalendarView (rbc wrapper), ChoreEventComponent
│   ├── chores/             # ChoreFormDialog, ChoreDetailDialog, selectors
│   └── team/               # TeamMemberList, TeamMemberItem, AddTeamMemberForm
├── __tests__/              # Unit tests (recurrence logic + store CRUD)
├── App.tsx                 # Root: owns UI state, composes all views
├── main.tsx                # Entry point
└── index.css               # Tailwind config + react-big-calendar CSS overrides
```

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start dev server (Vite) |
| `npm run build` | Type-check (`tsc -b`) + production build |
| `npm test` | Run all Vitest tests (`vitest run`) |
| `npm run test:watch` | Run tests in watch mode |
| `npm run lint` | ESLint (TS + React hooks rules) |

## Key Data Model Concept

Chores are **templates** with recurrence rules. Calendar events are **computed at render time** by expanding recurrence into concrete dates for the visible range (`src/lib/recurrence.ts`). Only `ChoreCompletion` records are stored per-date. This avoids storing unbounded event data.

## Path Alias

`@/` maps to `src/` — configured in `tsconfig.json`, `tsconfig.app.json`, and `vite.config.ts`. Always use `@/` imports, never relative paths.

## localStorage Keys

- `office-chores-data` — chores + completions (useChoreStore)
- `office-chores-team` — team members (useTeamStore)

## Testing Conventions

- Store tests use `useStore.getState()` / `useStore.setState()` directly (no React rendering needed)
- Recurrence tests use a `makeChore()` factory helper for concise test setup
- Test files live in `src/__tests__/`

## Additional Documentation

Check these files when working in the relevant area:

- [Architectural Patterns](.claude/docs/architectural_patterns.md) — Zustand store patterns, template-instance model, dialog/form conventions, component composition patterns, referential integrity approach, responsive layout strategy
