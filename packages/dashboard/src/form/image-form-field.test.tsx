import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useForm, useWatch } from 'react-hook-form'
import { describe, expect, it, vi } from 'vitest'

import { ImageFormField } from './image-form-field'

const AREA = { height: 10, width: 10, x: 0, y: 0 }

function FakeCropper({
    onCropComplete,
    setImageRef,
}: {
    onCropComplete: (area: unknown, pixels: unknown) => void
    setImageRef: (ref: { current: HTMLImageElement }) => void
}) {
    return (
        <button
            onClick={() => {
                setImageRef({ current: document.createElement('img') })
                onCropComplete(AREA, AREA)
            }}
            type="button">
            Alanı seç
        </button>
    )
}

vi.mock('react-easy-crop', () => ({ default: FakeCropper }))

vi.mock('../components/crop-image', () => ({
    cropImage: vi.fn(() => 'data:image/webp;base64,Y3JvcA=='),
}))

function Form({ onValue }: { onValue: (value: unknown) => void }) {
    const { control } = useForm<{ image: string; imageUrl: unknown }>({
        defaultValues: { image: '', imageUrl: undefined },
    })
    onValue(useWatch({ control, name: 'image' }))
    return (
        <ImageFormField
            aspect={1}
            control={control}
            label="Logo"
            name="image"
        />
    )
}

describe('ImageFormField', () => {
    it('stores the cropped picture as plain base64', async () => {
        const onValue = vi.fn()
        render(<Form onValue={onValue} />)
        await userEvent.upload(
            screen.getByLabelText('Logo', { selector: 'input' }),
            new File(['abc'], 'logo.png', { type: 'image/png' })
        )
        await screen.findByRole('dialog', { name: 'Görseli kırp' })
        await userEvent.click(screen.getByRole('button', { name: 'Alanı seç' }))
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        expect(onValue).toHaveBeenLastCalledWith('Y3JvcA==')
        expect(
            screen.getByRole('button', { name: 'Görseli değiştir' })
        ).toBeTruthy()
    })

    it('keeps the field empty when cropping is cancelled', async () => {
        const onValue = vi.fn()
        render(<Form onValue={onValue} />)
        await userEvent.upload(
            screen.getByLabelText('Logo', { selector: 'input' }),
            new File(['abc'], 'logo.png', { type: 'image/png' })
        )
        await userEvent.click(
            await screen.findByRole('button', { name: 'Vazgeç' })
        )

        expect(onValue).toHaveBeenLastCalledWith('')
    })
})
