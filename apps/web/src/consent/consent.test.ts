import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

import { CONTRACT_PATH, CONTRACT_SLUG } from '@/config/contract'

import {
    analyticsAllowed,
    beaconConfig,
    parseConsent,
    serializeConsent,
} from './consent'

describe('consent', () => {
    it('is unset until the visitor chooses', () => {
        expect(parseConsent('')).toBe('unset')
        expect(parseConsent('a=b; bishy_consent=maybe')).toBe('unset')
    })

    it('reads the stored choice among other cookies', () => {
        expect(parseConsent('a=b; bishy_consent=accepted; c=d')).toBe(
            'accepted'
        )
        expect(parseConsent('bishy_consent=declined')).toBe('declined')
    })

    it('stores the choice for six months, site wide and secure', () => {
        const cookie = serializeConsent('accepted')
        expect(cookie).toContain('bishy_consent=accepted')
        expect(cookie).toContain('Max-Age=15552000')
        expect(cookie).toContain('Secure')
        expect(cookie).toContain('SameSite=Lax')
    })

    it('allows analytics only after an opt-in and with a configured token', () => {
        expect(analyticsAllowed('unset', 'tok', '/')).toBe(false)
        expect(analyticsAllowed('declined', 'tok', '/')).toBe(false)
        expect(analyticsAllowed('accepted', undefined, '/')).toBe(false)
        expect(analyticsAllowed('accepted', 'tok', '/')).toBe(true)
    })

    it('never sends analytics from the query-filled contract page', () => {
        expect(analyticsAllowed('accepted', 'tok', CONTRACT_PATH)).toBe(false)
    })

    it('turns off single-page-app tracking so a client-side navigation to the contract page is never reported', () => {
        expect(JSON.parse(beaconConfig('tok'))).toEqual({
            spa: false,
            token: 'tok',
        })
    })

    it('has no in-app link to the contract page', () => {
        const root = join(import.meta.dirname, '..')
        const sources = readdirSync(root, {
            recursive: true,
            withFileTypes: true,
        })
            .filter(
                entry =>
                    entry.isFile() &&
                    /\.tsx?$/.test(entry.name) &&
                    !entry.name.includes('.test.') &&
                    !entry.parentPath.includes(join(root, 'app', 'docs'))
            )
            .filter(entry => !/contract\.ts$|redirects\.ts$/.test(entry.name))
        for (const entry of sources) {
            const text = readFileSync(
                join(entry.parentPath, entry.name),
                'utf8'
            )
            expect(text, entry.name).not.toContain(CONTRACT_SLUG)
        }
    })
})
