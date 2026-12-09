import { legalDocuments } from '@bishy/content/slugs'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

import { CONTRACT_PATH } from '@/features/documents/contract'
import { BILINGUAL_PATHS } from '@/i18n/locale-path'

import { ROUTES } from './site'

const APP = join(import.meta.dirname, '..', 'app', '(tr)')
const legalPaths = new Set(legalDocuments.map(doc => `/${doc.slug}`))

describe('ROUTES', () => {
    it('lists only paths that have a page', () => {
        for (const route of ROUTES) {
            const segments = route.path.split('/').filter(Boolean)
            const file = legalPaths.has(route.path)
                ? join(APP, '[slug]', 'page.tsx')
                : join(
                      APP,
                      ...(segments.length > 1
                          ? [segments[0] ?? '', '[slug]']
                          : segments),
                      'page.tsx'
                  )
            expect(existsSync(file), route.path).toBe(true)
        }
    })

    it('has an English page for every bilingual path', () => {
        for (const path of BILINGUAL_PATHS) {
            const english = join(
                APP,
                '..',
                '(en)',
                'en',
                ...path.split('/').filter(Boolean),
                'page.tsx'
            )
            expect(existsSync(english), path).toBe(true)
        }
    })

    it('has unique paths starting with a slash and no trailing slash', () => {
        const paths = ROUTES.map(route => route.path)
        expect(new Set(paths).size).toBe(paths.length)
        for (const path of paths) {
            expect(path.startsWith('/')).toBe(true)
            expect(path === '/' || !path.endsWith('/')).toBe(true)
        }
    })
})

describe('sitemap', () => {
    it('never lists the query-filled contract page', () => {
        expect(ROUTES.map(route => route.path)).not.toContain(CONTRACT_PATH)
    })
})
