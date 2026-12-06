import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { AvatarCropDialog } from './avatar-crop-dialog'

const AREA = { height: 10, width: 10, x: 1, y: 2 }

function FakeCropper({
    onCropComplete,
}: {
    onCropComplete: (area: unknown, pixels: unknown) => void
}) {
    return (
        <button
            onClick={() => {
                onCropComplete(AREA, AREA)
            }}
            type="button">
            Alanı seç
        </button>
    )
}

vi.mock('react-easy-crop', () => ({ default: FakeCropper }))

vi.mock('./crop-image', () => ({
    cropImage: vi.fn(() => Promise.resolve('data:image/webp;base64,Y3JvcA==')),
}))

describe('AvatarCropDialog', () => {
    it('hands the cropped picture over on save', async () => {
        const onCrop = vi.fn()
        render(
            <AvatarCropDialog
                file={new File(['abc'], 'me.png', { type: 'image/png' })}
                isPending={false}
                onClose={vi.fn()}
                onCrop={onCrop}
            />
        )
        const dialog = await screen.findByRole('dialog', {
            name: 'Fotoğrafı kırp',
        })
        expect((await axe(dialog)).violations).toEqual([])

        await userEvent.click(screen.getByRole('button', { name: 'Alanı seç' }))
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        await vi.waitFor(() => {
            expect(onCrop).toHaveBeenCalledWith(
                'data:image/webp;base64,Y3JvcA=='
            )
        })
    })

    it('closes without saving on cancel', async () => {
        const onClose = vi.fn()
        const onCrop = vi.fn()
        render(
            <AvatarCropDialog
                file={new File(['abc'], 'me.png', { type: 'image/png' })}
                isPending={false}
                onClose={onClose}
                onCrop={onCrop}
            />
        )
        await userEvent.click(
            await screen.findByRole('button', { name: 'Vazgeç' })
        )

        expect(onClose).toHaveBeenCalledOnce()
        expect(onCrop).not.toHaveBeenCalled()
    })
})
