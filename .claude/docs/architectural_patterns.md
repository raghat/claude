# Architectural Patterns

## 1. Template-Instance Data Model

Chores are **templates** with recurrence rules; calendar events are **instances** computed at render time. Only completions are stored individually.

- Template definition: `src/types/index.ts:10-22` (`Chore` + `RecurrenceRule`)
- Instance type: `src/types/index.ts:35-46` (`CalendarEvent`)
- Expansion logic: `src/lib/recurrence.ts:13-87` (`expandRecurrence()`)
- Join hook: `src/hooks/useCalendarEvents.ts:12-53`

**Why:** Avoids storing thousands of individual event records. A single chore with `frequency: 'daily'` generates events on-the-fly for the visible calendar range only.

## 2. Dual-Store State Management (Zustand + Persist)

Two independent Zustand stores with `persist` middleware for automatic localStorage sync:

- **ChoreStore** (`src/store/useChoreStore.ts`): chores[] + completions[], key `"office-chores-data"`
- **TeamStore** (`src/store/useTeamStore.ts`): members[], key `"office-chores-team"`

**Conventions:**
- Selector pattern for reads: `useStore((s) => s.property)` — enables granular re-renders
- Immutable spread for writes: `[...state.array, newItem]`
- Cross-store coordination: removing a team member calls `useChoreStore.unassignMember()` — see `src/components/team/TeamMemberList.tsx:24-27`

**Testing stores directly:** Use `.getState()` for assertions and `.setState()` for reset in `beforeEach` — see `src/__tests__/store.test.ts:7`

## 3. State Ownership: App as Orchestrator

`src/App.tsx` owns all UI state (view, date, dialogs, filters) while Zustand owns domain data. Child components receive callbacks — no child directly mutates parent state.

- View state (month/week toggle, current date): `src/App.tsx:33-34`
- Dialog state (open/close, which chore to edit): `src/App.tsx:37-40`
- Filter state (selected assignee IDs): `src/App.tsx:36`

**Exception:** Dialog components like `ChoreFormDialog` and `ChoreDetailDialog` call Zustand actions directly for domain mutations (add/update/delete/complete), then call `onOpenChange(false)` to close themselves.

## 4. shadcn/ui Component Pattern

UI primitives live in `src/components/ui/` and follow the shadcn/ui conventions:

- Built on Radix UI primitives for accessibility
- Styled with Tailwind via `cn()` utility (`src/lib/utils.ts:1-6`)
- Variants defined with `class-variance-authority` (CVA) — see `src/components/ui/button.tsx:8-30`
- All accept `className` prop for overrides via `cn(baseStyles, className)`

**Key primitives:** Button (6 variants × 4 sizes), Dialog, Select, Input, Label, Badge

## 5. Dialog Form Pattern

All dialogs follow the same structure:

```
Dialog (open/onOpenChange) → DialogContent → DialogHeader + form + DialogFooter
```

- Create/edit mode determined by presence of `editChore` prop — see `src/components/chores/ChoreFormDialog.tsx:39-55`
- Form fields use local `useState`, synced from prop via `useEffect([editChore, open])`
- On submit: call Zustand action → close dialog
- Detail dialogs dispatch multiple actions (complete, edit, delete) — see `src/components/chores/ChoreDetailDialog.tsx:41-56`

## 6. Controlled Sub-Selector Pattern

Domain-specific selectors (RecurrenceSelector, AssigneeSelector, ColorPicker) follow controlled component conventions:

- Props: `{ value: T, onChange: (v: T) => void }`
- Parent owns the state; selector renders and dispatches changes
- Examples: `src/components/chores/RecurrenceSelector.tsx`, `src/components/chores/AssigneeSelector.tsx`, `src/components/chores/ColorPicker.tsx`
- Conditional rendering based on value: weekly shows day-of-week toggles, monthly shows day-of-month input (`RecurrenceSelector.tsx:52-83`)

## 7. Referential Integrity via Convention

No foreign key enforcement — integrity is maintained by coordinated store actions:

- `Chore.assigneeId` → `TeamMember.id`: On member delete, `unassignMember(id)` nulls out all references (`src/store/useChoreStore.ts:62-67`)
- `ChoreCompletion.choreId` → `Chore.id`: On chore delete, completions are filtered out (`src/store/useChoreStore.ts:40-43`)
- Filter cleanup: removing a member also cleans them from active filters (`src/components/team/TeamMemberList.tsx:27`)

## 8. Responsive Layout Pattern

Two-column layout with mobile sidebar toggle:

- Sidebar: fixed on mobile (overlay + backdrop), static on desktop — `src/components/layout/Sidebar.tsx:18-24`
- Toggle: hamburger button in Toolbar visible only on mobile (`md:hidden`) — `src/components/layout/Toolbar.tsx:42-48`
- Breakpoint: `md` (768px) via Tailwind classes

## 9. Calendar Event Styling

Events use inline `style` for dynamic colors (from chore color field) and Tailwind classes for layout:

- Event style getter: `src/components/calendar/CalendarView.tsx:33-38` — sets `backgroundColor` and reduces `opacity` for completed events
- Custom event renderer: `src/components/calendar/ChoreEventComponent.tsx` — shows title, assignee initials badge, completion checkmark
- react-big-calendar CSS overrides: `src/index.css:65-102` — hides default toolbar, custom header/border styles
