import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

import { t } from '../copy'

describe('company name of the login footer', () => {
    it('is spelled like in the legal documents', () => {
        const kvkk = readFileSync(
            resolve(import.meta.dirname, '../../../content/src/legal/kvkk.mdx'),
            'utf8'
        )

        expect(kvkk).toContain(t('dashboard.legal.companyName'))
    })
})
