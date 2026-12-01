import { campaignDocuments } from '@bishy/content/slugs'
import { describe, expect, it } from 'vitest'

import { CONTRACT_PATH } from '@/features/documents/contract'
import { ROUTES } from '@/site/site'

import { edgeFiles } from './edgeFiles'
import { redirects } from './redirects'

const MAX_HEADER_RULES = 100
const MAX_HEADER_LINE = 2000
const MAX_STATIC_REDIRECTS = 2000
const MAX_DYNAMIC_REDIRECTS = 100
const MAX_REDIRECT_LINE = 1000

const pages = [
    { inlineScripts: ['home()'], route: '/' },
    { inlineScripts: ['missing()'], route: '/404' },
    { inlineScripts: ['contract()'], route: CONTRACT_PATH },
]
const production = edgeFiles({
    apiOrigin: 'https://api.bishy.com.tr',
    deployEnv: 'production',
    pages,
})
const dev = edgeFiles({
    apiOrigin: 'https://api.bishy.com.tr',
    deployEnv: 'dev',
    pages,
})

const isDynamic = (source: string) => /\*|:[a-z]/i.test(source)

function blocks(file: string): Map<string, string[]> {
    return new Map(
        file
            .trim()
            .split('\n\n')
            .map(block => {
                const [source = '', ...lines] = block.split('\n')
                return [source, lines.map(line => line.trim())]
            })
    )
}

describe('_headers', () => {
    const rules = blocks(production.headers)

    it('applies the security headers to every path', () => {
        const all = rules.get('/*') ?? []
        expect(all.map(line => line.split(':')[0])).toEqual([
            'Content-Security-Policy',
            'Strict-Transport-Security',
            'X-Content-Type-Options',
            'Referrer-Policy',
            'Permissions-Policy',
            'Cross-Origin-Opener-Policy',
            'Cross-Origin-Resource-Policy',
            'X-Frame-Options',
        ])
        expect(all.join('\n')).toContain('connect-src')
        expect(all.join('\n')).toContain('https://api.bishy.com.tr')
    })

    it('caches hashed assets and media for a year', () => {
        const immutable = ['Cache-Control: public, max-age=31536000, immutable']
        expect(rules.get('/_next/static/*')).toEqual(immutable)
        expect(rules.get('/media/*')).toEqual(immutable)
    })

    it('keeps the contract out of caches and search results', () => {
        expect(rules.get(CONTRACT_PATH)).toEqual(
            expect.arrayContaining([
                'Cache-Control: no-store',
                'X-Robots-Tag: noindex, nofollow',
            ])
        )
    })

    it('gives each page its own policy in place of the catch-all one', () => {
        const home = rules.get('/') ?? []
        expect(home[0]).toBe('! Content-Security-Policy')
        expect(home[1]).toMatch(/^Content-Security-Policy: /)
        expect(production.headers.indexOf('\n/\n')).toBeGreaterThan(
            production.headers.indexOf('/*\n')
        )
    })

    it('hides the whole dev site from crawlers and not production', () => {
        expect(blocks(dev.headers).get('/*')).toContain(
            'X-Robots-Tag: noindex, nofollow'
        )
        expect(rules.get('/*')?.join('\n')).not.toContain('X-Robots-Tag')
    })

    it('stays within the Cloudflare limits', () => {
        for (const file of [production.headers, dev.headers]) {
            expect(blocks(file).size).toBeLessThanOrEqual(MAX_HEADER_RULES)
            for (const line of file.split('\n')) {
                expect(line.length).toBeLessThanOrEqual(MAX_HEADER_LINE)
            }
        }
    })
})

describe('_redirects', () => {
    const lines = production.redirects.trim().split('\n')
    const parsed = lines.map(line => line.split(' '))

    it('has one permanent line per redirect', () => {
        expect(lines).toHaveLength(redirects.length)
        expect(parsed.every(parts => parts.length === 3)).toBe(true)
        expect(parsed.every(parts => parts[2] === '301')).toBe(true)
    })

    it('stays within the Cloudflare limits', () => {
        const sources = redirects.map(redirect => redirect.source)
        expect(
            sources.filter(source => !isDynamic(source)).length
        ).toBeLessThanOrEqual(MAX_STATIC_REDIRECTS)
        expect(sources.filter(isDynamic).length).toBeLessThanOrEqual(
            MAX_DYNAMIC_REDIRECTS
        )
        for (const line of lines) {
            expect(line.length).toBeLessThanOrEqual(MAX_REDIRECT_LINE)
        }
    })

    it('lists static redirects before dynamic ones and has no duplicate source', () => {
        const flags = redirects.map(redirect => isDynamic(redirect.source))
        expect(flags).toEqual([...flags].sort((a, b) => Number(a) - Number(b)))
        const sources = redirects.map(redirect => redirect.source)
        expect(new Set(sources).size).toBe(sources.length)
    })

    it('sends the old minted documents to /docs before the locale catch-all', () => {
        const map = new Map(
            parsed.map(([source, destination]) => [source, destination])
        )
        for (const prefix of ['', '/tr', '/en']) {
            expect(map.get(`${prefix}/minted-docs/*`)).toBe('/docs/:splat')
        }
        const order = parsed.map(([source]) => source)
        expect(order.indexOf('/tr/minted-docs/*')).toBeLessThan(
            order.indexOf('/tr/*')
        )
        expect(order.indexOf('/en/minted-docs/*')).toBeLessThan(
            order.indexOf('/en/*')
        )
    })

    it('only points at pages that exist', () => {
        const known = new Set([
            ...ROUTES.map(route => route.path),
            ...campaignDocuments.map(document => `/docs/${document.slug}`),
        ])
        const targets = redirects
            .map(redirect => redirect.destination)
            .filter(destination => !destination.includes(':'))
        expect(targets.length).toBeGreaterThan(0)
        for (const target of targets) {
            expect(known.has(target), target).toBe(true)
        }
    })

    it('maps every old public URL, with and without the locale prefix', () => {
        const map = new Map(redirects.map(r => [r.source, r.destination]))
        for (const prefix of ['', '/tr', '/en']) {
            expect(map.get(`${prefix}/contact`)).toBe('/iletisim')
            expect(map.get(`${prefix}/money-transfer`)).toBe('/')
            expect(map.get(`${prefix}/cookie-policy`)).toBe('/cerez-politikasi')
            expect(map.get(`${prefix}/privacy-policy`)).toBe(
                '/aydinlatma-metni'
            )
            expect(map.get(`${prefix}/usage-agreement`)).toBe(
                '/kullanim-sozlesmesi'
            )
        }
        for (const locale of ['tr', 'en']) {
            expect(map.get(`/${locale}`)).toBe('/')
            expect(map.get(`/${locale}/*`)).toBe('/:splat')
        }
        for (const route of ROUTES) {
            expect(map.has(route.path), route.path).toBe(false)
        }
    })
})
