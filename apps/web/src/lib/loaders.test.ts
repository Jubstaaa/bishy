import { afterEach, describe, expect, it, vi } from 'vitest'

import { loadCardTypes, loadCashbacks, loadFaqs, loadLimits } from './loaders'

const BASE = 'https://api.example.com'

const image = { small: 'https://cdn.example.com/a.webp' }
const meta = {
    createDate: '2026-01-01T00:00:00Z',
    status: 1,
    updateDate: null,
}
const currency = {
    code: 'TRY',
    id: '2c1f8f0e-4b0a-4a44-9a0e-1d5a8f3b7c11',
    isSymbolOnRight: false,
    pattern: '#',
    symbol: '₺',
    title: 'Türk Lirası',
    type: 0,
}

const payloads: Record<string, unknown> = {
    '/Common/Accounts/Limits': {
        fees: [],
        limits: [
            {
                currency,
                daily: '5000',
                description: 'd',
                monthly: 20000,
                title: 'Limit',
            },
        ],
    },
    '/Customer/CardTypes': {
        hasNextPage: false,
        itemCount: 1,
        items: [
            {
                ...meta,
                description: 'd',
                id: '3d2a9f1e-5c1b-4b55-8b1f-2e6b9a4c8d22',
                imageUrl: image,
                isVirtual: true,
                name: 'Sanal',
            },
        ],
        maxPageCount: 1,
        pageIndex: 1,
    },
    '/Customer/Cashbacks': {
        hasNextPage: false,
        itemCount: 1,
        items: [
            {
                ...meta,
                campaignUsageAmountType: 0,
                currency,
                darkImageUrl: image,
                description: 'd',
                discount: 5,
                discountType: 0,
                endDate: null,
                id: '4e3b0a2f-6d2c-4c66-9c2a-3f7c0b5d9e33',
                lightImageUrl: image,
                maxDiscountAmount: null,
                maxUsageAmount: null,
                startDate: '2026-01-01T00:00:00Z',
                termsOfUse: 't',
                title: 'Kampanya',
            },
        ],
        maxPageCount: 1,
        pageIndex: 1,
    },
    '/Customer/Faqs': [
        {
            ...meta,
            answer: 'Evet',
            id: '5f4c1b3a-7e3d-4d77-8d3b-4a8d1c6e0f44',
            question: 'Soru?',
            sequence: 1,
        },
    ],
}

function respondWith(map: Record<string, unknown>): ReturnType<typeof vi.fn> {
    return vi.fn((input: Request | string) => {
        const url = new URL(typeof input === 'string' ? input : input.url)
        const body = map[url.pathname]
        return Promise.resolve(
            body === undefined
                ? new Response('{"error":"down"}', {
                      headers: { 'Content-Type': 'application/json' },
                      status: 500,
                  })
                : Response.json(body)
        )
    })
}

afterEach(() => {
    vi.unstubAllGlobals()
    vi.unstubAllEnvs()
})

describe('landing loaders', () => {
    it('map each endpoint', async () => {
        const fetchMock = respondWith(payloads)
        vi.stubGlobal('fetch', fetchMock)

        const [cashbacks, cardTypes, faqs, limits] = await Promise.all([
            loadCashbacks(BASE, 'tr'),
            loadCardTypes(BASE, 'tr'),
            loadFaqs(BASE, 'tr'),
            loadLimits(BASE, 'tr'),
        ])

        expect(cashbacks.map(item => item.title)).toEqual(['Kampanya'])
        expect(cardTypes.map(item => item.name)).toEqual(['Sanal'])
        expect(faqs.map(item => item.question)).toEqual(['Soru?'])
        expect(limits.limits[0]?.daily).toBe(5000)
        expect(fetchMock).toHaveBeenCalledTimes(4)
        for (const call of fetchMock.mock.calls as [Request, RequestInit][]) {
            expect(call[0].headers.get('Platform-Type')).toBe('1')
            expect(call[0].headers.get('Accept-Language')).toBe('tr')
        }
    })

    it('asks the API for English content on English pages', async () => {
        const fetchMock = respondWith(payloads)
        vi.stubGlobal('fetch', fetchMock)
        await loadFaqs(BASE, 'en')
        const [request] = fetchMock.mock.calls[0] as [Request]
        expect(request.headers.get('Accept-Language')).toBe('en')
    })

    it('return empty data and warn when the API is unreachable', async () => {
        const warn = vi
            .spyOn(console, 'warn')
            .mockImplementation(() => undefined)
        vi.stubGlobal(
            'fetch',
            vi.fn(() => Promise.reject(new Error('offline')))
        )

        await expect(loadCashbacks(BASE, 'tr')).resolves.toEqual([])
        await expect(loadCardTypes(BASE, 'tr')).resolves.toEqual([])
        await expect(loadFaqs(BASE, 'tr')).resolves.toEqual([])
        await expect(loadLimits(BASE, 'tr')).resolves.toEqual({
            fees: [],
            limits: [],
        })
        expect(warn).toHaveBeenCalledTimes(4)
        expect(String(warn.mock.calls[0]?.[0])).toContain('Build warning')
    })

    it('return empty data when the API answers a challenge page', async () => {
        const warn = vi
            .spyOn(console, 'warn')
            .mockImplementation(() => undefined)
        vi.stubGlobal(
            'fetch',
            vi.fn(() =>
                Promise.resolve(
                    new Response('<html>Just a moment...</html>', {
                        headers: { 'Content-Type': 'text/html' },
                        status: 200,
                    })
                )
            )
        )

        await expect(loadCashbacks(BASE, 'tr')).resolves.toEqual([])
        await expect(loadCardTypes(BASE, 'tr')).resolves.toEqual([])
        await expect(loadFaqs(BASE, 'tr')).resolves.toEqual([])
        await expect(loadLimits(BASE, 'tr')).resolves.toEqual({
            fees: [],
            limits: [],
        })
        expect(warn).toHaveBeenCalledTimes(4)
    })

    it('keep the good endpoints when one fails', async () => {
        vi.spyOn(console, 'warn').mockImplementation(() => undefined)
        vi.stubGlobal(
            'fetch',
            respondWith({ '/Customer/Faqs': payloads['/Customer/Faqs'] })
        )

        await expect(loadFaqs(BASE, 'tr')).resolves.toHaveLength(1)
        await expect(loadCashbacks(BASE, 'tr')).resolves.toEqual([])
    })
})
