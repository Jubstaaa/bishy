# @bishy/backoffice

The employee back office of Bishy, on Refine and the shared dashboard packages.

## Getting started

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

## What the API looks like

- Operations: 347 in the generated client, 195 of them `employee*` (`/Employee/<Resources>`, `[Authorize(Policy = Access, Roles = Employee)]`). Most are the five CRUD calls per resource (`GetX`, `GetXById`, `CreateX`, `UpdateX`, `DeleteX`) plus a few reports and downloads. There is no `/Admin`.
- Lists are plain `GET` with query parameters, not POST search bodies: `PageIndex` (starts at 1), `PageSize` (1 to 100, default 20), `SortBy` (one property name of the entity, evaluated by Dynamic LINQ, so only entity properties such as `CreateDate` are safe), `IsDescending`, and resource specific filters (`FullNameQuery`, `Status`, `StartDate`, ...). The answer is `{ pageIndex, hasNextPage, itemCount, maxPageCount, items }`. `Create` returns the new id as a string, `Update` and `Delete` return an empty body. `Update` replaces the whole record.
- Errors: `{ "error": "<message>" }` for 400 and 422 (validation, the message is already localized), an empty body for 401 and 403, `ProblemDetails` for model binding failures.
- Auth in cookie mode: every request sends `X-Auth-Mode: cookie`, `X-Requested-With: XMLHttpRequest` and `credentials: 'include'`; the backend sets `__Host-bishy_at` and `__Secure-bishy_rt` (HttpOnly, Secure, SameSite=Strict) and answers a token body without the tokens. An employee signs in in two steps: `POST /Auth/Login` (e-mail, password) returns a `LoginVerify` session and e-mails a code, `POST /Auth/Login/Verify` (code, password) returns the access session. `POST /Auth/Cookie/RefreshToken` and `/Auth/Cookie/Logout` replace the body-token endpoints. Auth operations also take `Device-Id`, `Platform-Type: 1` and `User-Type: 1`.
- Permissions: `GET /Employee/Users/Profile` returns `permissions: string[]` of keys (`DisplayCustomer`, `DisplayCustomerDetail`, `CreateX`, `UpdateX`, `DeleteX`); the backend checks one key per operation, so the resource map names the key of each action instead of deriving it. A customer detail carries permission ids (uuid), a different thing.

## Decision record

- Framework: Refine core (`@refinedev/core` 5) with `@refinedev/react-router` (React Router 7) for routing, `@refinedev/react-table` on TanStack Table 8 for lists and `@refinedev/react-hook-form` for forms. Refine has no TanStack Router binding; its router adapters cover React Router, Next.js and Remix only, so the backoffice uses React Router while the marketing site stays on Next.js. The adapters pin `react-router ^7` and `@tanstack/react-table ^8`, so Renovate must not move them to 8 and 9 on its own.
- UI kit: shadcn/ui for every dashboard app. Untitled UI was dropped because its free tier has no auth, OTP or dashboard blocks and its paid blocks cannot be reproduced; shadcn/ui has those blocks, Refine publishes a shadcn registry, and the landing redesign uses the same tokens. Components come from the shadcn CLI into `packages/ui/src/components`; the data table, filters, forms and chart cards are assembled once in `packages/dashboard` on TanStack Table 8, react-hook-form and Zod. Ant Design (`@refinedev/antd`) writes the least code for a single admin app but adds a second component library, a second theme system and a CSS-in-JS runtime to a monorepo that already ships Tailwind 4. Refine's adapter needs TanStack Table 8, so the data table uses the 8 API. Charts show only what an existing endpoint returns: a card with no data source renders the empty state, never invented numbers.
- Data layer: `@refinedev/simple-rest` builds REST URLs (`/<resource>?_start=&_end=`, `X-Total-Count`) and `@refinedev/nestjsx-crud` and the other maintained providers assume other query dialects, none of which match PageIndex/PageSize/`<Field>Query`/`{ items, itemCount }` or the generated, validated SDK. `createResourceDataProvider` is one small provider over a declarative resource map that calls the generated operations; the filter and sort parameters of every resource are data, and an unmapped field fails loudly.
- Auth: Refine auth provider on the generated login operations; the profile is fetched once per minute through TanStack Query and serves `check`, identity and permissions. Refresh follows the mobile app: the non-secret `expireDate` of every login and refresh is kept in memory, in `sessionStorage` and shared with the other tabs through a `BroadcastChannel`, and a client interceptor refreshes before a request when it has passed (one refresh for concurrent requests) and retries a 401 once. Refresh needs no password in the first minutes after the expiry (customers 1 minute, employees and brands 10, as in `RefreshTokenCommand`); after that a dialog asks for the PIN or password, every second wrong try adds a hint, a 401 to the PIN signs out. When the refresh answers 401 or 404 and no other tab refreshed meanwhile, the session ends and the app goes to the login page; a server or network error keeps the session and offers a retry.
- Colour scheme: the three dashboards are always light, with no theme switch; `color-scheme: light` in `tokens.css` and the `color-scheme` meta of each `index.html` keep form controls and scrollbars light on a dark system too, and the dashboards ship no inline script, so their CSP allows `script-src 'self'` only. The landing keeps its own fixed light design, whose security section turns dark and back as the visitor scrolls.
- Shared by design: everything that is not about employees lives in packages (`dashboard`, `auth`, `mocks`, tokens in `ui`, copy in `i18n`); the app imports packages only.
- Support (`/support`): the account manager of the profile and the fixed Bishy Payment corporate support contact of the old panel.
- Tax exemption (`/tax-exemption`): client-only calculator, `meal x employees x months x days x exemption / 100` as in the old panel, tested in `calculate-annual-savings.test.ts`; it shows a dash until all five fields are filled (the old panel showed NaN).
- Left out on purpose: the old Brand Excel list and upload (the spec has only `POST /Brand/BrandExcels` without a file part and no list) and the old Report page (a placeholder). The old home charts were demo data and are gone; only the real notification counts remain.

## Customer 360

- `/customers/show/:id` is a layout (`CustomerLayout`) with the actions Call (`employeeCallStartCall`), Add wheel chance, Send SMS and Send notification, each behind a `ConfirmDialog` and its permission key (`StartCall`, `CreateUserFortuneWheel`, `CreateSms`, `CreateNotification`), and route-based tabs (`TabNav`): General with the identity (KYC) block, Permissions (the granted permissions by name; the edit form has the checkbox groups of `employeeCustomerGetPermissions`), Accounts, Bank accounts, Cards, Wheel actions, Feedbacks, Notes (list, add, delete), SMS, Notifications, Logins and Reference codes. A tab is shown only when the employee may list its resource. The tab lists are the existing resources or new map entries scoped by one pinned filter (`ResourceListPage` `scope` and `embedded`).
- Ids: `UserId` filters take `customer.userId`; `CustomerId` filters (bank accounts, feedbacks) take `customer.id`. This follows the parameter names and the feedback `customerId`, and is not stated in the spec.
- SMS and notification send forms use the Template or Manual tab (`ModeTabs`, `TemplateFields`). Templates come from `GET /Employee/SmsTemplates/Parameters` and `GET /Employee/NotificationTemplates/Parameters` (both are in the spec now); one input per template parameter, posted as `parameters[{tag, value}]`. Sending is confirmed first.
- No by-id operation exists for cards, SMS or notifications, and the bank account and note by-id answers equal their list rows, so these tabs have no detail page; the list rows carry every field.
- Uncompleted customers (`/uncompleted-customers`): list with filters and date range, detail with the identity block and the notes of the user (add note page). The row id is the `userId`. The Excel download of this list is part of the reports work package.
- Feedbacks: unanswered feedbacks have a Send SMS link (customer SMS form) and Send default response (saves with `response: null`, which the backend is assumed to read as "use the default response"; the old panel cleared the response the same way).

## Gaps and next steps

- The published spec does not contain cookie mode yet: the committed client has no `/Auth/Cookie/*` operations and types the login answer as a `Token` with tokens, which cookie mode does not send (the backend branch with the cookie filter is not deployed). `packages/auth` calls the cookie endpoints through the generated client and parses the answer with a small schema; once the backend publishes them, `bun run api:sync` removes the gap.
- A session cookie is host-only and `SameSite=Strict`, so the dev deployment can sign in only once it has a hostname under `bishy.com.tr` (`test-employee.bishy.com.tr`), which must also be in the backend CORS and CSRF allow lists with credentials. No route or hostname is attached yet.
- `GET /Employee/Transactions` needs an `AccountId` (without it the answer is empty), so the transactions are a nested table on the account page (`useDataTable` takes `permanentFilters`, `ShowPage` takes children) with a detail page, and are hidden from the menu. The menu shows the unresolved feedback and new call request counts as badges (`meta.badge` of a Refine resource is a component). Account details have no owner or currency name.
- Sorting is enabled only on `CreateDate`, the one property every entity has; other columns need their entity property names confirmed with the backend.
- Remaining resources (cashbacks, cards, banks, notifications, SMS and feedback templates, reports) are map entries plus pages; images are sent inline as base64 in the JSON body (there is no upload operation), which `ImageFormField` does; an existing image is kept by sending its current address back. Localized records (`localizations[]`, Turkish required, English optional) use `LocalizationFields` on `useFieldArray` and `useResourceForm`, which keeps one form component for create and edit. List and show pages are `ResourceListPage`, `ShowPage` and `RecordActions` from `packages/dashboard`; `FormPage` takes a `confirmation` for irreversible submits; `collectionHandlers` in `packages/mocks` serves a mocked collection.
- The shared table has text, select and date filters. A date range is two filter-only columns (`dateRangeColumns`, ids `from` and `to`, hidden from the table and the column menu); the data provider turns a picked day into the start or the end of that day in the browser's time zone for every `Start...Date` and `End...Date` parameter.
- The bundle is one 1.3 MB chunk; route level `lazy()` and a split of the Recharts chunk are the first optimization.

## License

MIT, see the [repository license](../../LICENSE).
