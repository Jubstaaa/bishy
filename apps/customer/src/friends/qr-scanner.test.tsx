import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { QrScanner } from '@/friends/qr-scanner'

const detector = vi.hoisted(() => ({ detect: vi.fn() }))

vi.mock('barcode-detector/ponyfill', () => ({
    BarcodeDetector: class {
        detect = detector.detect
    },
    prepareZXingModule: vi.fn(),
}))

vi.mock('@yudiel/react-qr-scanner', () => ({
    Scanner: ({
        onError,
        onScan,
    }: {
        onError: (error: { kind: string }) => void
        onScan: (codes: { rawValue: string }[]) => void
    }) => (
        <div>
            <button
                onClick={() => {
                    onError({ kind: 'permission-denied' })
                }}
                type="button">
                deny
            </button>
            <button
                onClick={() => {
                    onScan([{ rawValue: '1234567890' }])
                }}
                type="button">
                scan
            </button>
        </div>
    ),
}))

describe('QrScanner', () => {
    it('reports a scanned code', async () => {
        const onDetect = vi.fn()
        render(<QrScanner onDetect={onDetect} />)
        await userEvent.click(screen.getByRole('button', { name: 'scan' }))

        expect(onDetect).toHaveBeenCalledWith('1234567890')
    })

    it('explains a denied camera and still offers the image upload', async () => {
        render(<QrScanner onDetect={vi.fn()} />)
        await userEvent.click(screen.getByRole('button', { name: 'deny' }))

        expect((await screen.findByRole('alert')).textContent).toContain(
            'Kamera izni verilmedi'
        )
        expect(
            screen.getByLabelText('QR fotoğrafı yükle', { selector: 'input' })
        ).toBeTruthy()
    })

    it('reads a code from an uploaded image', async () => {
        detector.detect.mockResolvedValue([{ rawValue: '1234567890' }])
        const onDetect = vi.fn()
        render(<QrScanner onDetect={onDetect} />)
        await userEvent.upload(
            screen.getByLabelText('QR fotoğrafı yükle', { selector: 'input' }),
            new File(['x'], 'qr.png', { type: 'image/png' })
        )

        await vi.waitFor(() => {
            expect(onDetect).toHaveBeenCalledWith('1234567890')
        })
    })

    it('says so when the image holds no QR code', async () => {
        detector.detect.mockResolvedValue([])
        render(<QrScanner onDetect={vi.fn()} />)
        await userEvent.upload(
            screen.getByLabelText('QR fotoğrafı yükle', { selector: 'input' }),
            new File(['x'], 'qr.png', { type: 'image/png' })
        )

        expect(
            await screen.findByText('Fotoğrafta QR kodu bulunamadı.')
        ).toBeTruthy()
    })
})
