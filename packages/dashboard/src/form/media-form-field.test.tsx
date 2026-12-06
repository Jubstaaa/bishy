import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useForm, useWatch } from 'react-hook-form'
import { describe, expect, it, vi } from 'vitest'

import { MediaFormField } from './media-form-field'

interface Values {
    file?: string
    fileType?: number
    imageUrl?: unknown
    videoUrl?: null | string
}

function Form({
    defaults,
    onValue,
}: {
    defaults: Values
    onValue: (value: Values) => void
}) {
    const { control } = useForm<Values>({ defaultValues: defaults })
    onValue(useWatch({ control }))
    return (
        <MediaFormField
            aspect={9 / 21}
            control={control}
            imageUrlName="imageUrl"
            label="Dosya"
            name="file"
            typeName="fileType"
            videoUrlName="videoUrl"
        />
    )
}

describe('MediaFormField', () => {
    it('stores an uploaded MP4 as plain base64 with the video file type', async () => {
        const onValue = vi.fn()
        render(<Form defaults={{}} onValue={onValue} />)
        await userEvent.click(
            await screen.findByRole('radio', { name: 'Video' })
        )
        await userEvent.upload(
            screen.getByLabelText('Dosya', { selector: 'input' }),
            new File(['clip'], 'story.mp4', { type: 'video/mp4' })
        )

        await waitFor(() => {
            expect(onValue).toHaveBeenLastCalledWith(
                expect.objectContaining({ file: btoa('clip'), fileType: 1 })
            )
        })
        expect(
            screen.getByRole('button', { name: 'Videoyu değiştir' })
        ).toBeTruthy()
    })

    it('starts on video and keeps the saved URL when the record has a video', async () => {
        const onValue = vi.fn()
        const videoUrl = 'https://storage.googleapis.com/bucket/story.mp4'
        render(<Form defaults={{ videoUrl }} onValue={onValue} />)

        await waitFor(() => {
            expect(onValue).toHaveBeenLastCalledWith(
                expect.objectContaining({ file: videoUrl, fileType: 1 })
            )
        })
        expect(
            screen.getByLabelText('Dosya', { selector: 'video' })
        ).toBeTruthy()
    })
})
