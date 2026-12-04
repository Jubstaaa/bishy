import { afterEach, describe, expect, it, vi } from 'vitest'

import type { ContactFormValues } from '@/features/contact/contact-fields'

import { EMPTY_VPOS, type VposValues } from '@/features/vpos/vpos-flow'

import { outcomeFor, submitContact, submitVpos } from './submit'

const API = 'https://api.example.com'

const contact: ContactFormValues = {
    email: 'ayse@example.com',
    fullName: 'Ayşe Yılmaz',
    message: 'Merhaba, bilgi almak istiyorum.',
    phone: '+90 555 123 45 67',
    subject: 'Bilgi',
}

const vpos: VposValues = {
    ...EMPTY_VPOS,
    address: 'Atatürk Cad. No 1, İstanbul',
    averageSales: '500',
    balanceTransferDay: '2',
    companyIndustry: 'E-ticaret',
    companyName: 'Örnek A.Ş.',
    dailySalesVolume: '10000',
    email: 'ayse@example.com',
    fullName: 'Ayşe Yılmaz',
    isUsingVpos: 'no',
    minMaxProductPrice: '10-500',
    monthlySalesVolume: '300000',
    phone: '+90 555 123 45 67',
    taxNumber: '1234567890',
    vposRate: '2,5',
    website: 'www.example.com',
}

const UUID = '3f2b8c1e-5a4d-4e8f-9b7a-1c2d3e4f5a6b'

function answer(status: number, body: unknown = null): void {
    vi.stubGlobal(
        'fetch',
        vi.fn(() =>
            Promise.resolve(
                new Response(body === null ? null : JSON.stringify(body), {
                    headers: { 'Content-Type': 'application/json' },
                    status,
                })
            )
        )
    )
}

function sentRequest(): Request {
    const call = vi.mocked(fetch).mock.calls[0]
    return call?.[0] as Request
}

afterEach(() => {
    vi.unstubAllGlobals()
})

describe('outcomeFor', () => {
    it.each([
        [200, 'sent'],
        [204, 'sent'],
        [400, 'rejected'],
        [422, 'rejected'],
        [429, 'rate-limited'],
        [401, 'unavailable'],
        [500, 'unavailable'],
        [503, 'unavailable'],
    ])('maps status %s to %s', (status, outcome) => {
        expect(outcomeFor(status)).toBe(outcome)
    })
})

describe('submitContact', () => {
    it('posts the values to the backend in Turkish and reports success', async () => {
        answer(200, UUID)
        await expect(submitContact(API, contact)).resolves.toBe('sent')
        const request = sentRequest()
        expect(request.url).toBe(`${API}/Common/Contacts`)
        expect(request.method).toBe('POST')
        expect(request.headers.get('Accept-Language')).toBe('tr')
        expect(await request.clone().json()).toEqual(contact)
    })

    it('counts a successful answer with an unexpected body as sent', async () => {
        answer(200, { ok: true })
        await expect(submitContact(API, contact)).resolves.toBe('sent')
    })

    it('reports a validation error from the backend as rejected', async () => {
        answer(422, { error: 'Validation failed' })
        await expect(submitContact(API, contact)).resolves.toBe('rejected')
    })

    it.each([429, 500, 502])(
        'reports status %s without throwing',
        async status => {
            answer(status, { error: 'x' })
            await expect(submitContact(API, contact)).resolves.toBe(
                status === 429 ? 'rate-limited' : 'unavailable'
            )
        }
    )

    it('reports a network failure as unavailable instead of throwing', async () => {
        vi.stubGlobal(
            'fetch',
            vi.fn(() => Promise.reject(new TypeError('Failed to fetch')))
        )
        await expect(submitContact(API, contact)).resolves.toBe('unavailable')
    })
})

describe('submitVpos', () => {
    it('posts the typed payload to the backend and reports success', async () => {
        answer(200, UUID)
        await expect(submitVpos(API, vpos)).resolves.toBe('sent')
        const request = sentRequest()
        expect(request.url).toBe(`${API}/Common/VposApplies`)
        expect(request.headers.get('Accept-Language')).toBe('tr')
        expect(await request.clone().json()).toMatchObject({
            isUsingVpos: false,
            vposRate: 2.5,
            website: 'https://www.example.com',
        })
    })

    it('does not call the backend with an incomplete form', async () => {
        answer(200, UUID)
        await expect(submitVpos(API, EMPTY_VPOS)).resolves.toBe('rejected')
        expect(fetch).not.toHaveBeenCalled()
    })

    it('maps a backend validation error, a server error and a network failure', async () => {
        answer(400, { error: 'Bad request' })
        await expect(submitVpos(API, vpos)).resolves.toBe('rejected')
        answer(500, { error: 'Unexpected' })
        await expect(submitVpos(API, vpos)).resolves.toBe('unavailable')
        vi.stubGlobal(
            'fetch',
            vi.fn(() => Promise.reject(new TypeError('Failed to fetch')))
        )
        await expect(submitVpos(API, vpos)).resolves.toBe('unavailable')
    })
})
