import { cleanup, render } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { jsonLdTypes, stubSiteEnv } from '@/test/fixtures'

vi.mock('@/features/contact/contact-form', () => ({
    ContactForm: () => <form aria-label="İletişim Formu" />,
}))

const { contactMetadata, ContactPage } = await import('./contact')
const metadata = contactMetadata('tr')

beforeEach(stubSiteEnv)
afterEach(() => {
    cleanup()
    vi.unstubAllEnvs()
})

describe('contact page', () => {
    it('renders the old site contact details from the catalog', async () => {
        const { container } = render(ContactPage({ locale: 'tr' }))
        expect(container.querySelector('h1')?.textContent).toBe(
            'İletişim Formu'
        )
        expect(container.querySelector('h2')?.textContent).toBe('Bize Ulaşın')
        expect(
            [...container.querySelectorAll('address a')].map(link => [
                link.textContent,
                link.getAttribute('href'),
            ])
        ).toEqual([
            ['444 2 749', 'tel:4442749'],
            ['info@bishy.com.tr', 'mailto:info@bishy.com.tr'],
            [
                'ODTÜ Kuzey Kıbrıs Kampusu, 99738 Kalkanlı, Güzelyurt, KKTC / Mersin 10, Türkiye',
                'https://maps.app.goo.gl/7dei9fmyjD2nLHfN9',
            ],
        ])
        expect(metadata.title).toBe('İletişim')
        expect(metadata.alternates?.canonical).toBe('/iletisim')
        expect(jsonLdTypes(container)).toEqual(['BreadcrumbList'])
        expect((await axe(container)).violations).toEqual([])
    })
})
