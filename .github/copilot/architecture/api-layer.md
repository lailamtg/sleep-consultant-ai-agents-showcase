# API Layer Architecture --- Sleep Consultant App

## Purpose

This document defines how API communication works in the project. All
agents (Omar Dev, Ahmed Architect, Nour QA, etc.) must follow this.

------------------------------------------------------------------------

# 1. Tech Assumptions

Frontend: - Next.js (App Router) - React - TypeScript - RTK Query

Backend: - REST API (Node-based) - PostgreSQL database - JSON over HTTP

RTK Query is the single source of truth for server data in the frontend.

------------------------------------------------------------------------

# 2. Folder Structure

src/ services/ api/ baseApi.ts endpoints/

Example:

services/api/endpoints/babiesApi.ts
services/api/endpoints/sleepLogsApi.ts

------------------------------------------------------------------------

# 3. Architectural Rules

## 3.1 Server Data Rule

Server data MUST: - Be fetched using RTK Query - NOT be duplicated in
Redux slices - NOT be stored manually in component state

RTK Query cache is the source of truth.

------------------------------------------------------------------------

## 3.2 Endpoint Rule

When adding an endpoint:

-   First check if it already exists
-   If not, define it inside `endpoints/`
-   Use `providesTags` and `invalidatesTags` properly

Never mix API logic into UI components.

------------------------------------------------------------------------

## 3.3 Base API Ownership

`baseApi.ts` is foundational.

It: - Defines baseUrl - Defines tagTypes - Sets up middleware

It should be modified only with architectural approval.

------------------------------------------------------------------------

# 4. Standard Patterns

## Query Example

``` ts
getBabies: builder.query<Baby[], void>({
  query: () => '/babies',
  providesTags: ['Babies'],
})
```

## Mutation Example

``` ts
addSleepLog: builder.mutation<SleepLog, CreateSleepLogDto>({
  query: (body) => ({
    url: `/babies/${body.babyId}/sleep-logs`,
    method: 'POST',
    body,
  }),
  invalidatesTags: ['SleepLogs'],
})
```

------------------------------------------------------------------------

# 5. UI Integration Rules

Every query must handle:

-   isLoading
-   isError
-   empty state
-   success state

Example:

``` tsx
if (isLoading) return <Loader />
if (isError) return <ErrorMessage />
if (!data?.length) return <EmptyState />
```

------------------------------------------------------------------------

# 6. Cache Rules

-   Lists must use providesTags
-   Mutations that affect lists must use invalidatesTags
-   Never manually refetch unless necessary

------------------------------------------------------------------------

# 7. Client Component Rule (Next.js)

Components using RTK Query must:

-   Include "use client"
-   Be wrapped with Redux Provider at app root

------------------------------------------------------------------------

# 8. What Goes Where

Server state → RTK Query\
UI state → component state\
Persistent preferences → localStorage (if needed)

Never mix responsibilities.

------------------------------------------------------------------------

# 9. Goal

The API layer must remain:

-   Predictable
-   Typed
-   Isolated
-   Scalable
