import type { ReactElement } from 'react'

import { legalDocuments } from '@bishy/content/slugs'
import { getTranslator } from '@bishy/i18n'
import Link from 'next/link'

import { SocialLinks } from '@/components/SocialLinks'
import { LEGAL_LINKS, PRODUCT_LINKS } from '@/config/navigation'

export function SiteFooter(): ReactElement {
    const t = getTranslator()
    return (
        <footer className="border-separator mt-16 border-t">
            <div className="mx-auto max-w-5xl px-4 py-8">
                <nav aria-label={t('footer.products')} className="mb-6">
                    <ul className="flex flex-wrap gap-x-6 gap-y-2">
                        {PRODUCT_LINKS.map(link => (
                            <li key={link.href}>
                                <Link href={link.href}>
                                    {t(`nav.${link.label}`)}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
                <nav aria-label={t('footer.legal')}>
                    <ul className="flex flex-wrap gap-x-6 gap-y-2">
                        {legalDocuments.map(document => (
                            <li key={document.slug}>
                                <Link href={`/${document.slug}`}>
                                    {document.title}
                                </Link>
                            </li>
                        ))}
                        {LEGAL_LINKS.map(link => (
                            <li key={link.href}>
                                <Link href={link.href}>
                                    {t(`nav.${link.label}`)}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
                <div className="mt-4">
                    <SocialLinks />
                </div>
                <p className="text-muted mt-4 text-sm">
                    {t('footer.copyright')}
                </p>
            </div>
        </footer>
    )
}
