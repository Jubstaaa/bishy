import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Link from 'next/link'

export function SiteHeader(): ReactElement {
    const t = getTranslator()
    return (
        <header className="border-separator border-b">
            <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4">
                <Link className="text-xl font-bold text-brand" href="/">
                    {t('common.appName')}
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
