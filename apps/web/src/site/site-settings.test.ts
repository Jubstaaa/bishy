import { describe, expect, it } from 'vitest'

import { SITE_SETTINGS } from './site-settings'

describe('SITE_SETTINGS', () => {
    it('holds the social profiles of the old site', () => {
        expect(
            SITE_SETTINGS.socialProfiles.map(profile => profile.url)
        ).toEqual([
            'https://www.facebook.com/bishypayment/',
            'https://www.instagram.com/bishypayment/',
            'https://www.linkedin.com/company/bishy-payment',
            'https://www.youtube.com/@BishyPayment',
            'https://x.com/bishypayment',
        ])
    })

    it('holds the Meta pixel id as digits', () => {
        expect(SITE_SETTINGS.metaPixelId).toBe('1252641819181313')
    })

    it('uses only absolute https urls', () => {
        const urls = [
            ...Object.values(SITE_SETTINGS.stores),
            ...SITE_SETTINGS.socialProfiles.map(profile => profile.url),
        ]
        for (const url of urls) {
            expect(new URL(url).protocol).toBe('https:')
        }
    })
})
