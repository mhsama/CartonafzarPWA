# Stable Ledger

A mobile-first Vue 3 PWA dashboard for your Delphi Horse API: login, a report/action
icon grid, filterable report tables and charts, and full CRUD for Users.

## 1. Setup

```bash
npm install
cp .env.example .env   # already done for you, edit the URL if needed
npm run dev
```

Open the printed URL on your phone (same Wi-Fi as your dev machine) to test the PWA
"Add to Home Screen" flow, or open it in a desktop browser.

`VITE_API_BASE_URL` in `.env` points at your Delphi API — the checked-in local
example uses `http://localhost:8080`. All requests go to
`${VITE_API_BASE_URL}/api/...`.

### API origin allowlist

The API allows only loopback development origins by default. Configure
`TSS_ALLOWED_ORIGINS` in the API process environment as a comma-separated list
of exact PWA origins, for example `https://erp.example.com,https://pwa.example.com`.
Do not use `*`. Include the PWA origin even when the API is served on the same
host. The API's default permits only `http://localhost:5173` and
`http://127.0.0.1:5173`. When testing from a phone, set `VITE_API_BASE_URL` to
the computer's LAN API address and add the PWA's LAN origin (for example
`http://<computer-lan-ip>:5173`) to `TSS_ALLOWED_ORIGINS`. Use HTTPS for
deployments beyond local development.

> Note: the API is plain HTTP, so testing from a phone works fine on your LAN, but
> installed PWAs and browsers increasingly expect HTTPS for full functionality.
> `http://` on `localhost` and private LAN IPs still works in most browsers for
> dev/testing — but plan to put Nginx + TLS in front of the API for anything
> beyond LAN use, the same way you did for Guacamole.

## 2. What's wired up already

- **Login** — `POST /api/login` with `{ username, password }`. The bearer token
  stays in memory (not `localStorage`) and is sent as
  `Authorization: Bearer <token>` on requests. Authorized menu codes are loaded
  from `/api/std/menus`; the API checks those permissions server-side. A 401
  response logs the user out and attempts to revoke the session.
- **Users (full CRUD)** — `GET/POST /api/users`, `PUT/DELETE /api/users/:id`.
  List, create, edit, delete, all wired to the real endpoints
  (`src/views/UsersView.vue`, `src/services/userService.ts`).
- **Dashboard** — icon grid ("nameplate" tiles) linking to reports and to Users.
- **Reports** — Contracts, Sale Report, Inventory Report, Sale Chart, Production
  Chart are all scaffolded and reachable from the dashboard, each with a filter
  bar (date range / person / inventory, per report). They currently show a
  "not connected yet" placeholder because there's no endpoint yet.

## 3. Adding a real report endpoint later

Everything about a report tile lives in one place: **`src/config/reports.ts`**.

1. Find the report's entry (e.g. `sale-report`).
2. Set `endpoint` to the real path, relative to `/api`, e.g. `"/reports/sale"`.
3. For a **table** report, update `columns` to match your response fields
   (`key` must match the JSON field name).
4. For a **chart** report (`chart-bar` / `chart-line` / `chart-pie`), set
   `chartLabelKey` (the field used for the X axis / slice label) and
   `chartValueKeys` (the numeric fields to plot).
5. Adjust `filters` if the endpoint takes different query params. Date-range
   filters are sent as `<key>From` and `<key>To` (e.g. `dateRangeFrom`).

That's it — no other file needs to change. The report page
(`src/views/reports/ReportView.vue`) automatically fetches from the endpoint,
applies filters as query params, and renders a table or chart depending on
`kind`.

To add a **brand-new** report tile (not in the current five), copy an existing
entry in the `reports` array in `reports.ts` and give it a new `id`. It'll show
up on the dashboard automatically.

The API response for a report endpoint can be a bare array, or `{ data: [...] }`,
or `{ items: [...] }` — all three shapes are handled
(`src/services/reportService.ts`). If your Delphi API wraps results differently,
adjust `fetchReportData` there.

## 4. Adding a new edit/insert/delete form (like Users)

Users is the template. To add another one:

1. Add a service file like `src/services/userService.ts` with `list/create/update/delete`
   calls against your real endpoints.
2. Copy `src/views/UsersView.vue`, swap in the new service and fields.
3. Register a route in `src/router/index.ts`.
4. Add an entry to `actionTiles` in `src/config/reports.ts` pointing at the new
   route name, so it shows up on the dashboard.

## 5. Project structure

```
src/
  config/reports.ts        <- single source of truth for every dashboard tile
  services/
    api.ts                 <- axios instance, Bearer token injection, 401 handling
    reportService.ts       <- generic report fetch + filter -> query param mapping
    userService.ts         <- Users CRUD calls
    format.ts               <- table value formatting (currency/date/number)
  stores/auth.ts            <- pinia store: in-memory login state and logout
  components/
    ReportFilterBar.vue     <- renders filters from config, emits values on Apply
    ReportTable.vue         <- generic table renderer
    ReportChart.vue         <- generic bar/line/pie renderer (Chart.js)
  views/
    LoginView.vue
    DashboardView.vue       <- icon grid
    UsersView.vue           <- full CRUD example
    reports/ReportView.vue  <- dispatches to table or chart based on config
```

## 6. Build for production

```bash
npm run build
npm run preview   # sanity-check the production build locally
```

`dist/` is a static PWA bundle — serve it from Nginx (the same box fronting
Guacamole works fine) or any static host. Set `VITE_API_BASE_URL` in
`.env.production` before building if it differs from dev.
