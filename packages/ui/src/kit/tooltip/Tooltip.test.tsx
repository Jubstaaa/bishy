import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { Tooltip, TooltipTrigger } from './Tooltip'

describe('Tooltip', () => {
    it('shows its title on focus', async () => {
        render(
            <Tooltip delay={0} title="Yardım metni">
                <TooltipTrigger aria-label="Yardım">?</TooltipTrigger>
            </Tooltip>
        )
        await userEvent.tab()

        expect((await screen.findByRole('tooltip')).textContent).toContain(
            'Yardım metni'
        )
    })

    it('has no axe violations', async () => {
        const { container } = render(
            <Tooltip title="Yardım metni">
                <TooltipTrigger aria-label="Yardım">?</TooltipTrigger>
            </Tooltip>
        )

        expect((await axe(container)).violations).toEqual([])
    })
})
