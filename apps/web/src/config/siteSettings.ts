export interface SiteSettings {
    metaPixelId: string
    socialProfiles: readonly SocialProfile[]
    storeIds: { appStore: string; playStore: string }
    stores: { appStore: string; playStore: string }
}

export interface SocialProfile {
    name: string
    url: string
}

export const SITE_SETTINGS: SiteSettings = {
    metaPixelId: '1252641819181313',
    socialProfiles: [
        { name: 'Facebook', url: 'https://www.facebook.com/bishypayment/' },
        { name: 'Instagram', url: 'https://www.instagram.com/bishypayment/' },
        {
            name: 'LinkedIn',
            url: 'https://www.linkedin.com/company/bishy-payment',
        },
        { name: 'YouTube', url: 'https://www.youtube.com/@BishyPayment' },
        { name: 'X', url: 'https://x.com/bishypayment' },
    ],
    storeIds: { appStore: '6670708668', playStore: 'com.bishy.android' },
    stores: {
        appStore: 'https://apps.apple.com/us/app/bishy/id6670708668',
        playStore:
            'https://play.google.com/store/apps/details?id=com.bishy.android',
    },
}
