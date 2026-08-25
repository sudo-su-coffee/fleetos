# FleetOS: Architecture, Integration, and Development Guide

> **Purpose.** This guide documents the supplied FleetOS frontend as a development reference. It explains what is present in this repository, how its browser application is structured, what backend contracts it expects, and what must be completed before it can operate as a self-contained fleet-management product.

## 1. What FleetOS is

FleetOS is a large operational frontend for fleet teams. Its source contains screens and feature areas for dashboard analytics, vehicles, alerts, service records, insurance, delivery challans, drivers, customers, reports, role-oriented administration, geofences, maps and a FleetGPT/AI-facing experience.

The project is a **frontend client**, not a complete FleetOS platform. The app expects multiple compatible external services. API-backed behavior will not run from this ZIP alone because the required services, authentication system, databases and tRPC server contract are not part of the repository.

```mermaid
flowchart TB
  Browser[Browser] --> Vite[React + Vite application]
  Vite --> Redux[Redux Toolkit state and async thunks]
  Vite --> Pages[Route pages and reusable components]
  Redux --> APIs[Axios/API service wrappers]
  APIs --> Core[Core and V2 REST APIs]
  APIs --> Nest[Nest analytics service]
  APIs --> Battery[Battery telemetry service]
  APIs --> AI[Optional AI service]
  Pages --> Maps[Google Maps / Geocoding]
  APIs --> Auth[Compatible authentication backend]
```

## 2. Technology and package surface

The root package declares React 18, TypeScript 5, Vite 4 and Material UI 5. The state layer uses Redux Toolkit, React Redux and Redux Persist; data or request concerns also include React Query, Axios and tRPC client packages. The package list also indicates support for maps, CSV/Excel/PDF exports, date/time zones, data tables, forms and animation.

| Capability | Source/dependency evidence | Interpretation |
| --- | --- | --- |
| Application shell | React, Vite, TypeScript | A browser SPA compiled by Vite. |
| UI system | Material UI, Emotion, Styled Components, RSuite | Multiple UI approaches coexist; new work should converge on a documented component strategy. |
| State | Redux Toolkit, React Redux, Redux Persist | Feature state and async calls are mainly Redux-oriented. |
| HTTP | Axios and REST service wrappers | The primary network style is REST. |
| tRPC | Client packages and an internal type import comment | The original tRPC backend contract is not included. |
| Mapping | Google Maps React, React Geocode | Vehicle/route/address screens can use browser map APIs. |
| Operational exports | ExcelJS, File Saver, CSV, PDF readers | Reporting and bulk-upload/export workflows exist. |

## 3. Source map

The project contains around 150 TypeScript/React source files. The high-value navigation path is below.

| Path | Main responsibility |
| --- | --- |
| `src/AppRoutes.tsx` | Route registration and page-level access/layout decisions. |
| `src/components/Sidebar.tsx` | Primary application navigation and feature exposure. |
| `src/pages/` | Business-facing screens for operations, reports, vehicles, alerts and administration. |
| `src/pages/ControlRoom/FleetOS/` | FleetOS administration/control-room screens and permission-related UI. |
| `src/pages/AssetAnalytics/` | Fleet metrics, dashboards and analytic views. |
| `src/pages/Service/` | Service-due, service-log and maintenance workflows. |
| `src/pages/Insurance/` | Insurance renewal and claim workflows. |
| `src/pages/Report/` | Challan/customer/report generation, downloads and bulk uploads. |
| `src/utils/redux/` | Redux slices, API thunks and state reducers. |
| `src/utils/api/axios.ts` | Axios clients for the legacy/core, V2, Nest and battery service boundaries. |
| `src/utils/redux/api/` | Service-specific request modules such as Nest, V2, battery and AI. |
| `src/utils/trpc.ts` | Incomplete tRPC client integration point; the server contract is not bundled. |
| `src/data/` | Static data, table definitions and view configuration. |

## 4. Client state and request flow

FleetOS uses Redux Toolkit as its principal state-management pattern. Feature modules own slices and dispatch asynchronous request helpers against service-specific wrappers. The analytics and vehicle areas are the clearest examples: dashboard requests are routed through the Nest service wrapper, while vehicle metrics/immobilization operations use a V2 service boundary.

```mermaid
sequenceDiagram
  participant User as Operator
  participant Page as React page
  participant Store as Redux slice/thunk
  participant Client as Service API wrapper
  participant Service as Remote backend

  User->>Page: Opens or filters an operational screen
  Page->>Store: Dispatch feature action
  Store->>Client: Build typed/untyped request
  Client->>Service: Send Axios request with configured base URL
  Service-->>Client: JSON response or error
  Client-->>Store: Resolve/reject action
  Store-->>Page: Updated loading, error and data state
```

### Improvement target

The existing project has valuable feature coverage but an uneven client boundary. New work should use one documented API-client layer with typed request/response models, normalized error handling, one authentication interceptor and predictable cache invalidation. Do not add another service wrapper until its API ownership, credentials, retries, failure policy and test strategy are clear.

## 5. Backend and environment dependencies

The frontend has configuration references for several service classes. They are integration points, not included backend implementations.

| Runtime variable | Expected role | Required for a standalone product? |
| --- | --- | --- |
| `VITE_API_URL` | Legacy/core REST contract | Yes, unless replaced by a unified backend. |
| `VITE_API_URL_V2` | Vehicle metrics and immobilization operations | Yes for the related UI, unless consolidated. |
| `VITE_NEST_SERVICE_URL` | Analytics, fleet aggregates, vehicle details and faults | Yes for major dashboard behavior, unless consolidated. |
| `VITE_BATTERY_SERVICE_URL` | Battery/telemetry requests | Optional only if battery features are disabled. |
| `VITE_AI_SERVICE_URL` | FleetGPT/AI-facing requests | Optional only if FleetGPT is disabled. |
| `VITE_DJANGO_URL` | Legacy administration-panel link | Optional; remove or replace before a new standalone release. |
| `VITE_GOOGLE_API_KEY` | Maps browser integration | Required only for map/geocode functions. |
| `VITE_GOOGLE_AUTOCOMPLETE_API_KEY` | Place autocomplete integration | Required only for location-entry functions. |

### Missing backend contract

The codebase includes tRPC client dependencies, while an internal `backend-alt-mobility/local` type import is not supplied. This means that any original/public deployment must choose one path:

1. Obtain and configure the compatible backend contract from the authorized owner.
2. Replace the tRPC dependency with a documented REST/GraphQL backend.
3. Build a new backend with its own authentication, roles, data model and API contract.

For an independently maintained FleetOS product, option 3 is usually the clearest long-term design: one backend ownership boundary, a typed API specification, server-enforced role/tenant policies and migration-managed PostgreSQL or MySQL storage.

## 6. Authentication and authorization

The frontend contains local-environment token branches and several role or customer-visibility decisions. The code should be treated as a UI hint, not a security boundary. Any real FleetOS deployment needs the backend to authenticate sessions/tokens and authorize every data read, export, vehicle control and administrative change.

| Current concern | Risk | Recommended direction |
| --- | --- | --- |
| Frontend role/customer visibility logic | UI checks can be bypassed or drift from backend truth | Move permissions to backend roles and feature policies. |
| Hardcoded/internal identity references | Makes the app non-portable and leaks organizational assumptions | Replace with role/capability checks from authenticated identity claims. |
| Local token environment branches | Can encourage unsafe client-side credential handling | Keep long-lived tokens and service credentials server-side. |
| Multiple service boundaries | Each service can implement access differently | Use one gateway/auth policy or shared signed identity contract. |

## 7. Public-release boundary

This public repository contains the editable FleetOS source supplied by the publisher. Before production deployment or marketplace distribution, the maintainer must confirm ownership and redistribution rights for source code, static assets, logos, maps configuration and every third-party dependency.

The archive's two generated production-bundle directories were intentionally excluded from this public source repository. They are not needed to develop from `src/`, and a release review found credential-like patterns in a compiled JavaScript bundle. The public repository therefore preserves editable source while avoiding publication of copied build artifacts that may embed deployment configuration. A fresh bundle should be generated only after the configuration and security work in this guide is complete.

The repository does **not** include the BookingGo/Fixit ZIPs, CodeCanyon licence certificates or purchase codes. Those materials are held in the separate private `codecannon` archive repository only.

### Do not commit

| Category | Examples |
| --- | --- |
| Credentials | API tokens, private service keys, database credentials, OAuth secrets, unrestricted Google keys. |
| Customer data | Vehicle telemetry, driver/customer records, exports, production reports and logs. |
| Private infrastructure | Internal domains, VPN hosts, private broker endpoints or production configuration. |
| Generated local files | Build output, cache directories, dependency folders and test screenshots unless intentionally released. |

## 8. Local development

### Prerequisites

Use a current Node.js LTS release and npm. The lockfile should be respected for reproducible installs.

```bash
npm ci
npm run dev
```

For a production bundle:

```bash
npm run build
npm run preview
```

The declared build command runs TypeScript checking before Vite build. A clean verification of the supplied snapshot found two immediate build blockers: there is no root `tsconfig.json`, causing `tsc` to exit with its help output, and direct `vite build` reports an undeclared `@tanstack/react-query-devtools` import from `src/App.tsx`. Neither issue was patched in this documentation-focused release; resolve them in a reviewed maintenance change before claiming the application builds.

### Configuration approach

Create local Vite configuration outside version control. Each browser-exposed variable should be limited to a safe public endpoint or a restricted browser key. Secrets must not be embedded in any `VITE_*` variable because Vite exposes those values in the built client.

## 9. Recommended modernization roadmap

| Stage | Objective | Result |
| --- | --- | --- |
| 1. Stabilize the repository | Add a reviewed TypeScript project configuration, declare or remove the React Query devtools import, run install/build, resolve the missing tRPC contract, remove obsolete service links and document supported Node version | Reproducible developer setup. |
| 2. Secure identity | Replace hardcoded email/customer checks with backend roles, permissions and tenant policy | Authorization becomes enforceable rather than cosmetic. |
| 3. Consolidate APIs | Define one versioned fleet API contract and phase out duplicate client wrappers | Lower integration and support complexity. |
| 4. Normalize state | Standardize slices, async state, errors and cache strategy | Predictable loading/error behavior. |
| 5. Protect fleet actions | Add audit trail, idempotency, approval policy and real-time status confirmation for immobilization/control actions | Safe operational workflows. |
| 6. Production operations | Add tests, CI, deployment runbook, observability and dependency scanning | Release-ready operations. |

## 10. Functional surface to preserve

FleetOS already demonstrates broad fleet-operations requirements. A replacement or modernization project should preserve the business outcomes before rewriting UI details.

| Area | Typical user outcome |
| --- | --- |
| Analytics | View fleet size, utilization, distance, service risk, carbon/operational metrics and trends. |
| Vehicle operations | Find vehicle details, diagnostics, fault history and permitted control status. |
| Alerts | Investigate and filter incidents, events and condition-based warnings. |
| Maintenance | Track service due/overdue records and service-log history. |
| Insurance | Manage renewal information and claims workflows. |
| Delivery and documents | Import, create and report delivery/challan records. |
| People and customers | Manage drivers, customers, access and role-oriented operations. |
| Maps and zones | Search addresses, display locations and manage geographic operations. |
| Reporting | Export operational and customer reporting data. |

## 11. Definition of done for a standalone FleetOS release

A standalone release is ready only when the following are true:

1. A new developer can install, configure and build it without private organizational infrastructure.
2. The backend API contract, environment variables and authentication model are documented and available.
3. All permissions are server-enforced and tenant/customer isolation has automated tests.
4. Browser configuration contains no secrets and external browser keys are restricted by origin and service scope.
5. Vehicle-control and critical state-change requests are audited, idempotent and confirmed by backend state.
6. Third-party asset and source rights are documented for public distribution.
7. The project has a maintainable test, CI, release-note and security-update process.

## 12. Reading order for developers

1. Start with `package.json`, `vite.config.ts`, `src/AppRoutes.tsx` and `src/components/Sidebar.tsx`.
2. Read `src/utils/api/axios.ts` and `src/utils/redux/api/` to understand the service boundaries.
3. Follow one vertical feature, such as dashboard analytics or vehicle details, from page to Redux slice to API wrapper.
4. Review all user/customer/role checks before changing navigation or access behavior.
5. Choose a backend strategy before adding any new major fleet workflow.

---

**Document status:** created for the separate FleetOS repository. It describes the supplied frontend and its known backend dependencies; it does not claim that the frontend is standalone or production-ready without the required services.
