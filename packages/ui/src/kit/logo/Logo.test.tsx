import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { Wordmark } from './Wordmark'

describe('logo', () => {
    it('is exposed as one image with the text it is given', () => {
        render(<Wordmark alt="Bishy" />)

        expect(screen.getByRole('img', { name: 'Bishy' })).toBeTruthy()
    })

    it('takes its colour from the text colour of its tone', () => {
        render(
            <>
                <Wordmark alt="Marka" />
                <Wordmark alt="Beyaz" tone="white" />
            </>
        )

        expect(screen.getByRole('img', { name: 'Marka' }).className).toContain(
            'text-fg-brand-primary'
        )
        expect(screen.getByRole('img', { name: 'Beyaz' }).className).toContain(
            'text-white'
        )
    })

    it('has no axe violations', async () => {
        const { container } = render(<Wordmark alt="Bishy" />)

        expect((await axe(container)).violations).toEqual([])
    })
})
