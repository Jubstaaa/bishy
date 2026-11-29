import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const file = readFileSync(
    join(
        import.meta.dirname,
        '..',
        '..',
        'public',
        '.well-known',
        'security.txt'
    ),
    'utf8'
)
const field = (name: string) =>
    new RegExp(`^${name}: (.+)$`, 'm').exec(file)?.[1]

describe('security.txt', () => {
    it('names a contact', () => {
        expect(field('Contact')).toMatch(/^mailto:\S[^\s@]*@\S+$/)
    })

    it('expires in the future and within a year of today (renew before it lapses)', () => {
        const expires = new Date(field('Expires') ?? '')
        const now = Date.now()
        expect(expires.getTime()).toBeGreaterThan(now)
        expect(expires.getTime() - now).toBeLessThanOrEqual(
            366 * 24 * 3600 * 1000
        )
    })

    it('points at the canonical production url', () => {
        expect(field('Canonical')).toBe(
            'https://bishy.com.tr/.well-known/security.txt'
        )
    })
})
