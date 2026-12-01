import { THEME_COOKIE } from '@bishy/ui/theme-boot'
import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { ThemeToggle } from './ThemeToggle'

describe('ThemeToggle', () => {
    afterEach(() => {
        document.cookie = `${THEME_COOKIE}=; max-age=0; path=/`
    })

    it('writes the shared theme cookie', () => {
        render(<ThemeToggle />)

        fireEvent.click(screen.getByRole('button', { name: 'Koyu temaya geç' }))

        expect(document.cookie).toContain(`${THEME_COOKIE}=dark`)
        expect(
            screen.getByRole('button', { name: 'Açık temaya geç' })
        ).toBeTruthy()
    })

    it('has no accessibility violations', async () => {
        const { container } = render(<ThemeToggle />)
        expect((await axe(container)).violations).toEqual([])
    })
})
