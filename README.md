# Bishy

Web front end of Bishy, a Turkish multi-currency wallet: the marketing site and, later, the customer, back-office and merchant apps. It is a Bun and Turborepo monorepo that holds user interfaces and the API client only; the .NET backend and the mobile app live elsewhere.

## Features

- `apps/web`: the marketing site, Next.js 16 deployed to a Cloudflare Worker with OpenNext. Landing data (campaigns, card types, limits, FAQ) is fetched in Server Components and refreshed by ISR every hour, so editing it in the back-office needs no rebuild. Pages: home, `/cashback`, `/bishy-card`, `/fees-and-limits`, `/faq`, `/todeb-hakem-heyeti`, `/pay-with-link`, `/vpos` (with the application form), `/iletisim`, the legal documents, blog, press and projects; the old URLs are unchanged, and the legacy `/tr` and `/en` prefixes redirect.
- `packages/ui`: HeroUI v3 theme with the brand tokens (blue `#008CFF`, light primary `#088CFF`, dark primary `#006FEE`) and the Maven Pro font setup.
- `packages/i18n`: Turkish message catalog with typed keys on `use-intl`. There is no locale path prefix; adding a locale means adding a catalog and a negotiation step.
- `packages/api`: typed client, Zod schemas and TanStack Query options generated from the committed OpenAPI snapshot.
- `packages/content`: Turkish legal, campaign and contract documents as MDX with front matter (`title`, `slug`, optional `description` and `date`); blog, press and project posts use the same format and none exist yet.
- `apps/customer`, `apps/backoffice`, `apps/merchant` are planned as Vite, React 19 and TanStack Router SPAs served as static assets by a Worker. They authenticate through HttpOnly cookies set by the backend, so no app touches tokens.

## Getting started

Requirements: Node 26 (see `.node-version`) and Bun 1.4.

```sh
bun install
cp apps/web/.env.example apps/web/.env.local
bun run dev
```

### Environment

Validated with Zod when the build starts (`apps/web/src/env.ts`); only public identifiers use `NEXT_PUBLIC_`.

| Variable                         | Purpose                                                       | Example                    |
| -------------------------------- | ------------------------------------------------------------- | -------------------------- |
| `API_URL`                        | Backend base URL; also the origin the browser forms post to   | `https://api.bishy.com.tr` |
| `SITE_URL`                       | Canonical origin of this deployment                           | `https://bishy.com.tr`     |
| `DEPLOY_ENV`                     | `production` is indexable, `dev` sends `noindex` everywhere   | `dev`                      |
| `NEXT_PUBLIC_CF_ANALYTICS_TOKEN` | Optional Cloudflare Web Analytics token                       | empty                      |
| `NEXT_PUBLIC_APP_STORE_URL`      | Optional; enables the MobileApplication structured data       | empty                      |
| `NEXT_PUBLIC_PLAY_STORE_URL`     | Optional; same                                                | empty                      |
| `NEXT_PUBLIC_SAME_AS`            | Optional comma separated social profile URLs for Organization | empty                      |

`apps/web/.env.production` and `apps/web/.env.dev` hold the non-secret values of each deployment and are committed; `wrangler.jsonc` repeats the runtime ones, and a test keeps both in step.

## Usage

| Command                               | What it does                                                     |
| ------------------------------------- | ---------------------------------------------------------------- |
| `bun run dev`                         | Start every app in watch mode                                    |
| `bun run build`                       | Build every workspace                                            |
| `bun run lint`                        | ESLint with type information, zero warnings                      |
| `bun run typecheck`                   | TypeScript in every workspace                                    |
| `bun run test`                        | Vitest in every workspace, including axe checks                  |
| `bun run knip`                        | Unused files, exports and dependencies                           |
| `bun run jscpd`                       | Duplicate code, at most 3 percent                                |
| `bun run depcruise`                   | Layering rules                                                   |
| `bun run api:sync`                    | Fetch the backend spec and regenerate the client (needs secrets) |
| `bun run content:manifest`            | Rewrite `content.manifest.json` after a deliberate content edit  |
| `bun run --cwd apps/web build:worker` | OpenNext build, then print the compressed Worker size            |
| `bun run --cwd apps/web lighthouse`   | Lighthouse CI with budgets (needs a production build and Chrome) |

## Development

```
apps/        deployable applications; an app never imports another app
packages/    shared libraries; ui, i18n, api and content are all leaves for now
```

Apps import packages by workspace name and reach their own code through the `@/` alias; imports that climb two folders are forbidden. Dependency-cruiser enforces the layering (apps import packages only, packages never import apps, leaf packages import no other package). Tooling comes from `@jubstaa/config`. Commits and pull request titles follow Conventional Commits.

### Content

The prose of the archived Next.js site was moved byte for byte into `packages/content/src/<kind>/<slug>.mdx` (kinds `legal`, `docs`, `blog`, `press`, `projects`; only long legal documents are MDX, the inner pages such as `/about-us` and `/iletisim` are TSX components with their copy in `packages/i18n`); `content.manifest.json` records the sha256 of every body and the old source file, and `content.source-text.json` holds the visible text of each old document, produced once from the old repository. Tests fail when a body differs from its manifest entry or when its rendered text differs from the old text, so edits are deliberate: change the MDX, then run `bun run content:manifest`. Front matter is read by `remark-mdx-frontmatter` inside `@next/mdx`; the plugins are passed by absolute path because the loader resolves them from its own folder. The app-store reviews of the old home page were scraped at build time and no snapshot exists in the old repository, so there is no `reviews.json`.

### API client

The client in `packages/api/src/generated` is committed, exactly as written by `@hey-api/openapi-ts`, so build, lint and tests need no secrets and spec changes show up as reviewable diffs. The spec itself is not stored: `bun run api:sync` lets the generator read `https://api.bishy.com.tr/openapi/v1.json` with HTTP Basic auth, taking `OPENAPI_BASIC_USER` and `OPENAPI_BASIC_PASSWORD` from the environment or a gitignored `.env` at the repository root. The `API sync` workflow runs on demand (`gh workflow run api-sync.yml`) and opens or updates a pull request when the output changed; set both names as repository secrets (it skips with a notice until then). Responses and requests are validated with the generated Zod schemas. The few operations whose response is still untyped in the spec (today `/Common/Accounts/Limits`) are read through `packages/api/src/pendingBackendTyping.ts`; typecheck fails once the spec types them, which is the signal to delete the stub. See `packages/api/README.md`.

### Assets

The original artwork of the old site is kept untouched, and only what the implemented pages reference is carried over. Thirty-one files (3.9 MB: the logos, store badges, hero mockup and poster frames, icons, the artwork of the home sections, the Bishy Kart, cashback, Sanal POS and Link ile Öde pages, and the three TÖDEB Hakem Heyeti documents under `docs`) are committed under `apps/web/public`, and `assets.committed.json` records the sha256 of each; a test fails when a committed file differs from it or when no code references it. Images stay under 1 MiB; files under `docs/` may reach 2 MiB because the arbitration board brochure is 1.07 MiB. `bun run assets:sync <old public dir>` copies the files the code references from the old project's `public` folder and rewrites the manifest; everything else in the old folder (dashboard-only art, the English frames, `step1.jpg` to `step3.jpg`, which no page of the old site referenced, files no page used) stays in the archived repository until a page needs it. Maven Pro comes from `@fontsource-variable/maven-pro`: its advance widths match the old project's TTF files for all six weights, so the old font files are not copied. The old site showed the English store badges (`*-en.png`) on its Turkish pages, and the new one does the same.

### Hero video

The old hero scrolled through 158 desktop and 153 mobile JPEG frames (27 MB and 24 MB). It is now one H.264 video per device, built from the original Turkish frames with every frame a keyframe (`-g 1`), so seeking is instant: 5.8 MB desktop at 1920x1080 and 5.0 MB mobile at 1080x1920, committed as `apps/web/public/media/hero-<device>.<hash>.mp4` and served with `Cache-Control: public, max-age=31536000, immutable`. The encode measured 45.4 dB (desktop) and 46.2 dB (mobile) PSNR against the source frames. `bun run assets:hero --source <old public/images/sequence>` checks every source frame against `hero.frames.json` (sha256, 311 frames) and runs the same two ffmpeg commands, then renames the outputs after their hash and rewrites `src/config/hero-media.json`; rebuilding on the same ffmpeg gives identical bytes. The page shows the first frame as a poster (original JPEG in development, AVIF or WebP through Cloudflare image transformations in production, preloaded for the matching viewport), so the video is never the LCP element and starts downloading only after the page has loaded. A `<video muted playsinline preload="auto">` replaces the poster once its first frame has loaded, and `currentTime` follows scroll progress through `requestAnimationFrame`. Only the video of the matching breakpoint is requested; `prefers-reduced-motion` and any load error keep the static poster; the container keeps the old heights (700vh mobile, 300vh desktop) and its aspect ratio is fixed, so nothing shifts.

### Pages and data

The home page and every data page (`/cashback`, `/bishy-card`, `/fees-and-limits`, `/faq`) set `revalidate = 3600` and load their own endpoint through `packages/api` (`loadCashbacks`, `loadCardTypes`, `loadLimits`, `loadFaqs`), so a page fetches only what it shows: the home page two endpoints, each other page one. FAQ structured data is emitted only on the pages that show the questions (`/faq` and `/cashback`). At build time an unreachable API renders the section empty; while serving, a failed revalidation throws so Next keeps the last good page. A cold cache with an unreachable API therefore answers 500 instead of an empty page.

### SEO and security

- Metadata API with `metadataBase`, title template, canonical per page, Open Graph and Twitter cards, icons, manifest and theme color; `sitemap.ts` is generated from `src/config/site.ts`, and a test fails if a listed route has no page.
- JSON-LD (Organization, WebSite, MobileApplication, FAQPage, BreadcrumbList, Article) goes through one escaping helper.
- `www` redirects to the apex in production; legacy `/tr` and `/en` URLs redirect through a typed map; dev is `noindex` through `X-Robots-Tag` and `robots.txt`.
- Headers (`src/config/headers.ts`): an enforced CSP, a Report-Only CSP, HSTS without preload, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, COOP, CORP, `X-Frame-Options`. The enforced policy still allows inline scripts because Next's inline flight payload cannot be hashed on cached pages; the Report-Only policy removes them so violations can be measured before tightening `script-src`.
- `/.well-known/security.txt` expires on 2027-11-29; a test fails after that date so it is renewed.
- Forms: the contact and Sanal POS application forms contain no server code of their own. The browser validates with Zod and react-hook-form and posts straight to the backend through `packages/api` (`commonContactCreateContact`, `commonVposApplyCreateVposApply`, `Accept-Language: tr`); `apps/web/src/forms/submit.ts` turns the answer into a Turkish success or error state and never throws. The API origin is added to `connect-src` at build time from `API_URL`.
- Analytics: Cloudflare Web Analytics, loaded only after the visitor accepts in the consent banner and only when a token is set.
- Pipeline: Lighthouse CI asserts performance at least 0.9, accessibility and best practices at least 0.95 and SEO 1.0. Component tests run axe in happy-dom, which does not cover colour contrast; Lighthouse does.

## Backend requirements

The web app has no server code, so the backend project has to do what the removed Worker routes did:

- CORS: allow the origins `https://testwww.bishy.com.tr`, `https://bishy.com.tr` and `https://www.bishy.com.tr` on `POST /Common/Contacts` and `POST /Common/VposApplies`, including the preflight (`Content-Type` and `Accept-Language` request headers). This is backend configuration, not code of this repository.
- Turnstile: verify a token on the contact and Sanal POS endpoints through Cloudflare siteverify. The widgets `bishy-web-dev` and `bishy-web` exist in the bishy Cloudflare account and their site keys are in the Cloudflare dashboard. The web app adds the widget back, with a `turnstileToken` in the request body, once the backend accepts it.
- Rate limiting: limit requests per IP on those two endpoints and answer `429` when the limit is hit; the forms show a "too many attempts" message for it.
- Errors: `400` and `422` make the forms ask the visitor to check their details (the generated `ErrorResponse` carries a single `error` string, so no field level errors are mapped); any other failure shows a "try again later" message.

## Deployment

Environments run on Cloudflare (zone `bishy.com.tr`). A merge to `main` deploys the dev Worker `bishy-web-dev` on `testwww.bishy.com.tr`. A release tag (cut by release-please, one version for the repository, manifest mode) uploads a version of the production Worker `bishy-web` on `bishy.com.tr` and `www.bishy.com.tr`, then promotes it to 100 percent in a job on the `production` GitHub environment, where required reviewers can be added. The Rollback workflow serves the previous production version or a given version id.

Deploy jobs are skipped until `CLOUDFLARE_DEPLOY` is `true`.

One time setup:

1. Repository variable `CLOUDFLARE_DEPLOY` set to `true`; repository secrets `CLOUDFLARE_API_TOKEN` (Workers Scripts and Workers KV Storage edit) and `CLOUDFLARE_ACCOUNT_ID`.
2. Repository variable `APP_ID` and secret `APP_PRIVATE_KEY` of the GitHub App used by release-please.
3. The two KV namespaces already exist in the account and are bound in `wrangler.jsonc`: `bishy-web-isr` (production) and `bishy-web-isr-dev` (dev). Enable Cloudflare image transformations on the zone, otherwise `/cdn-cgi/image` URLs return 404. The API token needs Workers Scripts edit and Workers KV Storage edit.
4. A zone rule that lets the Worker reach `API_URL`: the API zone currently answers non-browser clients with a Cloudflare challenge, which makes the landing sections render empty.

### ISR cache (KV)

OpenNext's incremental cache is the KV namespace bound as `NEXT_INC_CACHE_KV` (`kvIncrementalCache` in `open-next.config.ts`). There is no R2, D1 or Durable Object. Deploys write the prerendered pages into it (`populateCache`), and a revalidation writes the refreshed page and the fetch results it needs back. The KV free plan allows 1,000 writes and 100,000 reads per day per account. Each of the five data pages (home, cashback, Bishy Kart, fees and limits, FAQ) revalidates at most once per 3600 seconds and only when someone visits, and the four endpoints are cached once each however many pages use them: at most 5 page entries and 4 fetch entries an hour, 216 writes a day, below the free write limit even with the dev Worker sharing it, and reads are far below the read limit. If the write limit is ever hit, writes fail while stale pages keep being served; the option is the Workers Paid plan. The dev Worker shares the account quota.

### Worker size

Cloudflare limits a Worker to 3 MiB compressed on the Workers Free plan and 10 MiB on the Paid plan. `build:worker` prints the compressed size of the bundle (currently about 1.4 MiB) and warns above 3 MiB; it fails above 10 MiB.

## License

MIT. See [LICENSE](LICENSE).
