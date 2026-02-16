# Sleep Consultant App --- MVP Definition

## Product Goal (MVP)

Provide a wake window recommendation based on: - Baby age - Last wake
time

No logging. No persistence. No charts. No accounts.

Just a focused, intelligent recommendation engine with clean
architecture.

------------------------------------------------------------------------

## First Vertical Slice

A complete, thin, end-to-end flow:

### 1. User Input

-   Baby age (in months)
-   Last wake time

### 2. Domain Logic

-   Apply the dynamic wake window rule
-   Calculate recommended next nap window
-   Include explanation text

### 3. API Layer

-   Frontend calls internal API
-   Keeps architecture clean and future-ready

### 4. UI Output

Display: - Recommended nap window (e.g., 12:45--13:15) - Short
explanation: \> "For a 6-month-old, the typical wake window is 2--2.5
hours."

Include: - Loading state - Error state - Empty state

------------------------------------------------------------------------


## Architecture Layer Breakdown

### UI Layer

-   Form component
-   Result card component

### Application Layer

-   RTK Query endpoint

### Domain Layer

-   `calculateWakeWindow(age, lastWakeTime)` pure function

### API Route

-   `/api/wake-window`

docs/architecture/adr/ADR-001-mvp-architecture.md