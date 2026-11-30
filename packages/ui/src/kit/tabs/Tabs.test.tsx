import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { Tabs } from './Tabs'

const renderTabs = () =>
    render(
        <Tabs>
            <Tabs.List aria-label="Hesap" type="underline">
                <Tabs.Item badge={3} id="info">
                    Bilgiler
                </Tabs.Item>
                <Tabs.Item id="cards">Kartlar</Tabs.Item>
            </Tabs.List>
            <Tabs.Panel id="info">Bilgi paneli</Tabs.Panel>
            <Tabs.Panel id="cards">Kart paneli</Tabs.Panel>
        </Tabs>
    )

describe('Tabs', () => {
    it('shows the selected panel', async () => {
        renderTabs()
        await userEvent.click(screen.getByRole('tab', { name: 'Kartlar' }))

        expect(screen.getByText('Kart paneli')).toBeTruthy()
        expect(screen.queryByText('Bilgi paneli')).toBeNull()
    })

    it('has no axe violations', async () => {
        const { container } = renderTabs()

        expect((await axe(container)).violations).toEqual([])
    })
})
