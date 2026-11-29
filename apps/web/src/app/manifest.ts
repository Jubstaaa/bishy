import type { MetadataRoute } from 'next'

import { SITE_DESCRIPTION, SITE_NAME } from '@/config/site'

export default function manifest(): MetadataRoute.Manifest {
    return {
        background_color: '#ffffff',
        description: SITE_DESCRIPTION,
        display: 'standalone',
        icons: [
            {
                purpose: 'any',
                sizes: '512x512',
                src: '/icon.png',
                type: 'image/png',
            },
        ],
        lang: 'tr',
        name: SITE_NAME,
        short_name: SITE_NAME,
        start_url: '/',
        theme_color: '#088cff',
    }
}
