import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { LogoMark } from './LogoMark'
import { Wordmark } from './Wordmark'

describe('logo', () => {
    it('is exposed as one image with the text it is given', () => {
        render(
            <>
                <Wordmark alt="Bishy" />
                <LogoMark alt="Bishy simgesi" />
            </>
        )

        expect(screen.getByRole('img', { name: 'Bishy' })).toBeTruthy()
        expect(screen.getByRole('img', { name: 'Bishy simgesi' })).toBeTruthy()
    })

    it('takes its colour from the text colour so it follows the theme', () => {
        render(
            <>
                <Wordmark alt="Otomatik" />
                <Wordmark alt="Beyaz" tone="white" />
            </>
        )

        expect(
            screen.getByRole('img', { name: 'Otomatik' }).className
        ).toContain('dark:text-white')
        expect(screen.getByRole('img', { name: 'Beyaz' }).className).toContain(
            'text-white'
        )
    })

    it('has no axe violations', async () => {
        const { container } = render(<Wordmark alt="Bishy" />)

        expect((await axe(container)).violations).toEqual([])
    })
})
