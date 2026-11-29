import type { MetadataRoute } from 'next'

import { ROUTES } from '@/config/site'
import { getEnv } from '@/env'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
    const { SITE_URL } = getEnv()
    return ROUTES.map(route => ({
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        url: `${SITE_URL}${route.path === '/' ? '' : route.path}`,
    }))
}
