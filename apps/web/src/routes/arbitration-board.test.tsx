import { cleanup, render } from '@testing-library/react'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { jsonLdTypes, stubSiteEnv } from '@/test/fixtures'

import {
    arbitrationBoardMetadata,
    ArbitrationBoardPage,
} from './arbitration-board'

const metadata = arbitrationBoardMetadata('tr')

const PUBLIC = join(import.meta.dirname, '..', '..', 'public')

beforeEach(stubSiteEnv)
afterEach(() => {
    cleanup()
    vi.unstubAllEnvs()
})

describe('todeb-hakem-heyeti page', () => {
    it('has the title, canonical and a breadcrumb', () => {
        const { container } = render(<ArbitrationBoardPage locale="tr" />)
        expect(container.querySelector('h1')?.textContent).toBe(
            'TÖDEB Hakem Heyeti'
        )
        expect(metadata.title).toBe('TÖDEB Hakem Heyeti')
        expect(metadata.alternates?.canonical).toBe('/todeb-hakem-heyeti')
        expect(jsonLdTypes(container)).toEqual(['BreadcrumbList'])
    })

    it('links the three documents and each one ships with the app', async () => {
        const { container } = render(<ArbitrationBoardPage locale="tr" />)
        const links = [...container.querySelectorAll('li a')]
        expect(links.map(link => link.textContent)).toEqual([
            'Ek1 - Bilgilendirme metni',
            'Ek2 - Bireysel müşteri hakem heyeti yönetmeliği',
            'Ek3 - Hakem heyeti broşür',
        ])
        for (const link of links) {
            const href = link.getAttribute('href') ?? ''
            expect(existsSync(join(PUBLIC, href)), href).toBe(true)
        }
        expect((await axe(container)).violations).toEqual([])
    })
})
