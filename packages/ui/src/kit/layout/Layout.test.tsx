import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { AppHeader } from './AppHeader'
import { LegalFooter } from './LegalFooter'
import { Sidebar } from './Sidebar'

const legalName = 'Bishy Yazılım Ticaret ve Sanayi Ltd.'

describe('LegalFooter', () => {
    it('prints the legal line and the links it is given', () => {
        render(
            <LegalFooter
                legalName={legalName}
                links={[{ href: '/kvkk', label: 'KVKK Aydınlatma Metni' }]}
                navigationLabel="Yasal bağlantılar"
                rightsReserved="Tüm hakları saklıdır."
                year={2026}
            />
        )

        expect(
            screen.getByText(`© 2026 ${legalName} Tüm hakları saklıdır.`)
        ).toBeTruthy()
        expect(
            screen.getByRole('link', { name: 'KVKK Aydınlatma Metni' })
        ).toBeTruthy()
    })
})

describe('layout', () => {
    it('has no axe violations', async () => {
        const { container } = render(
            <>
                <AppHeader leading={<button type="button">Menü</button>}>
                    <span>Müşteriler</span>
                </AppHeader>
                <Sidebar
                    footer={<p>v1</p>}
                    isCollapsed
                    logo={<span>Bishy</span>}
                    navigationLabel="Ana menü">
                    <ul>
                        <li>
                            <a href="/">Panel</a>
                        </li>
                    </ul>
                </Sidebar>
                <LegalFooter
                    legalName={legalName}
                    links={[]}
                    navigationLabel="Yasal bağlantılar"
                    rightsReserved="Tüm hakları saklıdır."
                    year={2026}
                />
            </>
        )

        expect((await axe(container)).violations).toEqual([])
    })
})
