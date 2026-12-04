import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { Card } from './Card'

describe('Card', () => {
    it('renders the card title, description, actions and content', () => {
        render(
            <Card
                actions={<button type="button">Düzenle</button>}
                description="Özet"
                title="Profil">
                İçerik
            </Card>
        )

        expect(screen.getByRole('heading', { name: 'Profil' })).toBeTruthy()
        expect(screen.getByText('İçerik')).toBeTruthy()
    })

    it('has no axe violations', async () => {
        const { container } = render(<Card title="Profil">İçerik</Card>)

        expect((await axe(container)).violations).toEqual([])
    })
})
