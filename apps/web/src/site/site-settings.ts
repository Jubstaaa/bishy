import { STORE_LINKS } from '@bishy/content/stores'

export interface SiteSettings {
    metaPixelId: string
    socialProfiles: readonly SocialProfile[]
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
    stores: STORE_LINKS,
}
