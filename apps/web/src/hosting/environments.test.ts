import { parse as parseJsonc } from 'jsonc-parser'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { parseEnv as parse } from 'node:util'
import { describe, expect, it } from 'vitest'

import { parseEnv } from '@/env'

const ROOT = join(import.meta.dirname, '..', '..')

interface WranglerEnv {
    main?: string
    name?: string
    routes: { custom_domain: boolean; pattern: string }[]
    workers_dev: boolean
}

const wrangler = parseJsonc(
    readFileSync(join(ROOT, 'wrangler.jsonc'), 'utf8')
) as WranglerEnv & {
    assets: { directory: string; not_found_handling: string }
    env: { dev: WranglerEnv }
    name: string
}

const dotenv = (name: string) => parse(readFileSync(join(ROOT, name), 'utf8'))

describe.each([
    ['production', '.env.production', wrangler],
    ['dev', '.env.dev', wrangler.env.dev],
] as const)('%s environment', (deploy, file, worker) => {
    it('has a valid committed env file', () => {
        expect(parseEnv(dotenv(file)).DEPLOY_ENV).toBe(deploy)
    })

    it('is served on custom domains only', () => {
        expect(worker.workers_dev).toBe(false)
        expect(worker.routes.every(route => route.custom_domain)).toBe(true)
    })

    it('has no Worker script', () => {
        expect(worker.main).toBeUndefined()
    })
})

describe('assets', () => {
    it('serves the static export and its 404 page', () => {
        expect(wrangler.assets).toEqual({
            directory: 'out',
            not_found_handling: '404-page',
        })
    })
})

describe('worker names', () => {
    it('keeps the dev deployment and hostname apart from production', () => {
        expect(wrangler.env.dev.name).toBe('bishy-web-dev')
        expect(wrangler.name).toBe('bishy-web')
        expect(wrangler.env.dev.routes.map(route => route.pattern)).toEqual([
            'test.bishy.com.tr',
        ])
        expect(wrangler.routes.map(route => route.pattern)).toEqual([
            'bishy.com.tr',
        ])
    })
})

describe('backends', () => {
    it('builds the dev deployment against the test API, never production data', () => {
        expect(dotenv('.env.dev').API_URL).toBe('https://testapi.bishy.com.tr')
        expect(dotenv('.env.production').API_URL).toBe(
            'https://api.bishy.com.tr'
        )
    })
})
