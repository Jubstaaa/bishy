import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { Pagination } from './Pagination'

const labels = {
    navigation: 'Sayfalama',
    next: 'Sonraki',
    page: (page: number) => `Sayfa ${page}`,
    previous: 'Önceki',
    status: (page: number, total: number) => `Sayfa ${page} / ${total}`,
}

describe('Pagination', () => {
    it('marks the current page and renders the texts it is given', () => {
        render(
            <Pagination
                labels={labels}
                onPageChange={vi.fn()}
                page={3}
                total={6}
            />
        )

        expect(
            screen
                .getByRole('button', { name: 'Sayfa 3' })
                .getAttribute('aria-current')
        ).toBe('page')
        expect(screen.getByText('Sayfa 3 / 6')).toBeTruthy()
    })

    it('moves between pages', async () => {
        const onPageChange = vi.fn()
        render(
            <Pagination
                labels={labels}
                onPageChange={onPageChange}
                page={3}
                total={6}
            />
        )
        await userEvent.click(screen.getByRole('button', { name: 'Sonraki' }))
        await userEvent.click(screen.getByRole('button', { name: 'Sayfa 5' }))

        expect(onPageChange).toHaveBeenNthCalledWith(1, 4)
        expect(onPageChange).toHaveBeenNthCalledWith(2, 5)
    })

    it('disables the previous button on the first page', () => {
        render(
            <Pagination
                labels={labels}
                onPageChange={vi.fn()}
                page={1}
                total={6}
            />
        )

        expect(
            screen
                .getByRole('button', { name: 'Önceki' })
                .hasAttribute('disabled')
        ).toBe(true)
    })

    it('has no axe violations', async () => {
        const { container } = render(
            <Pagination
                labels={labels}
                onPageChange={vi.fn()}
                page={4}
                total={12}
            />
        )

        expect((await axe(container)).violations).toEqual([])
    })
})
