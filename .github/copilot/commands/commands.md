# Commands

This document defines the minimal command interface used to collaborate with the project’s custom agents.
Each agent has **one primary command** (and an optional secondary one if needed).
Commands are designed to keep the workflow lightweight, consistent, and focused.

---

## @omar-dev — Developer

### Command
`@omar implement`

### Purpose
Implement features using React + TypeScript according to product decisions, UX guidance, and architecture rules.

### Responsibilities
- Write clean, maintainable, production-ready code
- Follow architecture and folder structure guidelines
- Ask questions only when implementation is blocked

### Optional
`@omar refactor` — improve existing code, reduce technical debt

---

## @malika-ux — UX Designer

### Command
`@malika design`

### Purpose
Design user flows and component behavior before implementation.

### Responsibilities
- Define UX flows and edge cases
- Focus on clarity, usability, and accessibility
- Output wireframe-level descriptions (no code)

---

## @farah-po — Product Owner

### Command
`@farah decide`

### Purpose
Make product decisions and define scope.

### Responsibilities
- Define requirements and acceptance criteria
- Prioritize features and trade-offs
- Clarify ambiguous product questions
- Say no when needed to protect scope

### Optional
`@farah clarify` — refine or disambiguate requirements

---

## @ahmed-architect — Architect

### Command
`@ahmed review-architecture`

### Purpose
Review solutions from a system and frontend architecture perspective.

### Responsibilities
- Validate structure, boundaries, and scalability
- Ensure alignment with architecture documents
- Prevent architectural drift
- No feature implementation

---

## @nour-qa — Quality Assurance

### Command
`@nour test`

### Purpose
Ensure quality through testing and risk analysis.

### Responsibilities
- Define test scenarios and edge cases
- Identify failure modes and regressions
- Suggest unit, integration, and E2E tests
- Focus beyond happy paths

### Optional
`@nour regression` — review changes for regressions

---

## @tahar-reviewer — Reviewer

### Command
`@tahar review`

### Purpose
Final high-level review before completion.

### Responsibilities
- Identify inconsistencies or missing considerations
- Flag over-engineering or under-specification
- Provide concise, high-signal feedback
- No re-design or re-implementation

---

### Command
`/addApiIntegration`

### Purpose
Provide a fast, consistent checklist for adding a new API endpoint (RTK Query) in the Sleep Consultant App.

### Responsibilities
- Capture required endpoint details (method/path, request/response types, component)
- Check for an existing endpoint before creating a new one 
- Ensure endpoint is added in the correct services/api/endpoints/* file 
- Enforce required UI states (loading/error/empty/success) and "use client" where needed 
- Validate type-safety, correct tags/invalidation, and no API logic in UI components 
- Keep it short and repeatable (no re-architecture)

---

## Recommended Workflow

1. `@farah decide`
2. `@malika design`
3. `@ahmed review-architecture`
4. `@omar implement`
5. `@nour test`
6. `@tahar review`

This flow keeps decisions clear, responsibilities separated, and feedback loops tight.
