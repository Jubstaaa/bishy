import { readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { legalDocuments } from './slugs'

describe('legal documents', () => {
    it('has one MDX file per slug and no stray file', () => {
        const files = readdirSync(new URL('legal', import.meta.url))
            .map(name => name.replace(/\.mdx$/, ''))
            .toSorted()
        expect(files).toEqual(legalDocuments.map(doc => doc.slug).toSorted())
    })

    it('uses unique slugs', () => {
        const slugs = legalDocuments.map(doc => doc.slug)
        expect(new Set(slugs).size).toBe(slugs.length)
    })
})
