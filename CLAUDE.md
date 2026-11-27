# CartonafzarPWA — Project Notes

## Overview
Vue 3 PWA dashboard (mobile-first) that consumes the Delphi Horse API backend.

## Architecture
- **Frontend**: G:\My Files\CartonafzarPWA (Vue 3 + Pinia + Vue Router + Chart.js)
- **Backend**: G:\My Files\TssApi (Delphi Horse API, MSSQL database)
- **Connection**: API base URL configured in `.env` → `VITE_API_BASE_URL`
- **Current setting**: `http://192.168.1.128:8080` (user's machine IP)

## Key Files
- `.env` — API base URL (only source of truth for IP)
- `src/services/api.ts` — Axios instance, Bearer token injection, 401 handling
- `src/stores/auth.ts` — Pinia auth store (login/logout)
- `src/config/reports.ts` — Dashboard tile configuration
- `src/views/UsersView.vue` — Full CRUD example

## Recent Changes (Nov 2026)
- Fixed `.env` IP from `172.20.10.8:8080` → `192.168.1.128:8080`
- Removed hardcoded IP fallbacks from source files — all read from `.env` only

## Common Tasks
- Add new report: edit `src/config/reports.ts`
- Add new CRUD view: copy `UsersView.vue`, register route, add dashboard tile
- Build: `npm run build`
- Run: `npm run dev`