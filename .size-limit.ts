import { sizeLimit } from '@jubstaa/config/size-limit'
import { existsSync, readdirSync } from 'node:fs'

interface Budget {
    limit: string
    path: string | string[]
}

const BASE_INITIAL = ['index', 'vendor-', 'copy', 'rolldown-runtime']

const DASHBOARDS: Record<string, { initial: string[]; limit: string }> = {
    backoffice: { initial: BASE_INITIAL, limit: '390 kB' },
    customer: { initial: BASE_INITIAL, limit: '340 kB' },
    merchant: {
        initial: [
            ...BASE_INITIAL,
            'dist',
            'sdk.gen',
            'react-query.gen',
            'label',
        ],
        limit: '380 kB',
    },
}

const LAZY_CHUNK_LIMIT = '150 kB'

function initialBudget(app: string, initial: string[], limit: string) {
    const prefixes = initial.map(prefix => `${prefix}*`).join(',')
    return {
        limit,
        path: [
            `apps/${app}/dist/assets/{${prefixes}}.js`,
            `apps/${app}/dist/assets/*.css`,
        ],
    }
}

function lazyChunkBudgets(app: string, initial: string[]): [string, Budget][] {
    const assets = `apps/${app}/dist/assets`
    if (!existsSync(assets)) return []
    return readdirSync(assets)
        .filter(
            file =>
                file.endsWith('.js') &&
                !initial.some(prefix => file.startsWith(prefix))
        )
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
for (const [app, { initial, limit }] of Object.entries(DASHBOARDS)) {
    budgets[app] = initialBudget(app, initial, limit)
    for (const [name, budget] of lazyChunkBudgets(app, initial))
        budgets[name] = budget
}

export default sizeLimit(budgets)
