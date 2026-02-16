# Atomic Design Guidelines

This document defines how **Atomic Design** is applied in this project.
It is the **single source of truth** for component boundaries, responsibilities, and import rules.

All developers and agents (Developer, Architect, QA, UX) must follow these rules.

---

## What Atomic Design means *here*

Atomic Design is about **UI composition**, not business logic.

- Components describe **how things look and are composed**
- Business logic lives in **hooks, services, and pages**
- Each layer has **clear responsibilities and import boundaries**

---

## The Layers

### 1. Atoms
**What they are**
- Smallest UI building blocks
- Pure, reusable, presentational components

**Examples**
- Button
- Input
- Checkbox
- Icon
- Text / Heading

**Rules**
- ❌ No business logic
- ❌ No API calls
- ❌ No app-specific assumptions
- ❌ Must not import from any higher layer
- ✅ Accept data via props only
- ✅ Fully reusable across the app

---

### 2. Molecules
**What they are**
- Small combinations of atoms
- Still reusable, but slightly more opinionated

**Examples**
- LabeledInput (Label + Input + Error)
- SearchInput
- ButtonGroup

**Rules**
- ✅ Can import atoms
- ❌ Must not import organisms, templates, or pages
- ❌ No API calls
- ❌ No routing logic
- ⚠️ Minimal logic allowed (UI-only state like focus, open/close)

---

### 3. Organisms
**What they are**
- Larger, meaningful UI sections
- Often tied to a feature or domain concept

**Examples**
- Header
- Sidebar
- LoginForm
- FiltersPanel

**Rules**
- ✅ Can import atoms and molecules
- ⚠️ Can use custom hooks
- ❌ No direct API calls (use hooks/services)
- ❌ No routing side effects
- ❌ No global state definitions

---

### 4. Templates
**What they are**
- Page layouts
- Define *structure*, not content

**Examples**
- AuthLayout
- DashboardLayout
- TwoColumnLayout

**Rules**
- ✅ Can import atoms, molecules, organisms
- ❌ No business logic
- ❌ No API calls
- ❌ No feature-specific decisions
- ⚠️ Accept content via props / slots

---

### 5. Pages
**What they are**
- Route-level components
- Compose templates + organisms
- Connect UI to data and navigation

**Examples**
- LoginPage
- DashboardPage
- SettingsPage

**Rules**
- ✅ Can import everything
- ✅ Own data fetching and side effects
- ✅ Own routing and URL state
- ⚠️ Keep UI logic thin — push logic into hooks

---

## Import Rules (Critical)

| From ↓ / To → | atoms | molecules | organisms | templates | pages |
|--------------|-------|-----------|-----------|-----------|-------|
| atoms        | ✅    | ❌        | ❌        | ❌        | ❌    |
| molecules    | ✅    | ✅        | ❌        | ❌        | ❌    |
| organisms    | ✅    | ✅        | ✅        | ❌        | ❌    |
| templates    | ✅    | ✅        | ✅        | ✅        | ❌    |
| pages        | ✅    | ✅        | ✅        | ✅        | ✅    |

Violating these rules is a **bug**, not a preference.

---

## Decision Guide: Where does this component belong?

Ask these in order:

1. Is it a single UI primitive with no meaning on its own?
   → **Atom**

2. Is it a small reusable composition of atoms?
   → **Molecule**

3. Is it a meaningful section of the UI?
   → **Organism**

4. Is it only responsible for layout and structure?
   → **Template**

5. Is it tied to routing, data fetching, or a screen?
   → **Page**

If unsure → **start smaller**, promote later if needed.

---

## What does NOT belong in Atomic layers
- API calls
- Data fetching logic
- Global state definitions
- Complex business rules
- Feature orchestration

These belong in:
- `hooks/`
- `services/`
- `pages/`

---

## Enforcement
- Import boundaries should be enforced via ESLint.
- If a rule must be broken, it must be:
    1. Explicitly documented
    2. Approved by the Architect
    3. Temporary

---

End of document.
