# Sprint 0 --- Wake Window Recommendation (Vertical Slice)

## Sprint Goal

Deliver a fully functional, end-to-end wake window recommendation flow
based on age and last wake time, strictly following:

-   sleep-consultant-mvp.md
-   ADR-001 --- MVP Architecture
-   Atomic Design rules
-   Canonical folder structure

No persistence, no logging, no charts.

------------------------------------------------------------------------

## Task Breakdown

### 1. Define Shared Types (types/)

**Owner:** Omar (Dev)

**Goal:**\
Define TypeScript interfaces for API request/response and domain models.

**Acceptance Criteria:**\
Given the API contract and domain boundaries,\
When types are implemented,\
Then all layers (utils, services, hooks, UI) reuse these types without
duplication.

------------------------------------------------------------------------

### 2. Implement Wake Window Domain Logic + Unit Tests (utils/)

**Owner:** Omar (Dev)

**Goal:**\
Implement pure functions for: - Age → wake window lookup -
Recommendation calculation - Rounding policy - Explanation generation

Include unit tests for all pure functions.

**Acceptance Criteria:**\
Given valid age and last wake time,\
When the function is called,\
Then it returns min/max wake window, recommended start/end times, and
explanation text.

Given unsupported age range,\
When the function is called,\
Then a domain-level error is returned.

All logic must be deterministic and side-effect free.

------------------------------------------------------------------------

### 3. Create API Route Handler (pages/api/wake-window/recommendation)

**Owner:** Omar (Dev)

**Goal:**\
Implement POST endpoint validating input and returning domain results.

**Acceptance Criteria:**\
Given valid POST input,\
When endpoint is called,\
Then correct recommendation is returned.

Given invalid shape,\
Then 400 error is returned.

Given unsupported domain range,\
Then 422 error is returned.

No persistence or logging implemented.

------------------------------------------------------------------------

### 4. Build Service Layer (services/)

**Owner:** Omar (Dev)

**Goal:**\
Create service to call API endpoint and map DTOs to app types.

**Acceptance Criteria:**\
Given valid input,\
When service is called,\
Then it sends POST request, handles network/protocol errors,\
and returns typed data.

No React imports allowed.

------------------------------------------------------------------------

### 5. Develop Feature Hook (hooks/)

**Owner:** Omar (Dev)

**Goal:**\
Create useWakeWindowRecommendation hook.

**Responsibilities:** - Normalize input - Call service - Expose { data,
loading, error }

**Acceptance Criteria:**\
Given form input,\
When hook executes,\
Then it exposes proper lifecycle state and typed data.

------------------------------------------------------------------------

### 6A. Define UI Structure & UX States

**Owner:** Malika (UX)

**Goal:**\
Define: - Required atoms and molecules - Props contract for components -
Loading, error, empty states - Minimal UX structure

No implementation, design specification only.

------------------------------------------------------------------------

### 6B. Implement Atoms & Molecules (components/)

**Owner:** Omar (Dev)

**Goal:**\
Implement presentational components following Atomic Design.

**Acceptance Criteria:**\
Components: - Accept props only - Contain no business logic - Make no
API calls - Respect import boundaries

------------------------------------------------------------------------

### 6C. Add Storybook Stories (components/)
**Owner:** Omar (Dev)

**Goal:**  
Document reusable atoms/molecules created in Sprint 0 in Storybook.

**Acceptance Criteria:**  
For each reusable atom/molecule created in Sprint 0,  
When Storybook is run,  
Then a story exists that demonstrates meaningful states (as applicable):
- Default
- Disabled
- Error (if applicable)
- Loading (if applicable)

Constraints:
- Keep stories minimal and deterministic
- Do not create stories for page-level components
------------------------------------------------------------------------

### 7. Compose Recommendation Page (pages/)

**Owner:** Omar (Dev)

**Goal:**\
Create page composing UI and using feature hook.

**Acceptance Criteria:**\
Given user navigates to page,\
When age and last wake time are entered and submitted,\
Then recommendation or error is displayed.

Form state remains local to page.

------------------------------------------------------------------------

### 8. QA & Review

**Owners:**\
- Nour (QA)\
- Tahar (Reviewer)\
- Ahmed (Architecture Review)

**Goal:**\
Validate correctness and adherence to architecture.

**Acceptance Criteria:**\
- All acceptance criteria met\
- Folder structure respected\
- Atomic Design rules respected\
- No persistence/logging\
- Unit tests passing\
- Import boundaries not violated

------------------------------------------------------------------------

## Demo Checklist

-   User can enter age (months) and last wake time.
-   Recommendation is returned correctly.
-   Explanation text displayed.
-   Loading and error states work.
-   Domain logic is unit tested.
-   No persistence or charts present.
-   Architecture review complete.
-   QA validation complete.

------------------------------------------------------------------------

End of Sprint 0 Plan.
