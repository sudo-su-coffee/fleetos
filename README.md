# FleetOS

FleetOS is a React and TypeScript fleet-operations frontend for monitoring vehicles, operational alerts, service and insurance activity, delivery workflows, reports, customer/driver administration, and fleet analytics.

> **Repository status:** this repository contains the supplied FleetOS frontend source. It is a client application, not a complete standalone fleet platform. It requires compatible backend services and runtime configuration before API-backed screens can work.

## Technology

| Layer | Technology |
| --- | --- |
| UI | React 18, TypeScript, Vite, Material UI, Emotion, Styled Components |
| Client state | Redux Toolkit, React Redux, Redux Persist, React Query |
| Networking | Axios, tRPC client dependencies, REST service wrappers |
| Maps, dates and exports | Google Maps React, Moment/Timezone, ExcelJS, CSV/PDF helpers |
| Visualisation and motion | React Data Table, Framer Motion, React Icons |

## Quick start

```bash
npm ci
npm run dev
```

The Vite development server will print the local URL. The package declares the following production-build command:

```bash
npm run build
```

**Verified snapshot status:** the supplied code does not currently complete this build unchanged. The repository has no `tsconfig.json`, so the initial `tsc` command exits before bundling; running Vite directly then reports an undeclared `@tanstack/react-query-devtools` import. See [FLEETOS.md](./FLEETOS.md) for the repair path. This repository documents the supplied source and does not claim an unverified standalone release.

## Required configuration

FleetOS reads its service addresses and selected client behavior from Vite runtime variables. Configure the values required by your own backend deployment before running data-backed screens.

| Variable | Purpose |
| --- | --- |
| `VITE_ENVIRONMENT` | Environment selector used by the service wrappers. |
| `VITE_API_URL` | Legacy/core REST API base URL. |
| `VITE_API_URL_V2` | Vehicle metrics and immobilization API base URL. |
| `VITE_NEST_SERVICE_URL` | Analytics and complex fleet-service API base URL. |
| `VITE_BATTERY_SERVICE_URL` | Battery telemetry API base URL. |
| `VITE_AI_SERVICE_URL` | Optional FleetGPT API base URL. |
| `VITE_DJANGO_URL` | Optional legacy administration-panel URL. |
| `VITE_GOOGLE_API_KEY` | Google Maps browser key, restricted to approved web origins. |
| `VITE_GOOGLE_AUTOCOMPLETE_API_KEY` | Google Places/Autocomplete browser key, restricted to approved web origins. |

Do **not** commit tokens, passwords, private API URLs, or unrestrained browser keys. Frontend Vite variables are visible to browser users after the app is built, so long-lived secrets must remain server-side.

## Documentation

Read [FLEETOS.md](./FLEETOS.md) for the source map, application architecture, backend dependencies, state-management approach, public-release caveats, configuration guidance, known limitations, and development roadmap.

## Repository contents

| Path | Purpose |
| --- | --- |
| `src/` | React application pages, components, Redux state, API wrappers and utilities. |
| `src/assets/` | Editable application assets used by the React source. |
| `package.json` | Scripts and JavaScript dependency manifest. |
| `vite.config.ts` | Vite build configuration. |
| `FLEETOS.md` | Detailed developer and architecture guide. |

## Contributing

Before adding a feature, keep the separation between pages, presentation components, Redux/feature state and API services clear. Add a test strategy before expanding the project’s backend contract, and do not hardcode users, customer IDs, role checks, access tokens or service URLs in frontend source.

## Licence and publication

The public publisher is responsible for confirming ownership and redistribution rights for this codebase, every included asset, and each dependency. Generated production bundles supplied with the archive were intentionally excluded from this public source repository after the release review found credential-like patterns in them. Remove private configuration and customer data before any deployment or release. See **Public-release boundary** in [FLEETOS.md](./FLEETOS.md).
