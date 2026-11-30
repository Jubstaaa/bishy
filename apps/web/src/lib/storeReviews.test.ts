import { describe, expect, it, vi } from 'vitest'

import { fetchStoreReviews } from './storeReviews'

const mocks = vi.hoisted(() => ({
    apple: vi.fn(),
    google: vi.fn(),
}))

vi.mock('app-store-scraper', () => ({
    default: { reviews: mocks.apple, sort: { HELPFUL: 1 } },
}))
vi.mock('google-play-scraper', () => ({
    default: { reviews: mocks.google },
}))

describe('fetchStoreReviews', () => {
    it('keeps only five star reviews of both stores', async () => {
        mocks.apple.mockResolvedValue([
            { id: '1', score: 5, text: 'a', title: 'A', userName: 'u1' },
            { id: '2', score: 3, text: 'b', title: 'B', userName: 'u2' },
        ])
        mocks.google.mockResolvedValue({
            data: [
                { id: 'g1', score: 5, text: 'c', title: '', userName: 'u3' },
                { id: 'g2', score: 1, text: 'd', title: '', userName: 'u4' },
            ],
        })
        expect(await fetchStoreReviews()).toEqual([
            {
                id: 'appStore-1',
                source: 'appStore',
                text: 'a',
                title: 'A',
                userName: 'u1',
            },
            {
                id: 'googlePlay-g1',
                source: 'googlePlay',
                text: 'c',
                title: '',
                userName: 'u3',
            },
        ])
    })

    it('still returns the other store when one fails', async () => {
        mocks.apple.mockRejectedValue(new Error('blocked'))
        mocks.google.mockResolvedValue({
            data: [
                { id: 'g1', score: 5, text: 'c', title: '', userName: 'u3' },
            ],
        })
        const reviews = await fetchStoreReviews()
        expect(reviews.map(review => review.id)).toEqual(['googlePlay-g1'])
    })
})
