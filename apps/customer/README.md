# @bishy/customer

The customer web app of Bishy, on React Router and the shared dashboard packages.

## Getting started

Develop against the test API (`https://testapi.bishy.com.tr`, set in `.env.development` and `.env.dev`; production builds use `https://api.bishy.com.tr` from `.env.production`): `bun run --cwd apps/customer dev`, port 5176. The auth cookies are host-only and `SameSite=Strict` on the API host, so sign-in works from the deployed test hostnames (`test-app.bishy.com.tr`); on `localhost` the browser treats the API as cross-site and drops them. MSW handlers in `packages/mocks` are used by the tests only. Hostnames come later (`test-app.bishy.com.tr`, `app.bishy.com.tr`); no route is attached.

The app keeps its screens, routes, nav items and the `customer` copy namespace. It uses React Router 7 directly with the cookie session core of `packages/auth` (`userType: 'customer'`), TanStack Query with the generated `*Options`, and the shared shell, `DataList`, `useQueryTable`, filters, pagination, `PasswordForm` (PIN variant), `KpiGrid`, `PageHeader`, `StateMessage`, `GuestRoute` and `SessionRoute` of `packages/dashboard`. Refine is not used here: the backoffice and merchant shells now take their navigation, user menu and login completion as props, and `RefineShell` feeds them from Refine.

## Adding a feature to the customer app

- Routes: each feature owns one module in `apps/customer/src/routes/` that exports `RouteObject[]` (`money`, `instruments`, `account`, `support`, `friends`, `rewards`, `guest` before sign in, `core` for the rest); `routes/index.tsx` spreads them and `app.tsx` calls `useRoutes`, so a feature never edits `app.tsx`. Pages that need the session services call `useServices()`.
- Menu: each feature owns one module in `apps/customer/src/menu/` that exports `MenuEntry[]` (id, label, icon, path, the areas `home`, `menu` and `transfers`, optional `when` on the profile and the currency types of the accounts). The home quick actions, the `/menu` page and the `/transfers` hub read the registry in `menu/registry.ts`; the bottom navigation is fixed (Home, Transfers, Menu, Profile).
- Copy: each feature owns one file in `packages/i18n/src/messages/tr/` (`customerMoney`, `customerInstruments`, `customerAccount`, `customerSupport`, `customerFriends`, `customerRewards`, shared copy in `customerShared`) that `customer.ts` spreads, so the typed keys stay `customer.<group>.<key>` and a test fails when two files define the same group.

## What the customer API looks like

- Sign in (`LoginCommand`, `LoginVerifyCommand`): `POST /Auth/Login` with `User-Type: 0`, `username` = dial code and number without separators (`+905551234567`), `password` = six digit PIN; the backend sends an SMS code through VePara; `POST /Auth/Login/Verify` takes the code and the PIN again. The same cookie endpoints refresh and log out. A customer session refreshes without the PIN only during the first minute after the access token expired; later the backend asks for the PIN (`RefreshTokenCommand`), the shared client cannot supply it, so the user is sent to the login page. The refresh keeps the row, so the VePara token survives it.
- Profile (`GET /Customer/Users/Profile`): `permissions` are permission ids (uuid) of `CustomerPermissions`, not keys, and each operation checks one id server side and answers 403 without it, so the app does not hide screens by permission.
- Lists: transactions and the account list use `PageIndex`/`PageSize` and `{ pageIndex, hasNextPage, itemCount, maxPageCount, items }`; cards and cashbacks name the parameters `pageIndex`/`pageSize`. Customer lists have no sorting.
- Transactions (`GET /Customer/Transactions`): an `AccountId` of the user's individual account is required, otherwise the answer is an empty page without an error; filters `SearchQuery`, `TransactionType` (0 to 11), `Sign` (`+` or `-`), `StartDate`, `EndDate`; `CardId` is not used for VePara accounts. `amount` is already signed.
- Accounts (`GET /Customer/Accounts`) includes rows with `isCreated: false` and a point account; every call asks VePara and writes the balance, so the app caches it for 30 seconds. `lastTransactions` serves the recent list of the home page. `Summary` is computed from the local database only, so VePara backed accounts may show smaller numbers than the balance; treat it as uncertain.
- Cashback: `/Customer/Cashbacks` lists active campaigns, not earned amounts; the earned amount and points come from `Summary` (`incomingCashBack`, `earnedPoints`).
- Fees and limits: `GET /Customer/Accounts/Default/Limits` (and the public `GET /Common/Accounts/Limits`) answer `{ limits, fees }` but the spec types them `unknown`; `limitsResponseSchema` in `packages/api` parses them and a type test fails once the spec is typed.
- Security finding: on the web platform (`Platform-Type: 1`, a claim of the token) `GET /Customer/Cards` returns at most one card in the detail shape of `GET /Customer/Cards/{id}`, including the full card number and the security code (a `TODO: Remove After Front Completed` branch), and the list shape of the app platform carries the decrypted full number too. The spec types the answer `unknown`; `cardsResponseSchema` keeps only the summary fields. The app shows the last four digits only and never renders the security code. The backend should stop returning both to the web.
- Profile changes: `PUT /Common/Users/Profile` changes the picture only; e-mail and phone change are two step flows with a code (`PUT /Customer/Users/Email` and `/PhoneNumber`, then `POST .../Verify`); the PIN change is `PUT /Common/Users/Password` (six digits, repeated). Errors use the `{ "error": "<message>" }` contract.

## Delivered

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

## Gaps and next steps

- Money movements, each as its own PR with the operations it needs: card deposit and withdraw by QR (`customerTransferCreateFiatDeposit`, `customerTransferCreateFiatWithdrawWithQr`, with `customerBankCard*`), precious metal buy and sell; also the fortune wheel (`customerFortuneWheel*`, `customerUserFortuneWheel*`), market (`customerProduct*`, `customerOrganization*`), friends and invitations (`customerFriend*`), feedback and support requests, card actions (`CustomerCard` status, auth settings, activation, lost or stolen), account creation, e-mail and phone change.
- The receipt has no PDF endpoint in the spec (`/Receipt/{id}` answers JSON), so the receipt page offers the browser print dialog (print styles hide the shell) to save a PDF.
- Transactions are shown for the default account only; the account switcher needs a select filter fed by the accounts query.
- The bundle is one 1.2 MB chunk (Recharts); route level code splitting is the first optimization.
- Customer permission ids are not mapped, so a 403 shows the generic error state.

## License

MIT, see the [repository license](../../LICENSE).
