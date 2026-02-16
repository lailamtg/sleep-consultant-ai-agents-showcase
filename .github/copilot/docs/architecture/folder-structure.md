# Folder Structure Guidelines

This document defines the **canonical folder structure** of the project and what belongs where.

The goal is:
- Predictability
- Scalability
- Clear ownership of logic vs UI

---

## Root `src/` Structure

src/
├─ components/
│ ├─ atoms/
│ ├─ molecules/
│ ├─ organisms/
│ └─ templates/
│
├─ pages/
│
├─ hooks/
│
├─ services/
│
├─ types/
│
├─ utils/
│
├─ styles/
│
├─ assets/
│
└─ main.tsx / App.tsx


---

## `components/`
**Purpose**
Reusable UI components following Atomic Design.

**Rules**
- No API calls
- No routing logic
- No global state
- Styling lives with the component or shared styles

Each component folder should usually contain:
ComponentName/
├─ ComponentName.tsx
├─ ComponentName.types.ts (if needed)
├─ ComponentName.test.tsx (if logic exists)
└─ index.ts


---

## `pages/`
**Purpose**
Route-level screens.

**Responsibilities**
- Data fetching
- URL/query params
- Navigation
- Connecting services + hooks to UI

**Rules**
- Pages compose templates and organisms
- Pages should stay thin
- Heavy logic must move to hooks

---

## `hooks/`
**Purpose**
Reusable business and UI logic.

**Examples**
- useAuth
- useUser
- useFilters
- useFetchSomething

**Rules**
- Can call services
- Can manage side effects
- Must not render JSX
- Must be testable

---

## `services/`
**Purpose**
All communication with external systems.

**Examples**
- API clients
- HTTP fetchers
- Adapters
- Mappers from API → domain models

**Rules**
- No React imports
- No UI logic
- Return typed data
- Errors handled consistently

---

## `types/`
**Purpose**
Shared TypeScript types used across layers.

**Rules**
- Only truly shared types belong here
- Avoid dumping ground
- Prefer local types when possible

---

## `utils/`
**Purpose**
Pure helper functions.

**Examples**
- date formatting
- calculations
- parsers
- validators

**Rules**
- No React
- No side effects
- Fully testable

---

## `styles/`
**Purpose**
Global styles, tokens, and theming.

**Examples**
- CSS variables
- Tailwind config helpers
- Global resets

**Rules**
- No component-specific styles here
- Components own their local styles

---

## `assets/`
**Purpose**
Static files.

**Examples**
- Images
- SVGs
- Fonts

---

## Import Direction (Summary)
- UI imports **downwards only**
- Logic flows **pages → hooks → services**
- Never the other way around

---

## When the structure feels limiting
If something doesn’t fit:
1. Stop and reassess responsibility
2. Check Atomic Design rules
3. Propose a change in docs before implementing

Architecture consistency > speed.

---

End of document.