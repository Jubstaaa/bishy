import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Image from 'next/image'
import Link from 'next/link'

import { HEADER_LINKS } from '@/config/navigation'
import { HEADER_LOGO_PATH } from '@/config/site'

export function SiteHeader(): ReactElement {
    const t = getTranslator()
    return (
        <header className="border-separator border-b">
            <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4">
                <Link className="shrink-0" href="/">
                    <Image
                        alt={t('common.appName')}
                        className="h-8 w-auto"
                        height={32}
                        priority
                        src={HEADER_LOGO_PATH}
                        width={80}
                    />
                </Link>
                <nav aria-label={t('nav.label')}>
                    <ul className="flex flex-wrap justify-end gap-x-6 gap-y-2">
                        {HEADER_LINKS.map(link => (
                            <li key={link.href}>
                                <Link href={link.href}>
                                    {t(`nav.${link.label}`)}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </header>
    )
}
