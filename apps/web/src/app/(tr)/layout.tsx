import '@/app/globals.css'

import type { Metadata } from 'next'
import type { ReactElement, ReactNode } from 'react'

import { SiteShell, siteViewport } from '@/components/layout/site-shell'
import { getEnv } from '@/env'
import { rootMetadata } from '@/lib/metadata'

export function generateMetadata(): Metadata {
    return rootMetadata(getEnv(), 'tr')
}

export const viewport = siteViewport

export default function TurkishLayout({
    children,
}: {
    children: ReactNode
}): ReactElement {
    return <SiteShell locale="tr">{children}</SiteShell>
}
