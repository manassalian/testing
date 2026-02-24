# Future Implementation: Dynamic Role-Based Routing

This document outlines the planned logic for dynamically routing users to their appropriate "home" view based on their Keycloak access levels when they authenticate or click the root application logo.

## Objective
The application currently defaults all users to the `/portfolio` (Overall Portfolio) view. However, users restricted to specific divisions or business units (BUs) should not land on the Overall Portfolio layer if they lack access. Instead, they should be routed to the **lowest level of the hierarchy they have access to** (e.g., their specific Division or BU view in the Investigation page).

## Keycloak Integration Strategy

1. **Authentication Context (`AuthContext.tsx`)**
   - The user profile parsed from Keycloak (`tokenParsed`) needs to map role claims or custom attributes to identify whether the user is an **Admin** (e.g., developers, higher-ups).
   - *Example Mapping*: Expose an `isAdmin` flag in the `AuthContext` based on `realm_access.roles.includes('admin')` or a custom `can_access_all` attribute matching what the backend `/token` endpoint issues.

2. **Route Calculation Logic (`App.tsx`)**
   - Implement a dynamic `defaultHomeRoute` computation.
   - **Admins (`isAdmin === true`)**:
     - Route strictly to `/portfolio` (Overall Portfolio).
   - **Restricted Users (`isAdmin === false`)**:
     - Route to `/investigation/:divisionSlug/:buSlug` (Investigation View).
     - The exact path depth depends on the available dimension arrays fetched by the hooks (e.g., `divisionOptions`, `buOptions`, `rawProducts`). If a user has `divisionOptions.length === 1` and `buOptions.length > 1`, their root is that specific division.

3. **Routing Execution**
   - The `<Navigate to="/portfolio" replace />` fallback at the root (`/`) of `App.tsx` should use the computed `defaultHomeRoute`.
   - The `onHomeClick` or corresponding navigation triggers (like the logo click in `Sidebar.tsx`) should redirect to `defaultHomeRoute` instead of a hardcoded string.

## Dependencies to Implement
- Update `keycloakManager.ts` to parse roles reliably.
- Solidify the mapping between backend endpoint `UserAccountBase` metrics (`can_access_all`, `role`) and the frontend state.
- Handle active navigation edge cases where a restricted user manually attempts to type `/portfolio` in the URL (should redirect away or show 403 Forbidden).
