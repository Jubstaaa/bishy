import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { Button } from '../buttons/Button'
import { Dialog, DialogTrigger, Modal, ModalOverlay } from './Modal'

const renderDialog = () =>
    render(
        <DialogTrigger>
            <Button>Sil</Button>
            <ModalOverlay isDismissable>
                <Modal>
                    <Dialog aria-label="Silme onayı">
                        <p>Kayıt silinsin mi?</p>
                    </Dialog>
                </Modal>
            </ModalOverlay>
        </DialogTrigger>
    )

describe('Modal', () => {
    it('opens a labelled dialog and closes it with Escape', async () => {
        renderDialog()
        await userEvent.click(screen.getByRole('button', { name: 'Sil' }))

        expect(screen.getByRole('dialog', { name: 'Silme onayı' })).toBeTruthy()

        await userEvent.keyboard('{Escape}')

        expect(screen.queryByRole('dialog')).toBeNull()
    })

    it('has no axe violations while open', async () => {
        renderDialog()
        await userEvent.click(screen.getByRole('button', { name: 'Sil' }))

        expect((await axe(document.body)).violations).toEqual([])
    })
})
