import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { RadioButton, RadioGroup } from '../radio-buttons/RadioButtons'
import { Toggle } from '../toggle/Toggle'
import { Checkbox } from './Checkbox'

describe('selection controls', () => {
    it('toggles a checkbox and exposes its hint as the description', async () => {
        const onChange = vi.fn()
        render(
            <Checkbox
                hint="Haftada bir e-posta"
                label="Bülten"
                onChange={onChange}
            />
        )
        const checkbox = screen.getByRole('checkbox', { name: 'Bülten' })
        await userEvent.click(checkbox)

        expect(onChange).toHaveBeenCalledWith(true)
        expect(checkbox.getAttribute('aria-describedby')).toBeTruthy()
    })

    it('switches a toggle', async () => {
        const onChange = vi.fn()
        render(<Toggle label="SMS bildirimleri" onChange={onChange} />)
        await userEvent.click(
            screen.getByRole('switch', { name: 'SMS bildirimleri' })
        )

        expect(onChange).toHaveBeenCalledWith(true)
    })

    it('selects one radio in a group', async () => {
        const onChange = vi.fn()
        render(
            <RadioGroup aria-label="Hesap türü" onChange={onChange}>
                <RadioButton label="Bireysel" value="individual" />
                <RadioButton label="Kurumsal" value="corporate" />
            </RadioGroup>
        )
        await userEvent.click(screen.getByRole('radio', { name: 'Kurumsal' }))

        expect(onChange).toHaveBeenCalledWith('corporate')
    })

    it('has no axe violations', async () => {
        const { container } = render(
            <>
                <Checkbox label="Kabul ediyorum" />
                <Toggle hint="Önemli duyurular" label="Bildirimler" />
                <RadioGroup aria-label="Tür">
                    <RadioButton label="A" value="a" />
                    <RadioButton hint="Açıklama" label="B" value="b" />
                </RadioGroup>
            </>
        )

        expect((await axe(container)).violations).toEqual([])
    })
})
