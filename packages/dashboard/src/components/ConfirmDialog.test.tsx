import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { ConfirmDialog } from './ConfirmDialog'

function renderDialog(onConfirm = vi.fn()) {
    render(
        <ConfirmDialog onConfirm={onConfirm}>
            <button type="button">Kaydı sil</button>
        </ConfirmDialog>
    )
    return onConfirm
}

describe('ConfirmDialog', () => {
    it('asks first and confirms on the destructive button', async () => {
        const onConfirm = renderDialog()
        await userEvent.click(screen.getByRole('button', { name: 'Kaydı sil' }))
        const dialog = await screen.findByRole('alertdialog', {
            name: 'Kaydı silmek istiyor musun?',
        })
        expect(onConfirm).not.toHaveBeenCalled()
        expect((await axe(document.body)).violations).toEqual([])

        await userEvent.click(
            await screen.findByRole('button', { name: 'Sil' })
        )

        expect(onConfirm).toHaveBeenCalledTimes(1)
        expect(dialog.isConnected).toBe(false)
    })

    it('closes with Escape without confirming', async () => {
        const onConfirm = renderDialog()
        await userEvent.click(screen.getByRole('button', { name: 'Kaydı sil' }))
        await screen.findByRole('alertdialog')
        await userEvent.keyboard('{Escape}')

        expect(screen.queryByRole('alertdialog')).toBeNull()
        expect(onConfirm).not.toHaveBeenCalled()
    })
})
