# Bishy

Web front end of Bishy, a Turkish multi-currency wallet: the marketing site and, later, the customer, back-office and merchant apps. It is a Bun and Turborepo monorepo that holds user interfaces and the API client only; the .NET backend and the mobile app live elsewhere.

## Features

- `apps/web`: the marketing site, a Next.js 16 static export (`output: 'export'`) served by Cloudflare Workers static assets with no Worker script. Landing data (campaigns, card types, limits, FAQ) is fetched from the API at build time, so a change in the back-office reaches the site with the next deploy. Pages: home, `/cashback`, `/bishy-card`, `/fees-and-limits`, `/faq`, `/todeb-hakem-heyeti`, `/pay-with-link`, `/vpos` (with the application form), `/iletisim`, the legal documents, blog, press and projects; the old URLs are unchanged, and the legacy `/tr` and `/en` prefixes redirect.
- `packages/ui`: the design system. `src/components` is shadcn/ui (new-york style on Radix, Tailwind 4), added with the shadcn CLI from `components.json` and only edited where a label must be Turkish (`closeLabel` on dialog and sheet) or a variant was added (alert and badge tones); the CLI output has its own lint override and is left out of the package coverage. `src/styles/tokens.css` holds the Bishy theme (primary `#0075dc` for AA contrast, brand `#008cff`, Maven Pro, light only) and `globals.css` adds Tailwind and the base layer. `src/brand` holds the Bishy logo (`src/brand/assets`; replace the SVGs to change it) and the legal footer. `apps/web` uses the same components and tokens; its own CSS (`src/app/globals.css`) imports `tokens.css`, overrides the colour variables for the site's dark theme (the dashboards stay light), scans only the components it renders and adds the solution and glow colours; Magic UI components (MIT, from the shadcn CLI) live in `apps/web/src/components/magicui`. The home hero renders the Bishy card in 3D with React Three Fiber and drei (`src/features/scene`): the card faces are drawn on a canvas from the brand wordmark, the lights are drei Lightformers (no HDR download, so the CSP stays `connect-src 'self'`), and the scene loads only after the page is idle on a wide screen with WebGL 2, at least four cores, no reduced motion and no Save-Data; everywhere else, and until the scene is ready, the card photo is shown. The Bishy Kart page reuses the same scene. The product pages (Sanal POS, Link ile Öde, Cashback, Bishy Kart) share the blocks in `src/features/product`: `ProductHero` (aurora backdrop, title, call to action, visual), `HeroVisual` (floating artwork in rotating rings), `StepRail` (numbered steps on a glowing line), `IconFeatureGrid` and `ShowcaseCard`/`PhotoPanel` (spotlight glass cards). WebGL needs a real browser, so `card-scene.tsx` and `card-faces.ts` are left out of the Vitest coverage; the Playwright test `e2e/hero-scene.spec.ts` checks after each dev deploy that the 3D card replaces the photo (Chromium with SwiftShader), and the gate itself is unit-tested in `hero-stage.test.tsx`.
- `packages/i18n`: Turkish message catalog with typed keys on `use-intl`. There is no locale path prefix; adding a locale means adding a catalog and a negotiation step.
- `packages/api`: typed client, Zod schemas and TanStack Query options generated from the committed OpenAPI snapshot.
- `packages/content`: Turkish legal, campaign and contract documents as MDX with front matter (`title`, `slug`, optional `description` and `date`); blog, press and project posts use the same format and none exist yet. The App Store and Google Play links of the mobile app live in `src/stores.ts` (`@bishy/content/stores`), shared by the landing and the customer login page, which points visitors without an account to the mobile app because sign-up needs the identity steps (camera, NFC).
- `apps/backoffice`: the employee panel, a Vite and React 19 SPA on Refine (headless) with shadcn/ui and TanStack Table, served as static assets by a Worker. Customers (detail with identity block, permissions, call and wheel actions and twelve tabs, SMS and notification send forms), uncompleted customers, accounts, reference codes, feedbacks, call requests, contacts, VPOS applications, FAQs, SMS templates, feedback templates, roles, employees, template parameters, notification template configs, notification templates, banks, bank BINs, contracted bank accounts, brand users, corporate accounts, the transactions of an account, card types, organizations and organization categories are live; see [Backoffice](#backoffice).
- `packages/dashboard`: the building blocks every dashboard app uses (on the shadcn/ui components of `packages/ui`: `DashboardApp` with the Refine tree, routes, login and 404 pages, `createDashboardServices`, server-side data table, form fields, confirm dialog, KPI cards, `mountDashboard`) and the Refine providers (resource data provider, access control, Turkish labels). `@bishy/dashboard/testing` holds the mocked app harness of the tests.
- `packages/auth`: cookie-mode session logic on the generated client (login in two steps, refresh before an expired request and once on 401, the PIN or password prompt after the passwordless window, logout, device id) and the Refine auth provider.
- `packages/mocks`: MSW handlers and fixtures typed with the generated client, shared by the tests of every app.
- `apps/merchant`: the brand panel on the same stack, built from the same shared packages; the brand API is small, so it has a dashboard of notification counts, notifications, the profile (account manager, picture upload, read-only communication preferences, password change), a support page and a client-only tax exemption calculator; see [Merchant](#merchant).
- `packages/app-config`: the Vite, Vitest and ESLint setup of the dashboard apps and the generated `_headers` (CSP and security headers).
- `apps/customer`: the customer dashboard (phone first: bottom navigation on phones, sidebar on desktop) on the same shared packages but without Refine, because its screens are not CRUD resources; see [Customer](#customer). All apps authenticate through HttpOnly cookies set by the backend, so no app touches tokens.
- `packages/emails`: React Email templates of every transactional and campaign e-mail (Turkish and English, one OneSignal placeholder contract per template); `bun run --cwd packages/emails build` writes the HTML the backend team uploads to OneSignal; see [packages/emails](packages/emails/README.md).

## Getting started

Requirements: Node 26 (see `.node-version`) and Bun 1.4.

```sh
bun install
cp apps/web/.env.example apps/web/.env.local
bun run dev
```

### Environment

Validated with Zod when the build starts (`apps/web/src/env.ts`); only public identifiers use `NEXT_PUBLIC_`.

| Variable     | Purpose                                                     | Example                    |
| ------------ | ----------------------------------------------------------- | -------------------------- |
| `API_URL`    | Backend base URL; also the origin the browser forms post to | `https://api.bishy.com.tr` |
| `SITE_URL`   | Canonical origin of this deployment                         | `https://bishy.com.tr`     |
| `DEPLOY_ENV` | `production` is indexable, `dev` sends `noindex` everywhere | `dev`                      |

The backoffice and the merchant app read one variable, validated with Zod at start (`mountDashboard` in `packages/dashboard`); the modes `development`, `dev` and `production` have a committed `.env.<mode>` file.

| Variable           | Purpose                                                                | Example                    |
| ------------------ | ---------------------------------------------------------------------- | -------------------------- |
| `VITE_API_URL`     | Backend base URL; also the `connect-src` origin written to `_headers`  | `https://api.bishy.com.tr` |
| `VITE_LANDING_URL` | Landing site origin (customer app only), used for legal document links | `https://bishy.com.tr`     |

`apps/web/.env.production` and `apps/web/.env.dev` hold the non-secret values of each deployment and are committed; they are read at build time only, because the deployed site has no runtime.

## Usage

| Command                                   | What it does                                                            |
| ----------------------------------------- | ----------------------------------------------------------------------- |
| `bun run dev`                             | Start every app in watch mode                                           |
| `bun run build`                           | Build every workspace                                                   |
| `bun run lint`                            | ESLint with type information, zero warnings                             |
| `bun run typecheck`                       | TypeScript in every workspace                                           |
| `bun run test`                            | Vitest in every workspace, one workspace at a time, with axe checks     |
| `bun run knip`                            | Unused files, exports and dependencies                                  |
| `bun run jscpd`                           | Duplicate code, at most 3 percent                                       |
| `bun run depcruise`                       | Layering rules                                                          |
| `bun run size`                            | Gzip size budgets of the dashboards (run after a build)                 |
| `bun run test:export`                     | Check the landing's built pages against their CSP (after a build)       |
| `bun run api:sync`                        | Fetch the backend spec and regenerate the client (needs secrets)        |
| `bun run content:manifest`                | Rewrite `content.manifest.json` after a deliberate content edit         |
| `bun run --cwd apps/web preview`          | Serve `out/` with `wrangler dev`, honouring `_headers` and `_redirects` |
| `bun run --cwd apps/backoffice build:dev` | Build the backoffice with `.env.dev` (the dev deployment)               |
| `bun run --cwd apps/merchant build:dev`   | Build the merchant app with `.env.dev` (the dev deployment)             |
| `bun run --cwd apps/customer build:dev`   | Build the customer app with `.env.dev` (the dev deployment)             |
| `bun run --cwd apps/merchant preview`     | Serve `dist/` with `wrangler dev` after a build, honouring `_headers`   |
| `bun run --cwd apps/backoffice preview`   | Serve `dist/` with `wrangler dev` after a build, honouring `_headers`   |
| `bun run --cwd apps/web lighthouse`       | Lighthouse CI score checks against `out/` (needs a build and Chrome)    |
| `bun run --cwd packages/emails dev`       | Preview every e-mail template on port 3010                              |
| `bun run --cwd packages/emails build`     | Write `packages/emails/dist/*.html` and `manifest.json` for OneSignal   |

## Development

```
apps/        deployable applications; an app never imports another app
packages/    shared libraries; ui, i18n, api and content are all leaves for now
```

Apps import packages by workspace name and reach their own code through the `@/` alias; imports that climb two folders are forbidden. Dependency-cruiser enforces the layering (apps import packages only, packages never import apps, leaf packages import no other package). Tooling comes from `@jubstaa/config`. Commits and pull request titles follow Conventional Commits.

### Size budgets and dev smoke test

The dashboard apps load every page through `lazyPage` (`React.lazy` behind one `RouteBoundary` with spinner and retry) and split vendor code into `vendor-*` chunks (`dashboardViteConfig` in `packages/app-config`); a chunk that fails to load after a deploy reloads the page once. A new route imports its page with `lazyPage(() => import('@/pages/...'), 'Name')`, never statically. `.size-limit.ts` holds the gzip budget of each app's initial load (entry, vendor and copy chunks, CSS), set just above the measured size, and a cap for every lazily loaded chunk on its own (150 kB, just above the heaviest page); pull requests run `bun run size` after the build, so growth beyond either fails. A total for all chunks together is deliberately absent: it grows with every page and so guards nothing. When an app's initial load legitimately grows, retune its `limit` in that one file. The public landing has no size budget: Lighthouse CI measures what its visitors get (load speed, accessibility, SEO), while the dashboards sit behind a login that Lighthouse cannot reach without a scripted sign-in, so their bundle size is the guard. After each dev deploy, a `smoke` job in that deploy workflow opens the deployed hostname in a browser with the shared `playwright-smoke` workflow of deploy-actions: HTTP 200, no console or CSP errors, no serious accessibility violations. It needs no credentials and sends no writes; a manual run of a dev deploy workflow runs it too.

### Dependency overrides

The root `overrides` lift a vulnerable version that a dependency pins exactly. Each can go once that dependency stops pinning it; `bun audit` shows when.

| Package                   | Override  | Pinned by                                         | Why                                                       |
| ------------------------- | --------- | ------------------------------------------------- | --------------------------------------------------------- |
| `cross-spawn`             | `^7.1.0`  | `@hey-api/shared` 0.5.0 (`7.0.6`)                 | GHSA-ghv9-86vm-4v8m                                       |
| `js-yaml`                 | `^4.3.2`  | `@hey-api/json-schema-ref-parser` 1.4.4 (`4.2.0`) | the advisory on 4.2.0; 4.3 fixes it without the jump to 5 |
| `postcss-selector-parser` | `^6.1.6`  | `@tailwindcss/typography` (`6.0.10`)              | GHSA-rj75-hqrm-r3gf (below 6.1.5)                         |
| `ws`                      | `^8.23.1` | `miniflare` (`8.21.0`)                            | the advisory on 8.21                                      |

### Structure and naming

Code is organised by feature, not by kind: each feature folder (`apps/web/src/features/<feature>`, `apps/<dashboard>/src/pages/<feature>`) holds its components, hooks, helpers and tests, and code moves up to a shared folder only when a second feature needs it. Inside apps and features there are no `index.ts` barrels; a package exposes one public entry through its `exports` field.

`apps/web/src` is split by what a file is for:

| Folder        | Holds                                                                                                                                                                                      |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `app/`        | routes only (`page.tsx`, `layout.tsx`, metadata routes) and `globals.css`; pages compose features                                                                                          |
| `features/`   | one folder per feature (`home`, `scene`, `product`, `vpos`, `pay-link`, `cashback`, `contact`, `forms`, `consent`, `documents`, `faq`, `cards`, ...) with its UI, hooks, helpers and tests |
| `components/` | UI shared by several features: `layout` (header, footer, dark panel, page header, shared card classes), `effects` (aurora backdrop, spotlight card), `magicui` (CLI output), `seo`         |
| `hosting/`    | what the static host serves: headers, redirects, the `_headers` and `_redirects` renderer, the asset manifest rules                                                                        |
| `site/`       | site data: routes, navigation and the constants in `site-settings.ts`                                                                                                                      |
| `lib/`        | generic helpers with no feature (`format`, `image-loader`, `jsonld`, `metadata`)                                                                                                           |

- Every file and folder name is `kebab-case`: components (`site-header.tsx`, one per file), hooks (`use-thing.ts`), every other module and its test (`<name>.test.ts(x)` next to its subject). Framework names stay as they are (`page.tsx`, `layout.tsx`, `[slug]`, `(group)`, `*.config.ts`), and generated code under `src/generated` is never renamed.
- Route folders keep the public URL segment, so some are Turkish (`iletisim`, `todeb-hakem-heyeti`); everything else is English.
- E-mail template file names are also the template id in `manifest.json` and in the OneSignal upload.

The shared ESLint preset of `@jubstaa/config` checks these names (`unicorn/filename-case` and `check-file/folder-naming-convention`). Code written by the shadcn CLI (`packages/ui/src/components`, `src/hooks`, `apps/web/src/components/magicui`) is passed as the preset's `generated` globs, so it stays as the CLI writes it.

### Backoffice

Develop against the real API (`https://api.bishy.com.tr`, a `test-api` host is planned): `bun run --cwd apps/backoffice dev`, port 5174. The auth cookies are host-only and `SameSite=Strict` on the API host, so sign-in works from the deployed test hostnames (`test-employee.bishy.com.tr`); on `localhost` the browser treats the API as cross-site and drops them. MSW handlers in `packages/mocks` are used by the tests only.

The app contains only its resource map (`src/resources.ts`), its pages, its routes and its login copy; the Refine tree, services, login page, 404 page, bootstrap, Vite, Vitest and ESLint setup and the `_headers` plugin live in `packages/dashboard` and `packages/app-config`. Adding a resource is an entry in the map (operation, filter and sort parameters, permissions), an entry in `src/refine-resources.tsx` (route and menu label) and the pages.

```ts
customers: {
    list: { call: employeeCustomerGetCustomers, filters: { name: 'FullNameQuery' }, sorts: { createDate: 'CreateDate' } },
    one: employeeCustomerGetCustomerById,
    update: employeeCustomerUpdateCustomer,
    permissions: { list: 'DisplayCustomer', show: 'DisplayCustomerDetail', edit: 'UpdateCustomer' },
}
```

#### What the API looks like

- Operations: 347 in the generated client, 195 of them `employee*` (`/Employee/<Resources>`, `[Authorize(Policy = Access, Roles = Employee)]`). Most are the five CRUD calls per resource (`GetX`, `GetXById`, `CreateX`, `UpdateX`, `DeleteX`) plus a few reports and downloads. There is no `/Admin`.
- Lists are plain `GET` with query parameters, not POST search bodies: `PageIndex` (starts at 1), `PageSize` (1 to 100, default 20), `SortBy` (one property name of the entity, evaluated by Dynamic LINQ, so only entity properties such as `CreateDate` are safe), `IsDescending`, and resource specific filters (`FullNameQuery`, `Status`, `StartDate`, ...). The answer is `{ pageIndex, hasNextPage, itemCount, maxPageCount, items }`. `Create` returns the new id as a string, `Update` and `Delete` return an empty body. `Update` replaces the whole record.
- Errors: `{ "error": "<message>" }` for 400 and 422 (validation, the message is already localized), an empty body for 401 and 403, `ProblemDetails` for model binding failures.
- Auth in cookie mode: every request sends `X-Auth-Mode: cookie`, `X-Requested-With: XMLHttpRequest` and `credentials: 'include'`; the backend sets `__Host-bishy_at` and `__Secure-bishy_rt` (HttpOnly, Secure, SameSite=Strict) and answers a token body without the tokens. An employee signs in in two steps: `POST /Auth/Login` (e-mail, password) returns a `LoginVerify` session and e-mails a code, `POST /Auth/Login/Verify` (code, password) returns the access session. `POST /Auth/Cookie/RefreshToken` and `/Auth/Cookie/Logout` replace the body-token endpoints. Auth operations also take `Device-Id`, `Platform-Type: 1` and `User-Type: 1`.
- Permissions: `GET /Employee/Users/Profile` returns `permissions: string[]` of keys (`DisplayCustomer`, `DisplayCustomerDetail`, `CreateX`, `UpdateX`, `DeleteX`); the backend checks one key per operation, so the resource map names the key of each action instead of deriving it. A customer detail carries permission ids (uuid), a different thing.

#### Decision record

- Framework: Refine core (`@refinedev/core` 5) with `@refinedev/react-router` (React Router 7) for routing, `@refinedev/react-table` on TanStack Table 8 for lists and `@refinedev/react-hook-form` for forms. Refine has no TanStack Router binding; its router adapters cover React Router, Next.js and Remix only, so the backoffice uses React Router while the marketing site stays on Next.js. The adapters pin `react-router ^7` and `@tanstack/react-table ^8`, so Renovate must not move them to 8 and 9 on its own.
- UI kit: shadcn/ui for every dashboard app. Untitled UI was dropped because its free tier has no auth, OTP or dashboard blocks and its paid blocks cannot be reproduced; shadcn/ui has those blocks, Refine publishes a shadcn registry, and the landing redesign uses the same tokens. Components come from the shadcn CLI into `packages/ui/src/components`; the data table, filters, forms and chart cards are assembled once in `packages/dashboard` on TanStack Table 8, react-hook-form and Zod. Ant Design (`@refinedev/antd`) writes the least code for a single admin app but adds a second component library, a second theme system and a CSS-in-JS runtime to a monorepo that already ships Tailwind 4. Refine's adapter needs TanStack Table 8, so the data table uses the 8 API. Charts show only what an existing endpoint returns: a card with no data source renders the empty state, never invented numbers.
- Data layer: `@refinedev/simple-rest` builds REST URLs (`/<resource>?_start=&_end=`, `X-Total-Count`) and `@refinedev/nestjsx-crud` and the other maintained providers assume other query dialects, none of which match PageIndex/PageSize/`<Field>Query`/`{ items, itemCount }` or the generated, validated SDK. `createResourceDataProvider` is one small provider over a declarative resource map that calls the generated operations; the filter and sort parameters of every resource are data, and an unmapped field fails loudly.
- Auth: Refine auth provider on the generated login operations; the profile is fetched once per minute through TanStack Query and serves `check`, identity and permissions. Refresh follows the mobile app: the non-secret `expireDate` of every login and refresh is kept in memory, in `sessionStorage` and shared with the other tabs through a `BroadcastChannel`, and a client interceptor refreshes before a request when it has passed (one refresh for concurrent requests) and retries a 401 once. Refresh needs no password in the first minutes after the expiry (customers 1 minute, employees and brands 10, as in `RefreshTokenCommand`); after that a dialog asks for the PIN or password, every second wrong try adds a hint, a 401 to the PIN signs out. When the refresh answers 401 or 404 and no other tab refreshed meanwhile, the session ends and the app goes to the login page; a server or network error keeps the session and offers a retry.
- Colour scheme: the three dashboards are always light, with no theme switch; `color-scheme: light` in `tokens.css` and the `color-scheme` meta of each `index.html` keep form controls and scrollbars light on a dark system too, and the dashboards ship no inline script, so their CSP allows `script-src 'self'` only. The landing keeps its own fixed light design, whose security section turns dark and back as the visitor scrolls.
- Shared by design: everything that is not about employees lives in packages (`dashboard`, `auth`, `mocks`, tokens in `ui`, copy in `i18n`); the app imports packages only.
- Support (`/support`): the account manager of the profile and the fixed Bishy Payment corporate support contact of the old panel.
- Tax exemption (`/tax-exemption`): client-only calculator, `meal x employees x months x days x exemption / 100` as in the old panel, tested in `calculate-annual-savings.test.ts`; it shows a dash until all five fields are filled (the old panel showed NaN).
- Left out on purpose: the old Brand Excel list and upload (the spec has only `POST /Brand/BrandExcels` without a file part and no list) and the old Report page (a placeholder). The old home charts were demo data and are gone; only the real notification counts remain.

#### Customer 360

- `/customers/show/:id` is a layout (`CustomerLayout`) with the actions Call (`employeeCallStartCall`), Add wheel chance, Send SMS and Send notification, each behind a `ConfirmDialog` and its permission key (`StartCall`, `CreateUserFortuneWheel`, `CreateSms`, `CreateNotification`), and route-based tabs (`TabNav`): General with the identity (KYC) block, Permissions (the granted permissions by name; the edit form has the checkbox groups of `employeeCustomerGetPermissions`), Accounts, Bank accounts, Cards, Wheel actions, Feedbacks, Notes (list, add, delete), SMS, Notifications, Logins and Reference codes. A tab is shown only when the employee may list its resource. The tab lists are the existing resources or new map entries scoped by one pinned filter (`ResourceListPage` `scope` and `embedded`).
- Ids: `UserId` filters take `customer.userId`; `CustomerId` filters (bank accounts, feedbacks) take `customer.id`. This follows the parameter names and the feedback `customerId`, and is not stated in the spec.
- SMS and notification send forms use the Template or Manual tab (`ModeTabs`, `TemplateFields`). Templates come from `GET /Employee/SmsTemplates/Parameters` and `GET /Employee/NotificationTemplates/Parameters` (both are in the spec now); one input per template parameter, posted as `parameters[{tag, value}]`. Sending is confirmed first.
- No by-id operation exists for cards, SMS or notifications, and the bank account and note by-id answers equal their list rows, so these tabs have no detail page; the list rows carry every field.
- Uncompleted customers (`/uncompleted-customers`): list with filters and date range, detail with the identity block and the notes of the user (add note page). The row id is the `userId`. The Excel download of this list is part of the reports work package.
- Feedbacks: unanswered feedbacks have a Send SMS link (customer SMS form) and Send default response (saves with `response: null`, which the backend is assumed to read as "use the default response"; the old panel cleared the response the same way).

#### Gaps and next steps

- The published spec does not contain cookie mode yet: the committed client has no `/Auth/Cookie/*` operations and types the login answer as a `Token` with tokens, which cookie mode does not send (the backend branch with the cookie filter is not deployed). `packages/auth` calls the cookie endpoints through the generated client and parses the answer with a small schema; once the backend publishes them, `bun run api:sync` removes the gap.
- A session cookie is host-only and `SameSite=Strict`, so the dev deployment can sign in only once it has a hostname under `bishy.com.tr` (`test-employee.bishy.com.tr`), which must also be in the backend CORS and CSRF allow lists with credentials. No route or hostname is attached yet.
- `GET /Employee/Transactions` needs an `AccountId` (without it the answer is empty), so the transactions are a nested table on the account page (`useDataTable` takes `permanentFilters`, `ShowPage` takes children) with a detail page, and are hidden from the menu. The menu shows the unresolved feedback and new call request counts as badges (`meta.badge` of a Refine resource is a component). Account details have no owner or currency name.
- Sorting is enabled only on `CreateDate`, the one property every entity has; other columns need their entity property names confirmed with the backend.
- Remaining resources (cashbacks, cards, banks, notifications, SMS and feedback templates, reports) are map entries plus pages; images are sent inline as base64 in the JSON body (there is no upload operation), which `ImageFormField` does; an existing image is kept by sending its current address back. Localized records (`localizations[]`, Turkish required, English optional) use `LocalizationFields` on `useFieldArray` and `useResourceForm`, which keeps one form component for create and edit. List and show pages are `ResourceListPage`, `ShowPage` and `RecordActions` from `packages/dashboard`; `FormPage` takes a `confirmation` for irreversible submits; `collectionHandlers` in `packages/mocks` serves a mocked collection.
- The shared table has text, select and date filters. A date range is two filter-only columns (`dateRangeColumns`, ids `from` and `to`, hidden from the table and the column menu); the data provider turns a picked day into the start or the end of that day in the browser's time zone for every `Start...Date` and `End...Date` parameter.
- The bundle is one 1.3 MB chunk; route level `lazy()` and a split of the Recharts chunk are the first optimization.

### Merchant

Develop against the real API (`https://api.bishy.com.tr`, a `test-api` host is planned): `bun run --cwd apps/merchant dev`, port 5175. The auth cookies are host-only and `SameSite=Strict` on the API host, so sign-in works from the deployed test hostnames (`test-brand.bishy.com.tr`); on `localhost` the browser treats the API as cross-site and drops them. MSW handlers in `packages/mocks` are used by the tests only. It is a second app on the shared packages: `src/resources.ts` (resource map), `src/refine-resources.tsx` (routes and menu), `src/routes.tsx`, the brand pages and the copy (`merchant` namespace of `packages/i18n`). Hostnames come later (`test-brand.bishy.com.tr`, `brand.bishy.com.tr`); no route is attached.

#### What the brand API looks like

- `/Brand/*` is tiny: two operations in the generated client, `GET /Brand/Users/Profile` (`brandUserGetUserProfile`) and `POST /Brand/BrandExcels` (`brandBrandExcelImportBrandByExcel`), both `[Authorize(Policy = Access, Roles = Brand)]`. There is no brand report, dashboard, campaign, branch, sales or transaction operation, and the `/Customer/*` and `/Employee/*` operations are role gated, so a brand user cannot call them.
- Sign in is the employee flow: `POST /Auth/Login` with `User-Type: 2` (`LoginCommand` takes the non-customer branch: a six digit code is e-mailed, the user name is the e-mail address), then `POST /Auth/Login/Verify`, with the same `/Auth/Cookie/*` refresh and logout. `packages/auth` already knows the `brand` user type. The password is asked again at refresh once the access token is more than 10 minutes expired, like employees (`RefreshTokenCommand`).
- The profile (`GetBrandUserByTokenViewModel`) has id, name, surname, title, e-mail, phone, image and the account manager (`employee`: name, surname, e-mail, phone). It has no `permissions`, although the query loads `Role.RolePermissions`; `permissionsOf` therefore returns an empty list.
- Usable `/Common/*` operations (only `[Authorize(Policy = Access)]`, scoped by the user type of the token): `GET /Common/Notifications` (`PageIndex`, `PageSize`, `SortBy`, `IsDescending`, `TitleQuery`, `ContentQuery`, `StartDate`, `EndDate`, `Status`; entity sort properties are `CreateDate`, `IsRead`), `GET /Common/Notifications/UnreadCount`, `PUT /Common/Notifications/UpdateAsRead` (array of ids), `DELETE /Common/Notifications/{id}`, `DELETE /Common/Notifications` and `PUT /Common/Users/Password` (current password and new password twice).

#### Delivered

- Shell with the permission-gated menu, dashboard, notifications and profile pages. A resource opts in to "every signed-in brand user" with `permissions: { list: true }` in the resource map; an unmapped action is still denied, and a permission key works as in the backoffice once the profile returns permissions.
- Dashboard: the unread and total notification counts. The backoffice's KPI cards come from `/Employee/Reports/Dashboard`; no brand equivalent exists, so these two numbers are all the API offers.
- Notifications: server-side pagination, title and content filters, sorting by date and read state, mark one or every unread row of the page as read, delete one (confirmation) or delete all (confirmation). There is no `GET /Common/Notifications/{id}`, so there is no show page; the row already carries the whole notification.
- Profile: the user and the account manager, a picture upload (`PUT /Common/Users/Profile` with the base64 `image`; the only field the backend changes), the SMS and e-mail preferences read-only (update fails for brand users, see below) and the password form (the new password is typed twice and checked before the request; the API message is shown when the current password is wrong).

#### Gaps and next steps

- Backend asks, in order of value: (1) the brand profile returns `permissions` (the view model drops them); (2) read operations a merchant needs (campaigns or cashbacks of the brand, branches, sales or transactions, users of the brand) under `/Brand/*`, with the usual list conventions; (3) the payment file import is unfinished: the controller never assigns `Model` to the command, nothing calls `SaveChanges`, `FileUrl` is empty, the validator is empty, the model has a required `UploadProcessDate` while the command treats it as optional, and the published spec types the body as the model only, without the file, so the generated client cannot send it; there is also no operation to list uploads. No page was built on it.
- `UpdateCommunicationSettings` and `CreateNotificationRequest` are listed as brand permissions, but their commands look up `context.Customers`, so they fail for a brand user; `GET /Common/CommunicationSettings` should work when a settings row exists, which makes the read-only block of the profile possible, and update needs the backend to resolve the brand. `PUT /Common/Users/Profile` only changes the picture (`image`), which needs the image field of the backoffice plan.
- The notification list has no date range filter (`StartDate`, `EndDate`) because the shared table has text and select filters only; `NotificationType` has nine values whose names are not in the spec, so the type is not shown.
- Hostnames: the session cookie is host-only, so the dev deployment can sign in only on `test-brand.bishy.com.tr`, which must be in the backend CORS and CSRF allow lists with credentials.

### Customer

Develop against the real API (`https://api.bishy.com.tr`, a `test-api` host is planned): `bun run --cwd apps/customer dev`, port 5176. The auth cookies are host-only and `SameSite=Strict` on the API host, so sign-in works from the deployed test hostnames (`test-app.bishy.com.tr`); on `localhost` the browser treats the API as cross-site and drops them. MSW handlers in `packages/mocks` are used by the tests only. Hostnames come later (`test-app.bishy.com.tr`, `app.bishy.com.tr`); no route is attached.

The app keeps its screens, routes, nav items and the `customer` copy namespace. It uses React Router 7 directly with the cookie session core of `packages/auth` (`userType: 'customer'`), TanStack Query with the generated `*Options`, and the shared shell, `DataList`, `useQueryTable`, filters, pagination, `PasswordForm` (PIN variant), `KpiGrid`, `PageHeader`, `StateMessage`, `GuestRoute` and `SessionRoute` of `packages/dashboard`. Refine is not used here: the backoffice and merchant shells now take their navigation, user menu and login completion as props, and `RefineShell` feeds them from Refine.

#### Adding a feature to the customer app

- Routes: each feature owns one module in `apps/customer/src/routes/` that exports `RouteObject[]` (`money`, `instruments`, `account`, `support`, `friends`, `rewards`, `guest` before sign in, `core` for the rest); `routes/index.tsx` spreads them and `app.tsx` calls `useRoutes`, so a feature never edits `app.tsx`. Pages that need the session services call `useServices()`.
- Menu: each feature owns one module in `apps/customer/src/menu/` that exports `MenuEntry[]` (id, label, icon, path, the areas `home`, `menu` and `transfers`, optional `when` on the profile and the currency types of the accounts). The home quick actions, the `/menu` page and the `/transfers` hub read the registry in `menu/registry.ts`; the bottom navigation is fixed (Home, Transfers, Menu, Profile).
- Copy: each feature owns one file in `packages/i18n/src/messages/tr/` (`customerMoney`, `customerInstruments`, `customerAccount`, `customerSupport`, `customerFriends`, `customerRewards`, shared copy in `customerShared`) that `customer.ts` spreads, so the typed keys stay `customer.<group>.<key>` and a test fails when two files define the same group.

#### What the customer API looks like

- Sign in (`LoginCommand`, `LoginVerifyCommand`): `POST /Auth/Login` with `User-Type: 0`, `username` = dial code and number without separators (`+905551234567`), `password` = six digit PIN; the backend sends an SMS code through VePara; `POST /Auth/Login/Verify` takes the code and the PIN again. The same cookie endpoints refresh and log out. A customer session refreshes without the PIN only during the first minute after the access token expired; later the backend asks for the PIN (`RefreshTokenCommand`), the shared client cannot supply it, so the user is sent to the login page. The refresh keeps the row, so the VePara token survives it.
- Profile (`GET /Customer/Users/Profile`): `permissions` are permission ids (uuid) of `CustomerPermissions`, not keys, and each operation checks one id server side and answers 403 without it, so the app does not hide screens by permission.
- Lists: transactions and the account list use `PageIndex`/`PageSize` and `{ pageIndex, hasNextPage, itemCount, maxPageCount, items }`; cards and cashbacks name the parameters `pageIndex`/`pageSize`. Customer lists have no sorting.
- Transactions (`GET /Customer/Transactions`): an `AccountId` of the user's individual account is required, otherwise the answer is an empty page without an error; filters `SearchQuery`, `TransactionType` (0 to 11), `Sign` (`+` or `-`), `StartDate`, `EndDate`; `CardId` is not used for VePara accounts. `amount` is already signed.
- Accounts (`GET /Customer/Accounts`) includes rows with `isCreated: false` and a point account; every call asks VePara and writes the balance, so the app caches it for 30 seconds. `lastTransactions` serves the recent list of the home page. `Summary` is computed from the local database only, so VePara backed accounts may show smaller numbers than the balance; treat it as uncertain.
- Cashback: `/Customer/Cashbacks` lists active campaigns, not earned amounts; the earned amount and points come from `Summary` (`incomingCashBack`, `earnedPoints`).
- Fees and limits: `GET /Customer/Accounts/Default/Limits` (and the public `GET /Common/Accounts/Limits`) answer `{ limits, fees }` but the spec types them `unknown`; `limitsResponseSchema` in `packages/api` parses them and a type test fails once the spec is typed.
- Security finding: on the web platform (`Platform-Type: 1`, a claim of the token) `GET /Customer/Cards` returns at most one card in the detail shape of `GET /Customer/Cards/{id}`, including the full card number and the security code (a `TODO: Remove After Front Completed` branch), and the list shape of the app platform carries the decrypted full number too. The spec types the answer `unknown`; `cardsResponseSchema` keeps only the summary fields. The app shows the last four digits only and never renders the security code. The backend should stop returning both to the web.
- Profile changes: `PUT /Common/Users/Profile` changes the picture only; e-mail and phone change are two step flows with a code (`PUT /Customer/Users/Email` and `/PhoneNumber`, then `POST .../Verify`); the PIN change is `PUT /Common/Users/Password` (six digits, repeated). Errors use the `{ "error": "<message>" }` contract.

#### Delivered

- Login (phone, PIN, SMS code), session bootstrap through the cached profile, route guards, sign out that is confirmed by the server, 404 page.
- Home: balance hero card, shortcuts, cashback and point summary, cards, latest transactions, with skeleton, empty and error states.
- Cards (list and detail with the number masked), transactions (server side pagination, search, type, direction and date range filters), fees and limits, profile (details, PIN change, sign out).
- Send money (`/send`): recipient by phone, e-mail, account code, IBAN (checked with `ibantools`, holder name required) or friend, amount with a Turkish decimal comma, review with recipient, amount, fee and total, confirm, success or error; the steps live in the reusable `money/MoneyFlow` (a request, deposit or withdraw flow supplies its own start step and the four token calls). The transfer API takes no PIN or code, so the app has no verification step; leaving the review calls the cancel operation and the confirm button is guarded against double submits.
- Transaction detail (`/transactions/:id`, linked from every row) with the receipt (sender, receiver, IBAN) and a print button.
- Notifications (`/notifications`, newest first, ten per page, mark one or the page read, delete one or all after a confirm) with the unread count on a bell in the header, and the SMS and e-mail communication preferences on the profile page.
- Campaigns (`/cashback`, linked from the home page summary: discount, cap, validity, terms) and the FAQ (`/faq`, linked from the profile), the latter read with `Platform-Type: 1`. The discount type is read as 0 percent and 1 fixed amount, which the spec does not state.
- Money requests (`/requests`): incoming requests with pay (the same review and confirm steps, `customerTransferCreateFiatTransferWithTransferRequest` then the transfer complete call) and deny (confirm dialog, the sender may ask again), sent requests with cancel, and a new request flow (`/requests/new`, phone, e-mail or account code) on the shared `MoneyFlow`.
- Withdraw (`/withdraw`: saved bank account, amount, fee and total review, confirm; `customerTransferCreateFiatWithdraw` and its amount, complete and cancel steps) on the shared `MoneyFlow`, and deposit (`/deposit`) as the contracted bank accounts with a copy button for the IBAN. Card deposit is not built: `customerTransferCompleteFiatDeposit` answers a bare string with no documented meaning (payment page or reference), and bank accounts and cards cannot be added on the web yet.
- First-visit guided tour of the home page with `driver.js` (dimmed page, highlighted element, Turkish popover with next, previous and skip, Escape closes it), shown once (flag in `localStorage`, guarded by try and catch) and replayable from the profile page; animations are off under `prefers-reduced-motion`. The steps copy the texts of the mobile app showcase; only the profile step has a target on the web so far (account switching, stories, the fortune wheel, QR payment and the extra menu do not exist here yet).
- Forgot PIN (`/forgot-password`, linked from the login): phone, SMS code with a 60 second resend countdown (the resend calls the forgot operation again, because `authResendVerifyCode` needs the refresh token that cookie mode keeps out of the page), new PIN twice, success and back to login. The same shared `ForgotPasswordPage` serves the back-office and merchant logins (`Şifremi unuttum`: e-mail, code, new password) because the three operations are shared by all user types. The temporary tokens of the chain travel as HttpOnly cookies; the page never sees or stores the PIN beyond the form.
- Shared tokens, axe checks on every page, no horizontal scroll on phones (the transaction list is a list, not a table).

#### Gaps and next steps

- Money movements, each as its own PR with the operations it needs: card deposit and withdraw by QR (`customerTransferCreateFiatDeposit`, `customerTransferCreateFiatWithdrawWithQr`, with `customerBankCard*`), precious metal buy and sell; also the fortune wheel (`customerFortuneWheel*`, `customerUserFortuneWheel*`), market (`customerProduct*`, `customerOrganization*`), friends and invitations (`customerFriend*`), feedback and support requests, card actions (`CustomerCard` status, auth settings, activation, lost or stolen), account creation, e-mail and phone change.
- The receipt has no PDF endpoint in the spec (`/Receipt/{id}` answers JSON), so the receipt page offers the browser print dialog (print styles hide the shell) to save a PDF.
- Transactions are shown for the default account only; the account switcher needs a select filter fed by the accounts query.
- The bundle is one 1.2 MB chunk (Recharts); route level code splitting is the first optimization.
- Customer permission ids are not mapped, so a 403 shows the generic error state.

### Content

The legal and documentation prose lives byte for byte in `packages/content/src/<kind>/<slug>.mdx` (kinds `legal`, `docs`, `blog`, `press`, `projects`; only long legal documents are MDX, the inner pages such as `/about-us` and `/iletisim` are TSX components with their copy in `packages/i18n`); `content.manifest.json` records the sha256 of every body and the file it was taken from, and `content.source-text.json` holds the visible text each document must render. Tests fail when a body differs from its manifest entry or when its rendered text differs from that text, so edits are deliberate: change the MDX, then run `bun run content:manifest`. Front matter is read by `remark-mdx-frontmatter` inside `@next/mdx`; the plugins are passed by absolute path because the loader resolves them from its own folder. The app-store reviews are not shown, so there is no `reviews.json`.

### API client

The client in `packages/api/src/generated` is committed, exactly as written by `@hey-api/openapi-ts`, so build, lint and tests need no secrets and spec changes show up as reviewable diffs. The spec itself is not stored: `bun run api:sync` lets the generator read `https://api.bishy.com.tr/openapi/v1.json` with HTTP Basic auth, taking `OPENAPI_BASIC_USER` and `OPENAPI_BASIC_PASSWORD` from the environment or a gitignored `.env` at the repository root. The `API sync` workflow runs on demand (`gh workflow run api-sync.yml`) and opens or updates a pull request when the output changed; set both names as repository secrets (it skips with a notice until then). Responses and requests are validated with the generated Zod schemas. The few operations whose response is still untyped in the spec (today `/Common/Accounts/Limits`) are read through `packages/api/src/backend-schemas.ts`; typecheck fails once the spec types them, which is the signal to delete the stub. See `packages/api/README.md`.

### Errors

The three dashboard apps share one error model in `packages/dashboard/src/errors`; no error tracking SDK is used. `classifyError(value)` turns anything thrown into an `AppError` with a `kind` (`network`, `timeout`, `unauthorized`, `forbidden`, `notFound`, `conflict`, `validation`, `rateLimited`, `blocked`, `server`, `unknown`), the HTTP `status`, a Turkish `message`, `fieldErrors`, an optional `supportCode`, `retryAfterSeconds`, `retryable` and `outcomeUncertain`. The text comes from typed keys in `packages/i18n` (`errors.*`); the backend `error` text (or the `detail` of a problem response) is used only for 400, 409, 422 and 423, never for 5xx, and HTML or other non-JSON bodies (a Cloudflare challenge page) are ignored. Both `{ "error": "..." }` bodies and RFC 9457 problem details (`errors` map per field, `traceId`) are read, and `x-request-id` or `traceparent` becomes the "destek kodu" shown on server errors; nothing is invented when the backend sends none.

- Messages: `apiErrorMessage(error)` (from `@bishy/dashboard/kit`) is the one function that returns the text of an error; `{ moneyFlow: true }` makes a network, timeout, 502 or 504 failure read "İşlem sonucu belirsiz, işlemlerini kontrol et." because the money may already have moved. A client-side message thrown into a flow is a `UserFacingError`.
- Queries and mutations: `createQueryClient` retries only network, timeout and 5xx failures (twice) and never a 4xx. A failed mutation toasts the classified message unless it has its own `onError` or `meta: { silent: true }`, which a mutation sets when the page already shows the error inline; queries never toast, the page shows an inline `StateMessage` with a retry (a 403 shows "Yetkin yok" without one). TanStack's `onlineManager` pauses queries and mutations while offline and `OfflineBanner` says so; a 401 stays with the refresh flow of `packages/auth`.
- Forms: the data provider hands `fieldErrors` to Refine, which calls `setError` on the matching react-hook-form field; the login, PIN and OTP steps show the message inline.
- Routes: `RouteBoundary` wraps every route tree with a retry and a way home, a failed lazy chunk reloads the page once (`vite:preloadError`), and `CrashBoundary` in `mountDashboard` replaces a crashed app with a page that reloads.

### Assets

The artwork is kept untouched and only what the implemented pages reference is committed. Thirty-one files (2.4 MB: the logos, store badges, hero mockup, icons, the artwork of the home sections, the Bishy Kart, cashback, Sanal POS and Link ile Öde pages, and the three TÖDEB Hakem Heyeti documents under `docs`) are committed under `apps/web/public`, and `assets.committed.json` records the sha256 of each; a test fails when a committed file differs from it or when no code references it. Images stay under 1 MiB; files under `docs/` may reach 2 MiB because the arbitration board brochure is 1.07 MiB. `bun run assets:sync <source public dir>` copies the files the code references from a source `public` folder and rewrites the manifest. Maven Pro comes from `@fontsource-variable/maven-pro`. The Turkish pages show the English store badges (`*-en.png`).

### Pages and data

`next build` writes the whole site to `apps/web/out`. The home page and every data page (`/cashback`, `/bishy-card`, `/fees-and-limits`, `/faq`) load their own endpoint through `packages/api` (`loadCashbacks`, `loadCardTypes`, `loadLimits`, `loadFaqs`) while the build prerenders them, so a page fetches only what it shows: the home page two endpoints, each other page one. FAQ structured data is emitted only on the pages that show the questions (`/faq` and `/cashback`). When the API is unreachable, answers an error or answers a challenge page instead of JSON, the build does not fail: it logs `Build warning: <section> could not be loaded from the API` and renders that section in its empty state. Check the build log of every deploy for that warning, because the deployed pages keep the empty state until the next successful build.

The sales contract (`/docs/mesafeli-satis-sozlesmesi`) is prerendered with empty placeholders. The mobile app opens it with query parameters; a small client component reads them with `useSearchParams` inside `Suspense`, renders them as text only (trimmed, at most 200 characters) and shows the Turkish notice when any parameter is present. The page is `noindex`, absent from the sitemap, sent with `Cache-Control: no-store` and never loads the Meta pixel.

Blog, press and project posts have index pages but no detail route: a static export needs at least one generated path per dynamic route, and no post exists yet. Add the `[slug]` route together with the first post.

### SEO and security

- Metadata API with `metadataBase`, title template, canonical per page, Open Graph and Twitter cards, icons, manifest and theme color; `sitemap.ts`, `robots.ts` and `manifest.ts` are static metadata routes (`force-static`) generated at build from `src/site/site.ts`, and a test fails if a listed route has no page.
- JSON-LD (Organization, WebSite, MobileApplication, FAQPage, BreadcrumbList, Article) goes through one escaping helper.
- Legacy `/tr` and `/en` URLs and the former `/minted-docs/*` documents redirect through the typed list in `src/hosting/redirects.ts`; dev is `noindex` through `X-Robots-Tag` and `robots.txt`. Static hosting cannot redirect by host, so `www` is served as is and the canonical URLs point at the apex.
- Headers and CSP (`src/hosting/headers.ts`, applied by `scripts/edge-files.ts` after every build, which writes `out/_headers` and `out/_redirects` from `src/hosting/redirects.ts`): HSTS without preload, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, COOP, CORP, `X-Frame-Options`, no long-lived cache rule (chunks under `/_next/static/*` keep the platform's ETag revalidation, so a chunk a deploy removed is never cached as a 404 for a year), and `no-store` plus `noindex` for the contract path. The CSP comes in two parts that the browser enforces together. The `_headers` CSP holds what a `<meta>` policy cannot (`frame-ancestors`, `upgrade-insecure-requests`) plus `object-src` and `base-uri`. Each exported HTML page carries a `<meta http-equiv="Content-Security-Policy">` right after its charset (`src/hosting/with-page-policy.ts`, `htmlparser2`) with the rest: `default-src 'self'` and a `script-src` without `'unsafe-inline'` that lists the sha256 of each of the page's inline scripts (Next's flight data and bootstrap; JSON-LD data blocks never run and are skipped) and of the Meta pixel snippet that `next/script` injects after consent. Nonces need a server, and the hashes cannot live in `_headers`: a page has up to about 35 inline scripts, which overflows Cloudflare's 2,000-character header line, and Cloudflare drops such a line silently. Cloudflare's JavaScript Detections script is blocked by this policy (Cloudflare can only add nonces to it) and is excused by the dev smoke. Zod runs `jitless` (in `@bishy/api` and the form schemas), so validation never needs `eval`. A unit test asserts the generated files and the Cloudflare limits (100 header rules, 2,000 characters per header line, 2,000 static and 100 dynamic redirects, 1,000 characters per redirect line). After a build, `bun run test:export` serves `out/` through `wrangler`'s asset worker and checks that every page, and the 404 page on an unknown path, carries one policy that allows each of its inline scripts.
- `/.well-known/security.txt` expires on 2027-11-29; a test fails after that date so it is renewed.
- Forms: the contact and Sanal POS application forms contain no server code of their own. The browser validates with Zod and react-hook-form and posts straight to the backend through `packages/api` (`commonContactCreateContact`, `commonVposApplyCreateVposApply`, `Accept-Language: tr`); `apps/web/src/features/forms/submit.ts` turns the answer into a Turkish success or error state and never throws. The API origin is added to `connect-src` at build time from `API_URL`.
- Site settings: the store links, the social profiles and the Meta pixel id are constants in `apps/web/src/site/site-settings.ts`, the single source for the footer, the contact page, the store badges and the JSON-LD (`sameAs`, MobileApplication). They are identical in dev and production and are not secrets, so they are not environment variables.
- Meta pixel and consent: there is no analytics. The Facebook pixel (ads) loads through `next/script` with Meta's official snippet only after the visitor accepts in the consent banner; declining or not choosing never loads it. The choice is stored in `localStorage` (`bishy_marketing_consent`). `PageView` is sent on load and on every client-side navigation (`usePathname`), and `VPosApplyCompleted` after a successful Sanal POS application, without any personal data. `/docs/mesafeli-satis-sozlesmesi` never loads the pixel because its query string carries personal data. The CSP allows `connect.facebook.net` and `www.facebook.com` for it.
- Pipeline: Lighthouse CI asserts performance at least 0.9, accessibility and best practices at least 0.95 and SEO 1.0. Component tests run axe in happy-dom, which does not cover colour contrast; Lighthouse does.

## Backend requirements

The web app has no server code, so the backend project has to do what the removed Worker routes did:

- CORS: allow the origins `https://test.bishy.com.tr` and `https://bishy.com.tr` on `POST /Common/Contacts` and `POST /Common/VposApplies`, including the preflight (`Content-Type` and `Accept-Language` request headers). This is backend configuration, not code of this repository.
- Turnstile: verify a token on the contact and Sanal POS endpoints through Cloudflare siteverify. The widgets `bishy-web-dev` and `bishy-web` exist in the bishy Cloudflare account and their site keys are in the Cloudflare dashboard. The web app adds the widget back, with a `turnstileToken` in the request body, once the backend accepts it.
- Rate limiting: limit requests per IP on those two endpoints and answer `429` when the limit is hit; the forms show a "too many attempts" message for it.
- Logout (backoffice and later apps): `POST /Auth/Cookie/Logout` must clear both cookies (`Max-Age=0`, same names, paths and attributes) even when the access token has expired, accepting the refresh cookie instead. The HttpOnly cookies cannot be removed by the client, so the app treats a logout as done only when the server confirms it (or when the refresh is refused too); any other failure keeps the user signed in with an error toast.
- Errors: the dashboard apps would like `400` and `422` as RFC 9457 problem details with a per-field `errors` map and an `x-request-id` (or `traceparent`) header on every response; both are read when present (see [Errors](#errors)). `400` and `422` make the web forms ask the visitor to check their details (the generated `ErrorResponse` carries a single `error` string, so no field level errors are mapped); any other failure shows a "try again later" message.

## Deployment

Environments run on Cloudflare (zone `bishy.com.tr`) as Workers static assets: `wrangler.jsonc` has an `assets` block (`directory: out`, `not_found_handling: 404-page`) and no `main`, so there is no Worker script, KV namespace or other binding. A merge to `main` builds with `.env.dev` and deploys `bishy-web-dev` on `test.bishy.com.tr`. The backoffice is a second assets-only Worker (`apps/backoffice/wrangler.jsonc`, `not_found_handling: single-page-application`, `_headers` written by the Vite build through `packages/app-config`): the merchant and customer apps are the third and fourth, built the same way. One reusable workflow, `deploy-dashboard.yml`, builds and deploys any of the three to its dev or production Worker (`bishy-<app>-dev`, `bishy-<app>`) and smoke-tests the dev hostname. `deploy-dashboards-dev.yml` calls it on a push to `main` for each app whose files (or a package, `bun.lock` or the workflows) changed, found with `dorny/paths-filter`, and for all three on demand; `deploy-dashboards.yml` deploys one or all of them to production on demand only. None has a route or custom domain yet. A release tag (cut by release-please, one version for the repository, manifest mode) builds with `.env.production`, uploads a version of `bishy-web` on `bishy.com.tr`, then promotes it to 100 percent in a job on the `production` GitHub environment, where required reviewers can be added. The Rollback workflow serves the previous production version or a given version id.

Deploy jobs are skipped until `CLOUDFLARE_DEPLOY` is `true`.

The data pages are built from the API, so there is no schedule: when the back-office data changes, trigger a deploy by hand.

```sh
gh workflow run deploy-dev.yml
gh workflow run deploy.yml --ref v1.0.0
```

The second command rebuilds and promotes the given release tag; the first rebuilds `main` for dev.

One time setup:

1. Repository variable `CLOUDFLARE_DEPLOY` set to `true`; repository secrets `CLOUDFLARE_API_TOKEN` (Workers Scripts edit) and `CLOUDFLARE_ACCOUNT_ID`.
2. Repository variable `APP_ID` and secret `APP_PRIVATE_KEY` of the GitHub App used by release-please.
3. Enable Cloudflare image transformations on the zone, otherwise `/cdn-cgi/image` URLs return 404; images go through the custom loader in `src/lib/image-loader.ts`.
4. A zone rule that lets the build runner reach `API_URL`: the API zone currently answers non-browser clients with a Cloudflare challenge, which makes the landing sections build empty.

## License

MIT. See [LICENSE](LICENSE).
