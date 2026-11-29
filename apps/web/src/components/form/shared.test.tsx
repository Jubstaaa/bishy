import { cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { FormStatus, HoneypotField, postForm } from './shared'

afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
})

describe('postForm', () => {
    it.each([
        [200, 'sent'],
        [429, 'rate-limited'],
        [403, 'verify-failed'],
        [422, 'unavailable'],
        [502, 'unavailable'],
    ])('maps status %s to %s', async (status, outcome) => {
        vi.stubGlobal(
            'fetch',
            vi.fn(() => Promise.resolve(new Response('{}', { status })))
        )
        await expect(postForm('/api/vpos', { a: 1 })).resolves.toBe(outcome)
    })

    it('posts JSON to the given url and reports a network failure', async () => {
        const fetchMock = vi.fn(() => Promise.reject(new Error('offline')))
        vi.stubGlobal('fetch', fetchMock)
        await expect(postForm('/api/contact', { a: 1 })).resolves.toBe(
            'unavailable'
        )
        expect(fetchMock).toHaveBeenCalledWith('/api/contact', {
            body: '{"a":1}',
            headers: { 'Content-Type': 'application/json' },
            method: 'POST',
        })
    })
})

describe('FormStatus', () => {
    const messages = {
        'rate-limited': 'bekle',
        'sent': 'tamam',
        'unavailable': 'yok',
        'verify-failed': 'doğrula',
    }

    it('renders nothing while idle and a polite status afterwards', () => {
        const { container, rerender } = render(
            <FormStatus messages={messages} outcome="idle" />
        )
        expect(container.textContent).toBe('')
        rerender(<FormStatus messages={messages} outcome="sent" />)
        expect(container.querySelector('[role="status"]')?.textContent).toBe(
            'tamam'
        )
    })
})

describe('HoneypotField', () => {
    it('is hidden from assistive technology, unfocusable and named faxNumber', () => {
        const { container } = render(<HoneypotField />)
        const input = container.querySelector('input')
        expect(container.firstElementChild?.getAttribute('aria-hidden')).toBe(
            'true'
        )
        expect(input?.getAttribute('tabindex')).toBe('-1')
        expect(input?.getAttribute('name')).toBe('faxNumber')
    })
})
