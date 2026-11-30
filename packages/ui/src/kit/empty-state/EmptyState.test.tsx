import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { Button } from '../buttons/Button'
import { EmptyState } from './EmptyState'

describe('EmptyState', () => {
    it('renders the title, description and actions it is given', () => {
        render(
            <EmptyState
                actions={<Button>Filtreleri temizle</Button>}
                description="Aramanızı değiştirmeyi deneyin."
                title="Müşteri bulunamadı"
            />
        )

        expect(
            screen.getByRole('heading', { name: 'Müşteri bulunamadı' })
        ).toBeTruthy()
        expect(
            screen.getByRole('button', { name: 'Filtreleri temizle' })
        ).toBeTruthy()
    })

    it('has no axe violations', async () => {
        const { container } = render(<EmptyState title="Kayıt yok" />)

        expect((await axe(container)).violations).toEqual([])
    })
})
