import { describe, expect, it } from 'vitest'

import { accountCodeOf, invitationUrl, transferUrl } from '@/friends/app-links'

describe('app links', () => {
    it('builds the same links the mobile app shares', () => {
        expect(transferUrl('1234567890')).toBe(
            'https://app.bishy.com.tr/transfer/1234567890'
        )
        expect(invitationUrl('1234567890')).toBe(
            'https://app.bishy.com.tr/invitation/1234567890'
        )
    })

    it.each([
        ['1234567890', '1234567890'],
        ['https://app.bishy.com.tr/transfer/1234567890', '1234567890'],
        ['https://app.bishy.com.tr/invitation/1234567890 ', '1234567890'],
        ['12345', null],
        ['https://example.com/transfer/abc', null],
    ])('reads the account code from %s', (scanned, expected) => {
        expect(accountCodeOf(scanned)).toBe(expected)
    })
})
