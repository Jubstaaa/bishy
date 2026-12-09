import { getMessages } from '@bishy/i18n/catalog'
import {
    cleanup,
    fireEvent,
    render,
    screen,
    waitFor,
} from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { ContactForm } from './contact-form'

const UUID = '3f2b8c1e-5a4d-4e8f-9b7a-1c2d3e4f5a6b'

const VALUES = {
    'E-posta': 'ayse@example.com',
    'Konu': 'Bilgi',
    'Mesaj': 'Merhaba, bilgi almak istiyorum.',
    'Tam Ad': 'Ayşe Yılmaz',
    'Telefon': '+90 555 123 45 67',
}

function fill(): void {
    for (const [label, value] of Object.entries(VALUES)) {
        fireEvent.change(screen.getByLabelText(new RegExp(label)), {
            target: { value },
        })
    }
}

function submit(): void {
    fireEvent.click(screen.getByRole('button', { name: 'Gönder' }))
}

afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
})

describe('ContactForm', () => {
    it('has no captcha widget and no honeypot field', () => {
        const { container } = render(
            <ContactForm
                apiUrl="https://a.test"
                messages={getMessages().contact}
            />
        )
        expect(container.querySelector('input[name="faxNumber"]')).toBeNull()
        expect(container.querySelector('iframe')).toBeNull()
    })

    it('shows required errors and does not call the backend when empty', async () => {
        const fetchMock = vi.fn()
        vi.stubGlobal('fetch', fetchMock)
        render(
            <ContactForm
                apiUrl="https://a.test"
                messages={getMessages().contact}
            />
        )
        submit()
        await waitFor(() => {
            expect(
                document.querySelector('[data-invalid="true"]')
            ).not.toBeNull()
        })
        expect(fetchMock).not.toHaveBeenCalled()
    })

    it('disables the button while pending, then shows the success message', async () => {
        let release: (response: Response) => void = () => undefined
        const fetchMock = vi.fn(
            () =>
                new Promise<Response>(resolve => {
                    release = resolve
                })
        )
        vi.stubGlobal('fetch', fetchMock)
        render(
            <ContactForm
                apiUrl="https://a.test"
                messages={getMessages().contact}
            />
        )
        fill()
        submit()
        const button = await screen.findByRole('button', { name: 'Gönder' })
        await waitFor(() => {
            expect(button.hasAttribute('disabled')).toBe(true)
        })
        await waitFor(() => {
            expect(fetchMock).toHaveBeenCalled()
        })
        release(
            new Response(JSON.stringify(UUID), {
                headers: { 'Content-Type': 'application/json' },
                status: 200,
            })
        )
        expect((await screen.findByRole('status')).textContent).toContain(
            'Mesajınız bize ulaştı'
        )
        expect(button.hasAttribute('disabled')).toBe(false)
    })

    it('shows a Turkish error for a backend rejection and for a network failure', async () => {
        vi.stubGlobal(
            'fetch',
            vi.fn(() =>
                Promise.resolve(
                    new Response('{"error":"x"}', {
                        headers: { 'Content-Type': 'application/json' },
                        status: 422,
                    })
                )
            )
        )
        render(
            <ContactForm
                apiUrl="https://a.test"
                messages={getMessages().contact}
            />
        )
        fill()
        submit()
        expect((await screen.findByRole('status')).textContent).toContain(
            'kabul edilmedi'
        )
        vi.stubGlobal(
            'fetch',
            vi.fn(() => Promise.reject(new TypeError('Failed to fetch')))
        )
        submit()
        await waitFor(() => {
            expect(screen.getByRole('status').textContent).toContain(
                'gönderilemiyor'
            )
        })
    })
})
