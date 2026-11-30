import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

import { CONTRACT_PATH, CONTRACT_SLUG } from '@/features/documents/contract'

import { parseConsent, pixelAllowed } from './consent'

describe('consent', () => {
    it('is unset until the visitor chooses', () => {
        expect(parseConsent(null)).toBe('unset')
        expect(parseConsent('')).toBe('unset')
        expect(parseConsent('maybe')).toBe('unset')
    })

    it('reads the stored choice', () => {
        expect(parseConsent('accepted')).toBe('accepted')
        expect(parseConsent('declined')).toBe('declined')
    })

    it('allows the pixel only after the visitor accepts', () => {
        expect(pixelAllowed('unset', '/')).toBe(false)
        expect(pixelAllowed('declined', '/')).toBe(false)
        expect(pixelAllowed('accepted', '/')).toBe(true)
    })

    it('never allows the pixel on the query-filled contract page', () => {
        expect(pixelAllowed('accepted', CONTRACT_PATH)).toBe(false)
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
