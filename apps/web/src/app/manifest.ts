import type { MetadataRoute } from 'next'

import { SITE_NAME } from '@/config/site'

export const dynamic = 'force-static'

export default function manifest(): MetadataRoute.Manifest {
    return {
        background_color: '#ffffff',
        display: 'standalone',
        icons: [
            {
                purpose: 'maskable',
                sizes: '192x192',
                src: '/web-app-manifest-192x192.png',
                type: 'image/png',
            },
            {
                purpose: 'maskable',
                sizes: '512x512',
                src: '/web-app-manifest-512x512.png',
                type: 'image/png',
            },
        ],
        name: SITE_NAME,
        short_name: SITE_NAME,
        theme_color: '#ffffff',
    }
}
