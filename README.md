# Bishy

Web front end of Bishy, a Turkish multi-currency wallet: the marketing site and, later, the customer, back-office and merchant apps. It is a Bun and Turborepo monorepo that only holds user interfaces and the API client; the .NET backend and the mobile app live elsewhere.

## Getting started

Requirements: Node 26 (see `.node-version`) and Bun 1.4.

```sh
bun install
cp .env.example .env
bun run dev
```

## Usage

| Command             | What it does                                |
| ------------------- | ------------------------------------------- |
| `bun run dev`       | Start every app in watch mode               |
| `bun run build`     | Build every workspace                       |
| `bun run lint`      | ESLint with type information, zero warnings |
| `bun run typecheck` | TypeScript in every workspace               |
| `bun run test`      | Vitest in every workspace                   |
| `bun run knip`      | Unused files, exports and dependencies      |
| `bun run jscpd`     | Duplicate code, at most 3 percent           |
| `bun run depcruise` | Layering rules                              |

## Development

```
apps/        deployable applications; an app never imports another app
packages/    shared libraries; a package imports only lower packages
```

Apps import packages by their workspace name and reach their own code through the `@/` alias; imports that climb two folders are forbidden. Tooling comes from `@jubstaa/config`: ESLint presets, Prettier, TypeScript bases, the dependency-cruiser preset and the repository policy checked by `alint`.

Commits and pull request titles follow Conventional Commits. Releases are cut by release-please in manifest mode with one version for the whole repository.

## Deployment

No application is deployed yet; the first one is `apps/web`.

## License

MIT. See [LICENSE](LICENSE).
