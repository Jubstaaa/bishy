# Bishy

Web front end of Bishy, a Turkish multi-currency wallet: the marketing site and the customer, back-office and merchant dashboards. The .NET backend and the mobile app live elsewhere.

## Features

- `apps/web`: the marketing site, with the product pages, legal documents and the contact and Sanal POS application forms.
- `apps/backoffice`: the employee panel ([README](apps/backoffice/README.md)).
- `apps/merchant`: the brand panel ([README](apps/merchant/README.md)).
- `apps/customer`: the customer dashboard, phone first ([README](apps/customer/README.md)).
- `packages/emails`: the transactional and campaign e-mails, uploaded to OneSignal ([README](packages/emails/README.md)).

## Architecture

```mermaid
flowchart LR
    subgraph cloudflare["Cloudflare Workers, static assets only"]
        web["apps/web<br/>Next.js static export"]
        dashboards["apps/backoffice · merchant<br/>Refine SPAs"]
        customer["apps/customer<br/>React SPA"]
    end
    dashboard["packages/dashboard<br/>+ auth"]
    shared["packages/ui · i18n · content"]
    api["packages/api<br/>generated client"]
    backend[(".NET backend<br/>api.bishy.com.tr")]
    emails["packages/emails"] -->|HTML upload| onesignal[OneSignal]
    dashboards & customer --> dashboard
    web & dashboard --> shared
    web & dashboard --> api
    api -->|HTTPS| backend
```

- Every app is static files with no server code. The landing reads its data from the API while it builds; the dashboards call the API from the browser with HttpOnly cookie sessions, so no app touches a token.
- `packages/api` is generated from the backend's OpenAPI spec and validates requests and responses with Zod. `packages/dashboard` holds what every dashboard shares: the Refine tree, data tables, forms and the error model. `packages/auth` holds the cookie session.
- All data lives in the backend. Apps import packages only, packages never import apps; dependency-cruiser enforces it.

## Getting started

Requires Docker only.

```sh
cp apps/web/.env.example apps/web/.env.local
docker compose up --watch
```

This installs the dependencies inside the container and runs `turbo dev`: the landing on http://localhost:3000, the email preview on http://localhost:3010, and the back office, merchant and customer dashboards on http://localhost:5174, 5175 and 5176. Saving a file reloads the app. The first run also installs the lefthook hooks, which run in the container: before every commit ESLint and Prettier fix the staged files, and before every push `bun run typecheck` runs; if the hooks are missing, write them with `docker compose run --rm dev bunx lefthook install`. CI is the full check; `bun run verify` runs the same steps locally (format, lint, typecheck, test, knip, jscpd, depcruise, build, size and the landing's CSP check), so run it before pushing a large change:

```sh
docker compose run --rm dev bun run verify
```

Run any other command in the container the same way, for example `docker compose run --rm dev bun run api:sync`.

### Environment

The landing validates these with Zod when the build starts (`apps/web/src/env.ts`). `.env.dev` and `.env.production` hold the non-secret values of each deployment and are committed.

| Variable            | Purpose                                                                                                                             | Example                    |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `API_URL`           | Backend base URL; also the origin the browser forms post to                                                                         | `https://api.bishy.com.tr` |
| `SITE_URL`          | Canonical origin of this deployment                                                                                                 | `https://bishy.com.tr`     |
| `DEPLOY_ENV`        | `production` is indexable, `dev` sends `noindex` everywhere                                                                         | `dev`                      |
| `CF_IMAGE_DELIVERY` | `true` serves images through Cloudflare image transformations (`/cdn-cgi/image`), which only the deployed zone has; default `false` | `true`                     |

The dashboards validate theirs at start (`mountDashboard`); each mode has a committed `.env.<mode>` file.

| Variable           | Purpose                                                                | Example                    |
| ------------------ | ---------------------------------------------------------------------- | -------------------------- |
| `VITE_API_URL`     | Backend base URL; also the `connect-src` origin written to `_headers`  | `https://api.bishy.com.tr` |
| `VITE_LANDING_URL` | Landing site origin (customer app only), used for legal document links | `https://bishy.com.tr`     |

## Development

`bun run verify` runs the CI gate: `format:check`, `lint`, `typecheck`, `test`, `knip`, `jscpd`, `depcruise`, `build`, `size` and `test:export`. Other commands, each run with `docker compose run --rm dev`:

| Command                                         | What it does                                                                                                                           |
| ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `bun run test:export`                           | Check the landing's built pages against their CSP                                                                                      |
| `bun run api:sync`                              | Regenerate the API client from the backend spec (needs secrets)                                                                        |
| `bun run content:manifest`                      | Record a deliberate edit of a legal document                                                                                           |
| `bun run --cwd apps/<app> build:dev`            | Build a dashboard with `.env.dev`                                                                                                      |
| `bun run --cwd apps/<app> preview --ip 0.0.0.0` | Serve a build with `wrangler dev`, honouring `_headers`; add `-p 127.0.0.1:8787:8787` after `run` to reach it on http://localhost:8787 |

Design decisions that the code does not show:

- **Structure.** Code is grouped by feature (`apps/web/src/features/<feature>`, `apps/<dashboard>/src/pages/<feature>`) and moves to a shared folder only when a second feature needs it. Packages expose one entry through `exports`; apps have no barrels.
- **API client.** The generated client is committed, so builds and tests need no secrets and spec changes are reviewable diffs. Only the `API sync` workflow (`gh workflow run api-sync.yml`) regenerates it, through a pull request. Operations the spec leaves untyped go through `packages/api/src/backend-schemas.ts`; typecheck fails once the spec types them.
- **Errors.** `classifyError` in `packages/dashboard/src/errors` turns anything thrown into one `AppError` with a kind, a Turkish message, field errors and a support code from `x-request-id`. Backend text is shown only for 400, 409, 422 and 423. Money-moving failures on a network error say the outcome is uncertain. Only network, timeout and 5xx failures are retried.
- **Size.** Every dashboard page loads through `lazyPage`, and `.size-limit.ts` caps each app's initial load and each lazy chunk. The landing has no size budget; Lighthouse CI measures it instead.
- **Legal content.** Documents in `packages/content` are kept byte for byte: `content.manifest.json` holds a hash of each and a test fails on any undeliberate edit.
- **CSP on a static host.** The landing's policy is split: `_headers` holds what a `<meta>` policy cannot, and each page carries a `<meta>` policy with the hashes of its inline scripts. Nonces need a server, and the hashes overflow Cloudflare's 2,000-character header line.
- **Landing data.** Pages load their API data at build time. When the API is unreachable the build logs `Build warning: <section> could not be loaded from the API` and ships that section empty, so check the deploy log.
- **Consent.** There is no analytics. The Meta pixel loads only after the visitor accepts the consent banner, and never on the sales contract page, whose query string carries personal data.
- **Dependency overrides.** `overrides` in `package.json` lift a vulnerable version that one dependency holds back, and each is scoped to that dependency. Each can go once `bun audit` is clean without it, and Renovate proposes only their minor and patch updates, because the parents decide the major.
    - `@hey-api/json-schema-ref-parser` > `js-yaml` 4.x: the parser pins 4.2.0; `@lhci/utils` keeps its own 5.x.
    - `@hey-api/shared` > `cross-spawn` 7.x: the package pins 7.0.6.
    - `@lhci/cli` > `chrome-launcher` 1.x: 0.13 pulls `rimraf` 3 and a vulnerable `glob` 7; the CLI only calls `Launcher.getInstallations()`.
    - `@tailwindcss/typography` > `postcss-selector-parser` 6.x: the plugin pins 6.0.10.
    - `archiver-node` > `readdir-glob` 4.x and `minimatch` 11.x: `archiver-node` 8.0.9 and its `readdir-glob` 3 ask for a vulnerable `minimatch` 10; `readdir-glob` 4 is its own fix.

## Backend requirements

The web app has no server code, so the backend has to provide:

- CORS for `https://test.bishy.com.tr` and `https://bishy.com.tr` on `POST /Common/Contacts` and `POST /Common/VposApplies`.
- Turnstile verification and per-IP rate limiting (`429`) on those two endpoints. The widgets `bishy-web-dev` and `bishy-web` exist in the Cloudflare account; the forms add the token once the backend accepts it.
- `POST /Auth/Cookie/Logout` that clears both cookies even when the access token has expired.
- Ideally RFC 9457 problem details on `400` and `422` and an `x-request-id` header on every response; both are read when present.

## Deployment

Every app is an assets-only Cloudflare Worker (no script, no bindings) on the `bishy.com.tr` zone.

- Every deploy workflow first runs CI (`ci.yml`) on the same commit and deploys only when it passed.
- A merge to `main` deploys the landing to `test.bishy.com.tr` and every changed dashboard to its dev Worker, then runs the shared Playwright smoke test against it.
- A release tag from release-please builds the landing with `.env.production`, promotes it on the `production` GitHub environment, then runs the same smoke test against `bishy.com.tr`. `deploy-dashboards.yml` deploys the dashboards to production on demand; they have no production hostname yet, so nothing is smoke-tested there.
- Pull requests that touch the landing smoke-test its local build over HTTPS on the Lighthouse pages; pull requests that touch a dashboard smoke-test the login page of each dashboard's local build, served on the dev port the API allows by CORS.
- The smoke tests run in Desktop Chrome, Firefox and Safari, Pixel 7 and iPhone 15. The deployed sites are behind a Cloudflare challenge, which the smoke passes with the `SMOKE_ACCESS_TOKEN` secret in an `Authorization` header.
- The landing's data is read at build time, so a back-office change reaches the site with the next deploy: `gh workflow run deploy-dev.yml`, or `gh workflow run deploy.yml --ref <tag>` for production.
- The Rollback workflow serves the previous production version or a given version id.

Deploy jobs are skipped until the repository variable `CLOUDFLARE_DEPLOY` is `true`. They need the secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`, and release-please needs the GitHub App (`APP_CLIENT_ID` variable, `APP_PRIVATE_KEY` secret). The zone needs image transformations enabled and a rule that lets the build runner reach `API_URL`.

## License

MIT. See [LICENSE](LICENSE).
