import { sizeLimit } from '@jubstaa/config/size-limit'
import { existsSync, readdirSync, readFileSync } from 'node:fs'

interface Budget {
    limit: string
    path: string | string[]
}

const DASHBOARDS: Record<string, string> = {
    backoffice: '465 kB',
    customer: '425 kB',
    merchant: '410 kB',
}

const LAZY_CHUNK_LIMIT = '150 kB'

const INITIAL_ASSET =
    /<(?:script[^>]+src|link[^>]+rel="(?:modulepreload|stylesheet)"[^>]+href)="\/assets\/([^"]+)"/g

function initialAssets(app: string): string[] {
    const html = `apps/${app}/dist/index.html`
    if (!existsSync(html)) return []
    return [...readFileSync(html, 'utf8').matchAll(INITIAL_ASSET)].map(
        ([, file]) => file ?? ''
    )
}

function lazyChunkBudgets(app: string, initial: string[]): [string, Budget][] {
    const assets = `apps/${app}/dist/assets`
    if (!existsSync(assets)) return []
    return readdirSync(assets)
        .filter(file => file.endsWith('.js') && !initial.includes(file))
        .map(file => [
            `${app} lazy chunk ${file}`,
            { limit: LAZY_CHUNK_LIMIT, path: `${assets}/${file}` },
        ])
}

const budgets: Record<string, Budget> = {
    web: {
        limit: '690 kB',
        path: [
            'apps/web/out/_next/static/**/*.js',
            'apps/web/out/_next/static/**/*.css',
        ],
    },
}
for (const [app, limit] of Object.entries(DASHBOARDS)) {
    const initial = initialAssets(app)
    budgets[app] = {
        limit,
        path: initial.map(file => `apps/${app}/dist/assets/${file}`),
    }
    for (const [name, budget] of lazyChunkBudgets(app, initial))
        budgets[name] = budget
}

export default sizeLimit(budgets)
