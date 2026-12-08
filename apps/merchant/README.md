# @bishy/merchant

The brand (merchant) panel of Bishy, a second app on the shared dashboard packages.

## Getting started

Develop against the test API (`https://testapi.bishy.com.tr`, set in `.env.development` and `.env.dev`; production builds use `https://api.bishy.com.tr` from `.env.production`): `bun run --cwd apps/merchant dev`, port 5175. The auth cookies are host-only and `SameSite=Strict` on the API host, so sign-in works from the deployed test hostnames (`test-brand.bishy.com.tr`); on `localhost` the browser treats the API as cross-site and drops them. MSW handlers in `packages/mocks` are used by the tests only. It is a second app on the shared packages: `src/resources.ts` (resource map), `src/refine-resources.tsx` (routes and menu), `src/routes.tsx`, the brand pages and the copy (`merchant` namespace of `packages/i18n`). Hostnames come later (`test-brand.bishy.com.tr`, `brand.bishy.com.tr`); no route is attached.

## What the brand API looks like

- `/Brand/*` is tiny: two operations in the generated client, `GET /Brand/Users/Profile` (`brandUserGetUserProfile`) and `POST /Brand/BrandExcels` (`brandBrandExcelImportBrandByExcel`), both `[Authorize(Policy = Access, Roles = Brand)]`. There is no brand report, dashboard, campaign, branch, sales or transaction operation, and the `/Customer/*` and `/Employee/*` operations are role gated, so a brand user cannot call them.
- Sign in is the employee flow: `POST /Auth/Login` with `User-Type: 2` (`LoginCommand` takes the non-customer branch: a six digit code is e-mailed, the user name is the e-mail address), then `POST /Auth/Login/Verify`, with the same `/Auth/Cookie/*` refresh and logout. `packages/auth` already knows the `brand` user type. The password is asked again at refresh once the access token is more than 10 minutes expired, like employees (`RefreshTokenCommand`).
- The profile (`GetBrandUserByTokenViewModel`) has id, name, surname, title, e-mail, phone, image and the account manager (`employee`: name, surname, e-mail, phone). It has no `permissions`, although the query loads `Role.RolePermissions`; `permissionsOf` therefore returns an empty list.
- Usable `/Common/*` operations (only `[Authorize(Policy = Access)]`, scoped by the user type of the token): `GET /Common/Notifications` (`PageIndex`, `PageSize`, `SortBy`, `IsDescending`, `TitleQuery`, `ContentQuery`, `StartDate`, `EndDate`, `Status`; entity sort properties are `CreateDate`, `IsRead`), `GET /Common/Notifications/UnreadCount`, `PUT /Common/Notifications/UpdateAsRead` (array of ids), `DELETE /Common/Notifications/{id}`, `DELETE /Common/Notifications` and `PUT /Common/Users/Password` (current password and new password twice).

## Delivered

- Shell with the permission-gated menu, dashboard, notifications and profile pages. A resource opts in to "every signed-in brand user" with `permissions: { list: true }` in the resource map; an unmapped action is still denied, and a permission key works as in the backoffice once the profile returns permissions.
- Dashboard: the unread and total notification counts. The backoffice's KPI cards come from `/Employee/Reports/Dashboard`; no brand equivalent exists, so these two numbers are all the API offers.
- Notifications: server-side pagination, title and content filters, sorting by date and read state, mark one or every unread row of the page as read, delete one (confirmation) or delete all (confirmation). There is no `GET /Common/Notifications/{id}`, so there is no show page; the row already carries the whole notification.
- Profile: the user and the account manager, a picture upload (`PUT /Common/Users/Profile` with the base64 `image`; the only field the backend changes), the SMS and e-mail preferences read-only (update fails for brand users, see below) and the password form (the new password is typed twice and checked before the request; the API message is shown when the current password is wrong).

## Gaps and next steps

- Backend asks, in order of value: (1) the brand profile returns `permissions` (the view model drops them); (2) read operations a merchant needs (campaigns or cashbacks of the brand, branches, sales or transactions, users of the brand) under `/Brand/*`, with the usual list conventions; (3) the payment file import is unfinished: the controller never assigns `Model` to the command, nothing calls `SaveChanges`, `FileUrl` is empty, the validator is empty, the model has a required `UploadProcessDate` while the command treats it as optional, and the published spec types the body as the model only, without the file, so the generated client cannot send it; there is also no operation to list uploads. No page was built on it.
- `UpdateCommunicationSettings` and `CreateNotificationRequest` are listed as brand permissions, but their commands look up `context.Customers`, so they fail for a brand user; `GET /Common/CommunicationSettings` should work when a settings row exists, which makes the read-only block of the profile possible, and update needs the backend to resolve the brand. `PUT /Common/Users/Profile` only changes the picture (`image`), which needs the image field of the backoffice plan.
- The notification list has no date range filter (`StartDate`, `EndDate`) because the shared table has text and select filters only; `NotificationType` has nine values whose names are not in the spec, so the type is not shown.
- Hostnames: the session cookie is host-only, so the dev deployment can sign in only on `test-brand.bishy.com.tr`, which must be in the backend CORS and CSRF allow lists with credentials.

## License

MIT, see the [repository license](../../LICENSE).
