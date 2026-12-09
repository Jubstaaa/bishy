'use client'

import type { Locale } from '@bishy/i18n'
import type { ReactElement } from 'react'

import { Button } from '@bishy/ui/components/button'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { isBilingual, localePath, unlocalizedPath } from '@/i18n/locale-path'

const OTHER = {
    en: { code: 'tr', name: 'Türkçe', short: 'TR' },
    tr: { code: 'en', name: 'English', short: 'EN' },
} as const satisfies Record<
    Locale,
    { code: Locale; name: string; short: string }
>

export function LanguageSwitch({ locale }: { locale: Locale }): ReactElement {
    const path = unlocalizedPath(usePathname())
    const other = OTHER[locale]
    return (
        <Button asChild className="rounded-full" size="sm" variant="ghost">
            <Link
                href={localePath(other.code, isBilingual(path) ? path : '/')}
                hrefLang={other.code}
                lang={other.code}>
                {other.short}
                <span className="sr-only"> {other.name}</span>
            </Link>
        </Button>
    )
}
