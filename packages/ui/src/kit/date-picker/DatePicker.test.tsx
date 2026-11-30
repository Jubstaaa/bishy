import { parseDate } from '@internationalized/date'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { I18nProvider } from 'react-aria-components'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { DatePicker } from './DatePicker'

describe('DatePicker', () => {
    it('shows the placeholder text it is given', () => {
        render(
            <DatePicker aria-label="Doğum tarihi" placeholder="Tarih seçin" />
        )

        expect(screen.getByRole('button').textContent).toBe('Tarih seçin')
    })

    it('shows the formatted value in the locale of the provider', () => {
        render(
            <I18nProvider locale="tr-TR">
                <DatePicker
                    aria-label="Doğum tarihi"
                    placeholder="Tarih seçin"
                    value={parseDate('2026-03-05')}
                />
            </I18nProvider>
        )

        expect(screen.getByRole('button').textContent).toContain('5 Mart 2026')
    })

    it('picks a date from the calendar', async () => {
        const onChange = vi.fn()
        render(
            <I18nProvider locale="tr-TR">
                <DatePicker
                    aria-label="Doğum tarihi"
                    defaultValue={parseDate('2026-03-05')}
                    onChange={onChange}
                    placeholder="Tarih seçin"
                />
            </I18nProvider>
        )
        await userEvent.click(screen.getByRole('button'))
        await userEvent.click(
            screen.getByRole('button', { name: /12 Mart 2026/ })
        )

        expect(onChange).toHaveBeenCalled()
    })

    it('has no axe violations when closed', async () => {
        const { container } = render(
            <DatePicker aria-label="Doğum tarihi" placeholder="Tarih seçin" />
        )

        expect((await axe(container)).violations).toEqual([])
    })
})
