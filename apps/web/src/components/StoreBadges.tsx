import type { ReactElement } from 'react'

import Image from 'next/image'

import { SITE_SETTINGS } from '@/config/siteSettings'

const BADGES = [
    {
        height: 48,
        key: 'appStore',
        name: 'App Store',
        src: '/images/apple-logo-en.png',
        width: 181,
    },
    {
        height: 48,
        key: 'playStore',
        name: 'Google Play',
        src: '/images/google-logo-en.png',
        width: 162,
    },
] as const

export function StoreBadges(): ReactElement {
    return (
        <ul className="flex flex-wrap items-center gap-4">
            {BADGES.map(badge => (
                <li key={badge.key}>
                    <a href={SITE_SETTINGS.stores[badge.key]}>
                        <Image
                            alt={badge.name}
                            className="h-12 w-auto"
                            height={badge.height}
                            src={badge.src}
                            width={badge.width}
                        />
                    </a>
                </li>
            ))}
        </ul>
    )
}
