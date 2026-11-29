import type { ReactElement } from 'react'

import { SITE_SETTINGS } from '@/config/siteSettings'

export function SocialLinks(): ReactElement {
    return (
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {SITE_SETTINGS.socialProfiles.map(profile => (
                <li key={profile.url}>
                    <a href={profile.url} rel="noopener noreferrer me">
                        {profile.name}
                    </a>
                </li>
            ))}
        </ul>
    )
}
