import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { FileUploadDropZone } from './FileUploadDropZone'

const labels = {
    browseLabel: 'Yüklemek için tıklayın',
    dropLabel: 'veya sürükleyip bırakın',
    hint: 'PDF veya JPG, en fazla 5 MB',
}

describe('FileUploadDropZone', () => {
    it('renders only the texts it is given', () => {
        render(<FileUploadDropZone {...labels} />)

        expect(screen.getByText(labels.browseLabel)).toBeTruthy()
        expect(screen.getByText(labels.dropLabel)).toBeTruthy()
        expect(screen.getByText(labels.hint)).toBeTruthy()
    })

    it('hands accepted files over and reports the others', async () => {
        const onDropFiles = vi.fn()
        const onDropUnacceptedFiles = vi.fn()
        const { container } = render(
            <FileUploadDropZone
                {...labels}
                accept=".pdf"
                onDropFiles={onDropFiles}
                onDropUnacceptedFiles={onDropUnacceptedFiles}
            />
        )
        const input = container.querySelector('input[type="file"]')
        if (!(input instanceof HTMLInputElement))
            throw new TypeError('no input')
        await userEvent.upload(
            input,
            [
                new File(['a'], 'kimlik.pdf', { type: 'application/pdf' }),
                new File(['b'], 'foto.png', { type: 'image/png' }),
            ],
            { applyAccept: false }
        )

        expect(onDropFiles).toHaveBeenCalledTimes(1)
        expect(onDropUnacceptedFiles).toHaveBeenCalledTimes(1)
    })

    it('has no axe violations', async () => {
        const { container } = render(<FileUploadDropZone {...labels} />)

        expect((await axe(container)).violations).toEqual([])
    })
})
