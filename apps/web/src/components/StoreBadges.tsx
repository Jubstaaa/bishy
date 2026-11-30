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

export function StoreBadges({
    badgeClassName = 'h-12 w-auto',
    className = 'flex flex-wrap items-center gap-4',
}: {
    badgeClassName?: string
    className?: string
}): ReactElement {
    return (
        <ul className={className}>
            {BADGES.map(badge => (
                <li className="h-full" key={badge.key}>
                    <a
                        className="block h-full"
                        href={SITE_SETTINGS.stores[badge.key]}>
                        <Image
                            alt={badge.name}
                            className={badgeClassName}
                            height={badge.height}
                            sizes="181px"
                            src={badge.src}
                            width={badge.width}
                        />
                    </a>
                </li>
            ))}
        </ul>
    )
}
