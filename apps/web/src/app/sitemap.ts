import type { MetadataRoute } from 'next'

import { getEnv } from '@/env'
import { isBilingual, localePath } from '@/i18n/locale-path'
import { ROUTES } from '@/site/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
    const { SITE_URL } = getEnv()
    const url = (path: string): string =>
        `${SITE_URL}${path === '/' ? '' : path}`
    return ROUTES.flatMap(route => {
        const entry = {
            changeFrequency: route.changeFrequency,
            priority: route.priority,
        }
        if (!isBilingual(route.path)) {
            return [{ ...entry, url: url(route.path) }]
        }
        const alternates = {
            languages: {
                en: url(localePath('en', route.path)),
                tr: url(route.path),
            },
        }
        return [
            { ...entry, alternates, url: alternates.languages.tr },
            { ...entry, alternates, url: alternates.languages.en },
        ]
    })
}
