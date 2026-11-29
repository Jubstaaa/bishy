import { parse as parseJsonc } from 'jsonc-parser'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { parseEnv as parse } from 'node:util'
import { describe, expect, it } from 'vitest'

import { parseEnv } from '@/env'

const ROOT = join(import.meta.dirname, '..', '..')

interface Binding {
    binding?: string
    bucket_name?: string
    service?: string
}

interface WranglerEnv {
    name?: string
    r2_buckets: Binding[]
    routes: { custom_domain: boolean; pattern: string }[]
    services: Binding[]
    vars: Record<string, string>
    workers_dev: boolean
}

const wrangler = parseJsonc(
    readFileSync(join(ROOT, 'wrangler.jsonc'), 'utf8')
) as WranglerEnv & {
    env: { dev: WranglerEnv }
    name: string
}

const dotenv = (name: string) => parse(readFileSync(join(ROOT, name), 'utf8'))

describe.each([
    ['production', '.env.production', wrangler],
    [
        'dev',
        '.env.dev',
        { ...wrangler.env.dev, name: wrangler.env.dev.name ?? '' },
    ],
] as const)('%s environment', (deploy, file, worker) => {
    it('has a valid committed env file', () => {
        expect(parseEnv(dotenv(file)).DEPLOY_ENV).toBe(deploy)
    })

    it('repeats the runtime variables in wrangler.jsonc', () => {
        const values = dotenv(file)
        for (const key of Object.keys(worker.vars)) {
            expect(worker.vars[key], key).toBe(values[key])
        }
    })

    it('binds its own cache bucket and calls itself', () => {
        expect(worker.services[0]?.service).toBe(worker.name)
        expect(worker.r2_buckets[0]?.binding).toBe('NEXT_INC_CACHE_R2_BUCKET')
    })

    it('is served on custom domains only', () => {
        expect(worker.workers_dev).toBe(false)
        expect(worker.routes.every(route => route.custom_domain)).toBe(true)
    })
})

describe('worker names', () => {
    it('keeps the dev worker, bucket and hostname apart from production', () => {
        expect(wrangler.env.dev.name).not.toBe(wrangler.name)
        expect(wrangler.env.dev.r2_buckets[0]?.bucket_name).not.toBe(
            wrangler.r2_buckets[0]?.bucket_name
        )
        expect(wrangler.env.dev.routes.map(route => route.pattern)).toEqual([
            'testwww.bishy.com.tr',
        ])
        expect(wrangler.routes.map(route => route.pattern)).toEqual([
            'bishy.com.tr',
            'www.bishy.com.tr',
        ])
    })
})
