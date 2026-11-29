import type { ReactElement } from 'react'

import { legalDocuments } from '@bishy/content/slugs'
import { getTranslator } from '@bishy/i18n'
import Link from 'next/link'

export function SiteFooter(): ReactElement {
    const t = getTranslator()
    return (
        <footer className="border-separator mt-16 border-t">
            <div className="mx-auto max-w-5xl px-4 py-8">
                <nav aria-label={t('footer.legal')}>
                    <ul className="flex flex-wrap gap-x-6 gap-y-2">
                        {legalDocuments.map(document => (
                            <li key={document.slug}>
                                <Link href={`/${document.slug}`}>
                                    {document.title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
                <p className="text-muted mt-4 text-sm">
                    {t('common.appName')}. {t('footer.rights')}
                </p>
            </div>
        </footer>
    )
}
