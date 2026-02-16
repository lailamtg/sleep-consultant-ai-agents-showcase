# addApiIntegration

Use this checklist when adding a new API endpoint.

------------------------------------------------------------------------

## Step 1 --- Identify

-   Component name:
-   HTTP method:
-   Endpoint path:
-   Request type:
-   Response type:

------------------------------------------------------------------------

## Step 2 --- Check Existing Endpoint

-   Does an endpoint already exist in services/api/endpoints/?
    -   YES → Use it
    -   NO → Create it

------------------------------------------------------------------------

## Step 3 --- Define Endpoint

-   Add query or mutation in correct domain file
-   Add providesTags or invalidatesTags
-   Export generated hook

------------------------------------------------------------------------

## Step 4 --- Integrate in Component

-   Add "use client" if needed
-   Call generated hook
-   Handle:
    -   isLoading
    -   isError
    -   empty state
    -   success state

------------------------------------------------------------------------

## Step 5 --- Validate

-   No server data stored in Redux slices
-   No API logic inside UI
-   Types are explicit (no `any`)
-   Tags are correct
