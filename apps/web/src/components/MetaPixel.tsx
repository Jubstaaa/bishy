'use client'

import { usePathname } from 'next/navigation'
import Script from 'next/script'
import { type ReactElement, useCallback, useEffect, useRef } from 'react'

import { SITE_SETTINGS } from '@/config/siteSettings'
import { pixelAllowed } from '@/consent/consent'
import { useConsent } from '@/consent/useConsent'
import { metaPixelSnippet, trackPageView } from '@/pixel/metaPixel'

export function MetaPixel(): null | ReactElement {
    const consent = useConsent()
    const pathname = usePathname()
    return pixelAllowed(consent, pathname) ? (
        <PixelLoader pathname={pathname} />
    ) : null
}

function PixelLoader({ pathname }: { pathname: string }): ReactElement {
    const reported = useRef<string>(undefined)
    const report = useCallback(() => {
        if (reported.current !== pathname && trackPageView()) {
            reported.current = pathname
        }
    }, [pathname])

    useEffect(report, [report])

    return (
        <Script id="meta-pixel" onReady={report} strategy="afterInteractive">
            {metaPixelSnippet(SITE_SETTINGS.metaPixelId)}
        </Script>
    )
}
