import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { Alert } from '../alert/Alert'
import { Card } from './Card'

describe('Card and Alert', () => {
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

    it('announces errors as alerts and the rest as status', () => {
        render(
            <>
                <Alert title="Hata" tone="error">
                    Kaydedilemedi
                </Alert>
                <Alert tone="success">Kaydedildi</Alert>
            </>
        )

        expect(screen.getByRole('alert').textContent).toContain('Kaydedilemedi')
        expect(screen.getByRole('status').textContent).toContain('Kaydedildi')
    })

    it('has no axe violations', async () => {
        const { container } = render(
            <Card title="Profil">
                <Alert tone="warning">Dikkat</Alert>
            </Card>
        )

        expect((await axe(container)).violations).toEqual([])
    })
})
