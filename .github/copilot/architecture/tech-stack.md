# Tech Stack — Sleep Consultant App

## Frontend
- React
- TypeScript
- RTK Query
- Vite (or Next.js if chosen)

## Backend
- NestJS (Node.js)
- REST API
- OpenAPI (Swagger)

## Database
- PostgreSQL

## Architecture Rules
- Backend exposes OpenAPI contract.
- Frontend API layer is generated from OpenAPI.
- Generated files must never be edited.
- Custom API logic goes into EnhancedEndpoints.
