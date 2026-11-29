import { describe, expect, it } from 'vitest'

import { redirects } from './redirects'
import { ROUTES } from './site'

describe('redirects', () => {
    it('only points at pages that exist', () => {
        const known = new Set(ROUTES.map(route => route.path))
        const targets = redirects
            .map(redirect => redirect.destination)
            .filter(destination => !destination.includes(':'))
        expect(targets.length).toBeGreaterThan(0)
        for (const target of targets) {
            expect(known.has(target), target).toBe(true)
        }
    })

    it('is permanent and has no duplicate source', () => {
        const sources = redirects.map(redirect => redirect.source)
        expect(new Set(sources).size).toBe(sources.length)
        expect(redirects.every(redirect => redirect.permanent)).toBe(true)
    })

    it('lists the specific legacy pages before the locale catch-all', () => {
        const specific = redirects.findIndex(r => r.source === '/tr/contact')
        const catchAll = redirects.findIndex(r => r.source === '/tr/:path*')
        expect(specific).toBeLessThan(catchAll)
    })
})
