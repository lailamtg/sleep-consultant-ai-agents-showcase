# ADR-001 --- MVP Architecture (Wake Window Recommendation)

## Status

Accepted

## Context

The project follows: - Canonical folder structure (components/, pages/,
hooks/, services/, types/, utils/) - Atomic Design for UI composition -
Clear separation between UI, orchestration, services, and pure logic

This ADR defines how the MVP (wake window recommendation) is structured.

------------------------------------------------------------------------

## Folder Placement

### UI

-   src/components/{atoms\|molecules\|organisms\|templates}
-   src/pages/

### Logic

-   src/hooks/
-   src/services/
-   src/utils/
-   src/types/

------------------------------------------------------------------------

## Responsibilities

### components/

Presentational only. - No API calls - No business logic - Local UI state
only

### pages/

Route-level screens. - Compose UI - Own route-level side effects - Call
hooks - Keep thin

### hooks/

Feature orchestration. - Normalize input - Call services - Expose {
data, loading, error }

### services/

HTTP + DTO mapping. - No React imports - Convert network errors to typed
service errors

### utils/

Pure deterministic logic. - Wake window calculation - Time arithmetic -
Rounding policy

### types/

Shared cross-layer types only.

------------------------------------------------------------------------

## API Contract

POST /api/wake-window/recommendation

Request: - ageMonths: number - lastWakeTime: ISO string

Response: - recommendedStartTime: ISO string - recommendedEndTime: ISO
string - wakeWindowMinMinutes: number - wakeWindowMaxMinutes: number -
explanation: string

Errors: - 400 invalid input - 422 unsupported age/domain range - 5xx
unexpected

------------------------------------------------------------------------

## Domain Boundary

Domain logic lives in utils/ (pure and testable).

Domain owns: - Age → wake window range - Recommendation calculation -
Rounding policy - Explanation generation

Domain does not own: - HTTP - UI formatting - Persistence

------------------------------------------------------------------------

## State Management

-   Form state: local to page
-   Recommendation state: managed via hook
-   No global app state
-   No persistence in MVP

------------------------------------------------------------------------

## Rationale

This structure: - Enforces Atomic Design boundaries - Respects canonical
folder structure - Keeps logic testable - Avoids premature complexity -
Is easily extensible for future features

------------------------------------------------------------------------

End of ADR-001.
