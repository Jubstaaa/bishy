import { sizeLimit } from '@jubstaa/config/size-limit'
import { existsSync, readdirSync } from 'node:fs'

const DASHBOARDS = {
    backoffice: {
        initial: '{index,vendor-*,copy,rolldown-runtime}',
        limit: '390 kB',
    },
    customer: {
        initial: '{index,vendor-*,copy,rolldown-runtime}',
        limit: '340 kB',
    },
    merchant: {
        initial:
            '{index,vendor-*,copy,dist,sdk.gen,react-query.gen,label,rolldown-runtime}',
        limit: '365 kB',
    },
} as const

const LAZY_CHUNK_LIMIT = '150 kB'

const initialChunk = (initial: string) =>
    new RegExp(
        `^(${initial
            .slice(1, -1)
            .split(',')
            .join('|')
            .replaceAll('.', String.raw`\.`)
            .replaceAll('*', '.*')})`
    )

function lazyChunkBudgets(app: string, initial: string) {
    const assets = `apps/${app}/dist/assets`
    if (!existsSync(assets)) return {}
    const isInitial = initialChunk(initial)
    return Object.fromEntries(
        readdirSync(assets)
            .filter(file => file.endsWith('.js') && !isInitial.test(file))
            .map(file => [
                `${app} lazy chunk ${file}`,
                { limit: LAZY_CHUNK_LIMIT, path: `${assets}/${file}` },
            ])
    )
}

export default sizeLimit({
    ...Object.fromEntries(
        Object.entries(DASHBOARDS).flatMap(([app, { initial, limit }]) => [
            [
                app,
                {
                    limit,
                    path: [
                        `apps/${app}/dist/assets/${initial}*.js`,
                        `apps/${app}/dist/assets/*.css`,
                    ],
                },
            ],
            ...Object.entries(lazyChunkBudgets(app, initial)),
        ])
    ),
    web: {
        limit: '690 kB',
        path: [
            'apps/web/out/_next/static/**/*.js',
            'apps/web/out/_next/static/**/*.css',
        ],
    },
})
