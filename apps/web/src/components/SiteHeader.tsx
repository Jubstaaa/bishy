import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Image from 'next/image'
import Link from 'next/link'

import { HEADER_LOGO_PATH, LOGO_SIZE } from '@/config/site'

export function SiteHeader(): ReactElement {
    const t = getTranslator()
    return (
        <header className="border-separator border-b">
            <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4">
                <Link href="/">
                    <Image
                        alt={t('common.appName')}
                        className="h-8 w-auto"
                        height={LOGO_SIZE.height}
                        priority
                        src={HEADER_LOGO_PATH}
                        width={LOGO_SIZE.width}
                    />
                </Link>
                <nav aria-label={t('nav.label')}>
                    <ul className="flex gap-6">
                        <li>
                            <Link href="/">{t('nav.home')}</Link>
                        </li>
                        <li>
                            <Link href="/iletisim">{t('nav.contact')}</Link>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    )
}
