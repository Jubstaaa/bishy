import type { MetadataRoute } from 'next'

import { getEnv } from '@/env'
import { indexable } from '@/lib/metadata'

export default function robots(): MetadataRoute.Robots {
    const env = getEnv()
    if (!indexable(env)) {
        return { rules: { disallow: '/', userAgent: '*' } }
    }
    return {
        rules: { allow: '/', disallow: '/api/', userAgent: '*' },
        sitemap: `${env.SITE_URL}/sitemap.xml`,
    }
}
