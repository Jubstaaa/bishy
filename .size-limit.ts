import { sizeLimit } from '@jubstaa/config/size-limit'
import { existsSync, readdirSync, readFileSync } from 'node:fs'

interface Budget {
    limit: string
    path: string | string[]
}

const DASHBOARDS: Record<string, string> = {
    backoffice: '400 kB',
    customer: '365 kB',
    merchant: '370 kB',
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

const WEB_INITIAL_LIMIT = '250 kB'
const WEB_CHUNK_LIMIT = '120 kB'
const WEB_SCENE_LIMIT = '300 kB'
const SCENE_MARKER = 'WebGLRenderer'
const WEB_OUT = 'apps/web/out'
const WEB_CHUNKS = `${WEB_OUT}/_next/static/chunks`

const WEB_INITIAL_ASSET =
    /<(?:script[^>]+src|link[^>]+(?:rel="stylesheet"|as="script")[^>]+href)="\/_next\/static\/chunks\/([^"]+)"/g

function webBudgets(): [string, Budget][] {
    const html = `${WEB_OUT}/index.html`
    if (!existsSync(html)) return []
    const initial = [
        ...new Set(
            [...readFileSync(html, 'utf8').matchAll(WEB_INITIAL_ASSET)].map(
                ([, file]) => file ?? ''
            )
        ),
    ]
    const later = readdirSync(WEB_CHUNKS).filter(
        file => file.endsWith('.js') && !initial.includes(file)
    )
    return [
        [
            'web initial',
            {
                limit: WEB_INITIAL_LIMIT,
                path: initial.map(file => `${WEB_CHUNKS}/${file}`),
            },
        ],
        ...later.map((file): [string, Budget] => {
            const path = `${WEB_CHUNKS}/${file}`
            return readFileSync(path, 'utf8').includes(SCENE_MARKER)
                ? [`web 3d scene ${file}`, { limit: WEB_SCENE_LIMIT, path }]
                : [`web chunk ${file}`, { limit: WEB_CHUNK_LIMIT, path }]
        }),
    ]
}

const budgets: Record<string, Budget> = Object.fromEntries(webBudgets())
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
