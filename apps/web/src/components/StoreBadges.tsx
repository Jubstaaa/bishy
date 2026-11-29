import type { ReactElement } from 'react'

import Image from 'next/image'

import type { Stores } from '@/lib/stores'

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
    {
        height: 48,
        key: 'huawei',
        name: 'AppGallery',
        src: '/images/huawei-logo-en.png',
        width: 160,
    },
] as const

export function StoreBadges({ stores }: { stores: Stores }): ReactElement {
    return (
        <ul className="flex flex-wrap items-center gap-4">
            {BADGES.map(badge => {
                const href = stores[badge.key]
                return href ? (
                    <li key={badge.key}>
                        <a href={href}>
                            <Image
                                alt={badge.name}
                                className="h-12 w-auto"
                                height={badge.height}
                                src={badge.src}
                                width={badge.width}
                            />
                        </a>
                    </li>
                ) : null
            })}
        </ul>
    )
}
