# Bishy

Web front end of Bishy, a Turkish multi-currency wallet: the marketing site and, later, the customer, back-office and merchant apps. It is a Bun and Turborepo monorepo that holds user interfaces and the API client only; the .NET backend and the mobile app live elsewhere.

## Features

- `apps/web`: the marketing site, a Next.js 16 static export (`output: 'export'`) served by Cloudflare Workers static assets with no Worker script. Landing data (campaigns, card types, limits, FAQ) is fetched from the API at build time, so a change in the back-office reaches the site with the next deploy. Pages: home, `/cashback`, `/bishy-card`, `/fees-and-limits`, `/faq`, `/todeb-hakem-heyeti`, `/pay-with-link`, `/vpos` (with the application form), `/iletisim`, the legal documents, blog, press and projects; the old URLs are unchanged, and the legacy `/tr` and `/en` prefixes redirect.
- `packages/ui`: HeroUI v3 theme with the brand tokens (blue `#008CFF`, light primary `#088CFF`, dark primary `#006FEE`) and the Maven Pro font setup.
- `packages/i18n`: Turkish message catalog with typed keys on `use-intl`. There is no locale path prefix; adding a locale means adding a catalog and a negotiation step.
- `packages/api`: typed client, Zod schemas and TanStack Query options generated from the committed OpenAPI snapshot.
- `packages/content`: Turkish legal, campaign and contract documents as MDX with front matter (`title`, `slug`, optional `description` and `date`); blog, press and project posts use the same format and none exist yet.
- `apps/backoffice`: the employee panel, a Vite and React 19 SPA on Refine (headless) with HeroUI v3 and TanStack Table, served as static assets by a Worker. Customers, accounts and reference codes are live; see [Backoffice](#backoffice).
- `packages/dashboard`: the building blocks every dashboard app uses (`DashboardApp` with the Refine tree, routes, login and 404 pages, `createDashboardServices`, server-side data table, form fields, confirm dialog, KPI cards, theme switch, `mountDashboard`) and the Refine providers (resource data provider, access control, Turkish labels). `@bishy/dashboard/testing` holds the mocked app harness of the tests.
- `packages/auth`: cookie-mode session logic on the generated client (login in two steps, refresh once on 401, logout, device id) and the Refine auth provider.
- `packages/mocks`: MSW handlers and fixtures typed with the generated client, shared by the tests of every app.
- `apps/merchant`: the brand panel on the same stack, built from the same shared packages; the brand API is small, so it has a dashboard of notification counts, notifications, the profile with the account manager and a password change; see [Merchant](#merchant).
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

| Variable       | Purpose                                                               | Example                    |
| -------------- | --------------------------------------------------------------------- | -------------------------- |
| `VITE_API_URL` | Backend base URL; also the `connect-src` origin written to `_headers` | `https://api.bishy.com.tr` |

`apps/web/.env.production` and `apps/web/.env.dev` hold the non-secret values of each deployment and are committed; they are read at build time only, because the deployed site has no runtime.

## Usage

| Command                                   | What it does                                                            |
| ----------------------------------------- | ----------------------------------------------------------------------- |
| `bun run dev`                             | Start every app in watch mode                                           |
| `bun run build`                           | Build every workspace                                                   |
| `bun run lint`                            | ESLint with type information, zero warnings                             |
| `bun run typecheck`                       | TypeScript in every workspace                                           |
| `bun run test`                            | Vitest in every workspace, including axe checks                         |
| `bun run knip`                            | Unused files, exports and dependencies                                  |
| `bun run jscpd`                           | Duplicate code, at most 3 percent                                       |
| `bun run depcruise`                       | Layering rules                                                          |
| `bun run api:sync`                        | Fetch the backend spec and regenerate the client (needs secrets)        |
| `bun run content:manifest`                | Rewrite `content.manifest.json` after a deliberate content edit         |
| `bun run --cwd apps/web preview`          | Serve `out/` with `wrangler dev`, honouring `_headers` and `_redirects` |
| `bun run --cwd apps/backoffice dev:mock`  | Backoffice on port 5174 with a mock API on port 5100, no credentials    |
| `bun run --cwd apps/backoffice build:dev` | Build the backoffice with `.env.dev` (the dev deployment)               |
| `bun run --cwd apps/merchant dev:mock`    | Merchant app on port 5175 with a mock API on port 5101, no credentials  |
| `bun run --cwd apps/merchant build:dev`   | Build the merchant app with `.env.dev` (the dev deployment)             |
| `bun run --cwd apps/customer dev:mock`    | Customer app on port 5176 with a mock API on port 5102, no credentials  |
| `bun run --cwd apps/customer build:dev`   | Build the customer app with `.env.dev` (the dev deployment)             |
| `bun run --cwd apps/merchant preview`     | Serve `dist/` with `wrangler dev` after a build, honouring `_headers`   |
| `bun run --cwd apps/backoffice preview`   | Serve `dist/` with `wrangler dev` after a build, honouring `_headers`   |
| `bun run --cwd apps/web lighthouse`       | Lighthouse CI with budgets against `out/` (needs a build and Chrome)    |
| `bun run --cwd packages/emails dev`       | Preview every e-mail template on port 3010                              |
| `bun run --cwd packages/emails build`     | Write `packages/emails/dist/*.html` and `manifest.json` for OneSignal   |

## Development

```
apps/        deployable applications; an app never imports another app
packages/    shared libraries; ui, i18n, api and content are all leaves for now
```

Apps import packages by workspace name and reach their own code through the `@/` alias; imports that climb two folders are forbidden. Dependency-cruiser enforces the layering (apps import packages only, packages never import apps, leaf packages import no other package). Tooling comes from `@jubstaa/config`. Commits and pull request titles follow Conventional Commits.

### Backoffice

Run it against the mock API, which needs no credentials (`bun run --cwd apps/backoffice dev:mock`, then open `http://localhost:5174`; sign in with any e-mail and password, the one time code is `123456`). The session cookies are host-only and `SameSite=Strict`, so a real backend works only when it runs on `localhost` too and lists `http://localhost:5174` in its CORS and CSRF allow lists; then put its URL in `apps/backoffice/.env.local` (`VITE_API_URL`) and run `bun run --cwd apps/backoffice dev`. Against `api.bishy.com.tr` the browser would treat the calls as cross-site and drop the cookies, so the deployed dev environment needs its own hostname first. `bun run dev` starts every app, the backoffice on port 5174.

The app contains only its resource map (`src/resources.ts`), its pages, its routes and its login copy; the Refine tree, services, login page, 404 page, bootstrap, Vite, Vitest and ESLint setup and the `_headers` plugin live in `packages/dashboard` and `packages/app-config`. Adding a resource is an entry in the map (operation, filter and sort parameters, permissions), an entry in `src/refineResources.tsx` (route and menu label) and the pages.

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
- UI kit: HeroUI v3 everywhere, as the customer and merchant apps will use it too. Ant Design (`@refinedev/antd`) writes the least code for a single admin app but adds a second component library, a second theme system and a CSS-in-JS runtime to a monorepo that already ships HeroUI and Tailwind 4; one kit means one set of tokens, one dark mode and shared components. Cost: the table, filters and forms are assembled in `packages/dashboard` instead of coming from the kit, once for all apps. HeroUI's own TanStack Table example uses version 9; Refine's adapter needs 8, so the data table uses the 8 API.
- Data layer: `@refinedev/simple-rest` builds REST URLs (`/<resource>?_start=&_end=`, `X-Total-Count`) and `@refinedev/nestjsx-crud` and the other maintained providers assume other query dialects, none of which match PageIndex/PageSize/`<Field>Query`/`{ items, itemCount }` or the generated, validated SDK. `createResourceDataProvider` is one small provider over a declarative resource map that calls the generated operations; the filter and sort parameters of every resource are data, and an unmapped field fails loudly.
- Auth: Refine auth provider on the generated login operations; the profile is fetched once per minute through TanStack Query and serves `check`, identity and permissions; a 401 refreshes the session once and retries the request in a client interceptor, then sends the user to the login page.
- Dark mode and theme: tokens live in `packages/ui` (`dashboard.css` imports the existing `theme.css`); the switch is a small `useSyncExternalStore` hook, because `next-themes` injects an inline script that the app's `script-src 'self'` rejects and React 19 warns about.
- Shared by design: everything that is not about employees lives in packages (`dashboard`, `auth`, `mocks`, tokens in `ui`, copy in `i18n`); the app imports packages only.

#### Gaps and next steps

- The published spec does not contain cookie mode yet: the committed client has no `/Auth/Cookie/*` operations and types the login answer as a `Token` with tokens, which cookie mode does not send (the backend branch with the cookie filter is not deployed). `packages/auth` calls the cookie endpoints through the generated client and parses the answer with a small schema; once the backend publishes them, `bun run api:sync` removes the gap.
- A session cookie is host-only and `SameSite=Strict`, so the dev deployment can sign in only once it has a hostname under `bishy.com.tr` (`test-employee.bishy.com.tr`), which must also be in the backend CORS and CSRF allow lists with credentials. No route or hostname is attached yet.
- `GET /Employee/Transactions` needs an `AccountId`; transactions belong on the account page as a nested table, not in the menu. Account details have no owner or currency name.
- Sorting is enabled only on `CreateDate`, the one property every entity has; other columns need their entity property names confirmed with the backend.
- Remaining resources (roles, employees, cashbacks, cards, banks, notifications, SMS, feedback, reports) are map entries plus pages; forms with images and localization lists need an image field and a repeater in `packages/dashboard`.
- The bundle is one 1.3 MB chunk; route level `lazy()` and a split of the HeroUI chunk are the first optimization.

### Merchant

Run it against the mock API, which needs no credentials (`bun run --cwd apps/merchant dev:mock`, then open `http://localhost:5175`; sign in with any e-mail and password, the one time code is `123456`). The cookie constraints of the [backoffice](#backoffice) apply: a real backend works only on `localhost` with `http://localhost:5175` in its CORS and CSRF allow lists, `VITE_API_URL` in `apps/merchant/.env.local`, `bun run --cwd apps/merchant dev`. It is a second app on the shared packages: `src/resources.ts` (resource map), `src/refineResources.tsx` (routes and menu), `src/routes.tsx`, three pages and the brand copy (`merchant` namespace of `packages/i18n`). Hostnames come later (`test-brand.bishy.com.tr`, `brand.bishy.com.tr`); no route is attached.

#### What the brand API looks like

- `/Brand/*` is tiny: two operations in the generated client, `GET /Brand/Users/Profile` (`brandUserGetUserProfile`) and `POST /Brand/BrandExcels` (`brandBrandExcelImportBrandByExcel`), both `[Authorize(Policy = Access, Roles = Brand)]`. There is no brand report, dashboard, campaign, branch, sales or transaction operation, and the `/Customer/*` and `/Employee/*` operations are role gated, so a brand user cannot call them.
- Sign in is the employee flow: `POST /Auth/Login` with `User-Type: 2` (`LoginCommand` takes the non-customer branch: a six digit code is e-mailed, the user name is the e-mail address), then `POST /Auth/Login/Verify`, with the same `/Auth/Cookie/*` refresh and logout. `packages/auth` already knows the `brand` user type. The password is asked again at refresh once the access token is more than 10 minutes expired, like employees (`RefreshTokenCommand`).
- The profile (`GetBrandUserByTokenViewModel`) has id, name, surname, title, e-mail, phone, image and the account manager (`employee`: name, surname, e-mail, phone). It has no `permissions`, although the query loads `Role.RolePermissions`; `permissionsOf` therefore returns an empty list.
- Usable `/Common/*` operations (only `[Authorize(Policy = Access)]`, scoped by the user type of the token): `GET /Common/Notifications` (`PageIndex`, `PageSize`, `SortBy`, `IsDescending`, `TitleQuery`, `ContentQuery`, `StartDate`, `EndDate`, `Status`; entity sort properties are `CreateDate`, `IsRead`), `GET /Common/Notifications/UnreadCount`, `PUT /Common/Notifications/UpdateAsRead` (array of ids), `DELETE /Common/Notifications/{id}`, `DELETE /Common/Notifications` and `PUT /Common/Users/Password` (current password and new password twice).

#### Delivered

- Shell with the permission-gated menu, dashboard, notifications and profile pages. A resource opts in to "every signed-in brand user" with `permissions: { list: true }` in the resource map; an unmapped action is still denied, and a permission key works as in the backoffice once the profile returns permissions.
- Dashboard: the unread and total notification counts. The backoffice's KPI cards come from `/Employee/Reports/Dashboard`; no brand equivalent exists, so these two numbers are all the API offers.
- Notifications: server-side pagination, title and content filters, sorting by date and read state, mark one or every unread row of the page as read, delete one (confirmation) or delete all (confirmation). There is no `GET /Common/Notifications/{id}`, so there is no show page; the row already carries the whole notification.
- Profile: the user and the account manager, and the password form (the new password is typed twice and checked before the request; the API message is shown when the current password is wrong).

#### Gaps and next steps

- Backend asks, in order of value: (1) the brand profile returns `permissions` (the view model drops them); (2) read operations a merchant needs (campaigns or cashbacks of the brand, branches, sales or transactions, users of the brand) under `/Brand/*`, with the usual list conventions; (3) the payment file import is unfinished: the controller never assigns `Model` to the command, nothing calls `SaveChanges`, `FileUrl` is empty, the validator is empty, the model has a required `UploadProcessDate` while the command treats it as optional, and the published spec types the body as the model only, without the file, so the generated client cannot send it; there is also no operation to list uploads. No page was built on it.
- `UpdateCommunicationSettings` and `CreateNotificationRequest` are listed as brand permissions, but their commands look up `context.Customers`, so they fail for a brand user; `GET /Common/CommunicationSettings` should work when a settings row exists, which makes a read-only page possible, and update needs the backend to resolve the brand. `PUT /Common/Users/Profile` only changes the picture (`image`), which needs the image field of the backoffice plan.
- The notification list has no date range filter (`StartDate`, `EndDate`) because the shared table has text and select filters only; `NotificationType` has nine values whose names are not in the spec, so the type is not shown.
- Hostnames: the session cookie is host-only, so the dev deployment can sign in only on `test-brand.bishy.com.tr`, which must be in the backend CORS and CSRF allow lists with credentials.

### Customer

Run it against the mock API, which needs no credentials (`bun run --cwd apps/customer dev:mock`, then open `http://localhost:5176`; sign in with any valid Turkish mobile number such as `5551234567`, any six digit PIN except `000000`, which the mock rejects, and the SMS code `123456`). The cookie constraints of the [backoffice](#backoffice) apply (`VITE_API_URL` in `apps/customer/.env.local` for a real backend on `localhost`, `http://localhost:5176` in its CORS and CSRF allow lists). Hostnames come later (`test-app.bishy.com.tr`, `app.bishy.com.tr`); no route is attached.

The app keeps its screens, routes, nav items and the `customer` copy namespace. It uses React Router 7 directly with the cookie session core of `packages/auth` (`userType: 'customer'`), TanStack Query with the generated `*Options`, and the shared shell, `DataList`, `useQueryTable`, filters, pagination, `PasswordForm` (PIN variant), `KpiGrid`, `PageHeader`, `StateMessage`, `GuestRoute` and `SessionRoute` of `packages/dashboard`. Refine is not used here: the backoffice and merchant shells now take their navigation, user menu and login completion as props, and `RefineShell` feeds them from Refine.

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
- Dark mode through the shared tokens, axe checks on every page, no horizontal scroll on phones (the transaction list is a list, not a table).

#### Gaps and next steps

- Money movements, each as its own PR with the operations it needs: send money (`customerTransferCreateFiatTransfer`, its `Update...Amount` step and `customerFriendGetFriends`), request money and incoming requests (`customerTransferRequest*`, `customerTransferCreateFiatTransferWithTransferRequest`), deposit and withdraw (`customerTransferCreateFiatDeposit`, `customerTransferCreateFiatWithdraw`, `customerTransferCreateFiatWithdrawWithQr`, with `customerBankAccount*`, `customerBankCard*` and `customerContractedBankAccount*`), precious metal buy and sell; also the fortune wheel (`customerFortuneWheel*`, `customerUserFortuneWheel*`), market (`customerProduct*`, `customerOrganization*`), friends and invitations (`customerFriend*`), feedback, FAQs and support, notifications (`/Common/Notifications`), card actions (`CustomerCard` status, auth settings, activation, lost or stolen), account creation, e-mail and phone change.
- The transaction detail and receipt (`GET /Customer/Transactions/{id}`, `/Receipt/{id}` and the PDF) are not linked from the list yet.
- Transactions are shown for the default account only; the account switcher needs a select filter fed by the accounts query.
- The bundle is one 1.2 MB chunk (HeroUI); route level code splitting is the first optimization.
- Customer permission ids are not mapped, so a 403 shows the generic error state.

### Content

The prose of the archived Next.js site was moved byte for byte into `packages/content/src/<kind>/<slug>.mdx` (kinds `legal`, `docs`, `blog`, `press`, `projects`; only long legal documents are MDX, the inner pages such as `/about-us` and `/iletisim` are TSX components with their copy in `packages/i18n`); `content.manifest.json` records the sha256 of every body and the old source file, and `content.source-text.json` holds the visible text of each old document, produced once from the old repository. Tests fail when a body differs from its manifest entry or when its rendered text differs from the old text, so edits are deliberate: change the MDX, then run `bun run content:manifest`. Front matter is read by `remark-mdx-frontmatter` inside `@next/mdx`; the plugins are passed by absolute path because the loader resolves them from its own folder. The app-store reviews of the old home page were scraped at build time and no snapshot exists in the old repository, so there is no `reviews.json`.

### API client

The client in `packages/api/src/generated` is committed, exactly as written by `@hey-api/openapi-ts`, so build, lint and tests need no secrets and spec changes show up as reviewable diffs. The spec itself is not stored: `bun run api:sync` lets the generator read `https://api.bishy.com.tr/openapi/v1.json` with HTTP Basic auth, taking `OPENAPI_BASIC_USER` and `OPENAPI_BASIC_PASSWORD` from the environment or a gitignored `.env` at the repository root. The `API sync` workflow runs on demand (`gh workflow run api-sync.yml`) and opens or updates a pull request when the output changed; set both names as repository secrets (it skips with a notice until then). Responses and requests are validated with the generated Zod schemas. The few operations whose response is still untyped in the spec (today `/Common/Accounts/Limits`) are read through `packages/api/src/pendingBackendTyping.ts`; typecheck fails once the spec types them, which is the signal to delete the stub. See `packages/api/README.md`.

### Assets

The original artwork of the old site is kept untouched, and only what the implemented pages reference is carried over. Thirty-one files (3.9 MB: the logos, store badges, hero mockup and poster frames, icons, the artwork of the home sections, the Bishy Kart, cashback, Sanal POS and Link ile Öde pages, and the three TÖDEB Hakem Heyeti documents under `docs`) are committed under `apps/web/public`, and `assets.committed.json` records the sha256 of each; a test fails when a committed file differs from it or when no code references it. Images stay under 1 MiB; files under `docs/` may reach 2 MiB because the arbitration board brochure is 1.07 MiB. `bun run assets:sync <old public dir>` copies the files the code references from the old project's `public` folder and rewrites the manifest; everything else in the old folder (dashboard-only art, the English frames, `step1.jpg` to `step3.jpg`, which no page of the old site referenced, files no page used) stays in the archived repository until a page needs it. Maven Pro comes from `@fontsource-variable/maven-pro`: its advance widths match the old project's TTF files for all six weights, so the old font files are not copied. The old site showed the English store badges (`*-en.png`) on its Turkish pages, and the new one does the same.

### Hero video

The old hero scrolled through 158 desktop and 153 mobile JPEG frames (27 MB and 24 MB). It is now one H.264 video per device, built from the original Turkish frames with every frame a keyframe (`-g 1`), so seeking is instant: 5.8 MB desktop at 1920x1080 and 5.0 MB mobile at 1080x1920, committed as `apps/web/public/media/hero-<device>.<hash>.mp4` and served with `Cache-Control: public, max-age=31536000, immutable`. The encode measured 45.4 dB (desktop) and 46.2 dB (mobile) PSNR against the source frames. `bun run assets:hero --source <old public/images/sequence>` checks every source frame against `hero.frames.json` (sha256, 311 frames) and runs the same two ffmpeg commands, then renames the outputs after their hash and rewrites `src/config/hero-media.json`; rebuilding on the same ffmpeg gives identical bytes. The page shows the first frame as a poster (original JPEG in development, AVIF or WebP through Cloudflare image transformations in production, preloaded for the matching viewport), so the video is never the LCP element and starts downloading only after the page has loaded. A `<video muted playsinline preload="auto">` replaces the poster once its first frame has loaded, and `currentTime` follows scroll progress through `requestAnimationFrame`. Only the video of the matching breakpoint is requested; `prefers-reduced-motion` and any load error keep the static poster; the container keeps the old heights (700vh mobile, 300vh desktop) and its aspect ratio is fixed, so nothing shifts.

### Pages and data

`next build` writes the whole site to `apps/web/out`. The home page and every data page (`/cashback`, `/bishy-card`, `/fees-and-limits`, `/faq`) load their own endpoint through `packages/api` (`loadCashbacks`, `loadCardTypes`, `loadLimits`, `loadFaqs`) while the build prerenders them, so a page fetches only what it shows: the home page two endpoints, each other page one. FAQ structured data is emitted only on the pages that show the questions (`/faq` and `/cashback`). When the API is unreachable, answers an error or answers a challenge page instead of JSON, the build does not fail: it logs `Build warning: <section> could not be loaded from the API` and renders that section in its empty state. Check the build log of every deploy for that warning, because the deployed pages keep the empty state until the next successful build.

The sales contract (`/docs/mesafeli-satis-sozlesmesi`) is prerendered with empty placeholders. The mobile app opens it with query parameters; a small client component reads them with `useSearchParams` inside `Suspense`, renders them as text only (trimmed, at most 200 characters) and shows the Turkish notice when any parameter is present. The page is `noindex`, absent from the sitemap, sent with `Cache-Control: no-store` and never loads the Meta pixel.

Blog, press and project posts have index pages but no detail route: a static export needs at least one generated path per dynamic route, and no post exists yet. Add the `[slug]` route together with the first post.

### SEO and security

- Metadata API with `metadataBase`, title template, canonical per page, Open Graph and Twitter cards, icons, manifest and theme color; `sitemap.ts`, `robots.ts` and `manifest.ts` are static metadata routes (`force-static`) generated at build from `src/config/site.ts`, and a test fails if a listed route has no page.
- JSON-LD (Organization, WebSite, MobileApplication, FAQPage, BreadcrumbList, Article) goes through one escaping helper.
- Legacy `/tr` and `/en` URLs and the old `/minted-docs/*` documents redirect through the typed list in `src/config/redirects.ts`; dev is `noindex` through `X-Robots-Tag` and `robots.txt`. Static hosting cannot redirect by host, so `www` is served as is and the canonical URLs point at the apex.
- Headers (`src/config/headers.ts`, written to `out/_headers` by `scripts/edge-files.ts` after every build, with `out/_redirects` from `src/config/redirects.ts`): an enforced CSP, a Report-Only CSP, HSTS without preload, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, COOP, CORP, `X-Frame-Options`, immutable caching for `/_next/static/*` and `/media/*`, and `no-store` plus `noindex` for the contract path. A test asserts the generated files and the Cloudflare limits (100 header rules, 2,000 characters per header line, 2,000 static and 100 dynamic redirects, 1,000 characters per redirect line). The enforced policy still allows inline scripts because Next's inline flight payload cannot be hashed on static pages; the Report-Only policy removes them so violations can be measured before tightening `script-src`.
- `/.well-known/security.txt` expires on 2027-11-29; a test fails after that date so it is renewed.
- Forms: the contact and Sanal POS application forms contain no server code of their own. The browser validates with Zod and react-hook-form and posts straight to the backend through `packages/api` (`commonContactCreateContact`, `commonVposApplyCreateVposApply`, `Accept-Language: tr`); `apps/web/src/forms/submit.ts` turns the answer into a Turkish success or error state and never throws. The API origin is added to `connect-src` at build time from `API_URL`.
- Site settings: the store links, the social profiles and the Meta pixel id are constants in `apps/web/src/config/siteSettings.ts`, the single source for the footer, the contact page, the store badges and the JSON-LD (`sameAs`, MobileApplication). They are identical in dev and production and are not secrets, so they are not environment variables.
- Meta pixel and consent: there is no analytics. The Facebook pixel (ads) loads through `next/script` with Meta's official snippet only after the visitor accepts in the consent banner; declining or not choosing never loads it. The choice is stored in `localStorage` (`bishy_marketing_consent`). `PageView` is sent on load and on every client-side navigation (`usePathname`), and `VPosApplyCompleted` after a successful Sanal POS application, without any personal data. `/docs/mesafeli-satis-sozlesmesi` never loads the pixel because its query string carries personal data. The CSP allows `connect.facebook.net` and `www.facebook.com` for it.
- Pipeline: Lighthouse CI asserts performance at least 0.9, accessibility and best practices at least 0.95 and SEO 1.0. Component tests run axe in happy-dom, which does not cover colour contrast; Lighthouse does.

## Backend requirements

The web app has no server code, so the backend project has to do what the removed Worker routes did:

- CORS: allow the origins `https://test.bishy.com.tr` and `https://bishy.com.tr` on `POST /Common/Contacts` and `POST /Common/VposApplies`, including the preflight (`Content-Type` and `Accept-Language` request headers). This is backend configuration, not code of this repository.
- Turnstile: verify a token on the contact and Sanal POS endpoints through Cloudflare siteverify. The widgets `bishy-web-dev` and `bishy-web` exist in the bishy Cloudflare account and their site keys are in the Cloudflare dashboard. The web app adds the widget back, with a `turnstileToken` in the request body, once the backend accepts it.
- Rate limiting: limit requests per IP on those two endpoints and answer `429` when the limit is hit; the forms show a "too many attempts" message for it.
- Logout (backoffice and later apps): `POST /Auth/Cookie/Logout` must clear both cookies (`Max-Age=0`, same names, paths and attributes) even when the access token has expired, accepting the refresh cookie instead. The HttpOnly cookies cannot be removed by the client, so the app treats a logout as done only when the server confirms it (or when the refresh is refused too); any other failure keeps the user signed in with an error toast.
- Errors: `400` and `422` make the forms ask the visitor to check their details (the generated `ErrorResponse` carries a single `error` string, so no field level errors are mapped); any other failure shows a "try again later" message.

## Deployment

Environments run on Cloudflare (zone `bishy.com.tr`) as Workers static assets: `wrangler.jsonc` has an `assets` block (`directory: out`, `not_found_handling: 404-page`) and no `main`, so there is no Worker script, KV namespace or other binding. A merge to `main` builds with `.env.dev` and deploys `bishy-web-dev` on `test.bishy.com.tr`. The backoffice is a second assets-only Worker (`apps/backoffice/wrangler.jsonc`, `not_found_handling: single-page-application`, `_headers` written by the Vite build through `packages/app-config`): `deploy-backoffice-dev.yml` deploys `bishy-backoffice-dev` on a push to `main` that touches the app or a package and on demand, `deploy-backoffice.yml` deploys `bishy-backoffice` on demand only, and neither has a route or custom domain yet. The merchant app is the third, the same way (`bishy-merchant-dev` through `deploy-merchant-dev.yml`, `bishy-merchant` through `deploy-merchant.yml`, no route or custom domain), and the customer app the fourth (`bishy-customer-dev` through `deploy-customer-dev.yml`, `bishy-customer` through `deploy-customer.yml`). A release tag (cut by release-please, one version for the repository, manifest mode) builds with `.env.production`, uploads a version of `bishy-web` on `bishy.com.tr`, then promotes it to 100 percent in a job on the `production` GitHub environment, where required reviewers can be added. The Rollback workflow serves the previous production version or a given version id.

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
3. Enable Cloudflare image transformations on the zone, otherwise `/cdn-cgi/image` URLs return 404; images go through the custom loader in `src/lib/imageLoader.ts`.
4. A zone rule that lets the build runner reach `API_URL`: the API zone currently answers non-browser clients with a Cloudflare challenge, which makes the landing sections build empty.

## License

MIT. See [LICENSE](LICENSE).
