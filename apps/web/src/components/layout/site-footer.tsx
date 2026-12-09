import type { Locale } from '@bishy/i18n'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n/catalog'
import Image from 'next/image'
import Link from 'next/link'

import type { NavLink } from '@/site/navigation'

import { StoreBadges } from '@/components/layout/store-badges'
import { localePath } from '@/i18n/locale-path'
import {
    FOOTER_COLUMNS,
    FOOTER_SERVICES,
    SOCIAL_LINKS,
} from '@/site/navigation'
import { HEADER_LOGO_PATH, LOGO_SIZE } from '@/site/site'

const LINK_CLASS =
    'text-sm text-muted-foreground transition-colors hover:text-foreground'
const HEADING = 'text-sm font-medium text-foreground'
const LOGO_HEIGHT = 51

export function SiteFooter({ locale }: { locale: Locale }): ReactElement {
    const t = getTranslator(locale)
    return (
        <footer className="border-t">
            <div className="mx-auto max-w-7xl space-y-16 px-6 pt-20 pb-12">
                <div className="grid grid-cols-2 gap-x-3 gap-y-12 sm:grid-cols-4 lg:grid-cols-5">
                    <nav
                        aria-label={t('footer.products')}
                        className="col-span-2 sm:col-span-4 lg:col-span-1">
                        <Image
                            alt={t('common.appName')}
                            className="h-7 w-auto object-contain"
                            height={LOGO_HEIGHT}
                            sizes="128px"
                            src={HEADER_LOGO_PATH}
                            width={Math.round(
                                (LOGO_HEIGHT * LOGO_SIZE.width) /
                                    LOGO_SIZE.height
                            )}
                        />
                        <FooterLinks links={FOOTER_SERVICES} locale={locale} />
                    </nav>
                    {FOOTER_COLUMNS.map(column => (
                        <nav
                            aria-label={t(column.heading)}
                            key={column.heading}>
                            <h2 className={HEADING}>{t(column.heading)}</h2>
                            <FooterLinks links={column.links} locale={locale} />
                        </nav>
                    ))}
                    <div className="col-span-2 flex flex-col gap-4 sm:col-span-4 lg:col-span-1">
                        <h2 className={HEADING}>{t('footer.getItFree')}</h2>
                        <StoreBadges
                            badgeClassName="h-10 w-auto object-contain"
                            className="grid grid-flow-col justify-start gap-3 lg:grid-flow-row"
                        />
                    </div>
                </div>
                <FooterBottom locale={locale} />
            </div>
        </footer>
    )
}

function FooterBottom({ locale }: { locale: Locale }): ReactElement {
    const t = getTranslator(locale)
    return (
        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-dashed pt-8">
            <ul className="flex gap-4">
                {SOCIAL_LINKS.map(item => (
                    <li key={item.name}>
                        <a
                            className="block opacity-80 transition-opacity hover:opacity-100"
                            href={localePath(locale, item.href)}
                            rel="noreferrer"
                            target="_blank">
                            <span className="sr-only">{item.name}</span>
                            <span
                                aria-hidden
                                className={'frame' in item ? item.frame : ''}>
                                <span className={`block ${item.footer}`} />
                            </span>
                        </a>
                    </li>
                ))}
            </ul>
            <div className="text-sm text-muted-foreground">
                <p>{t('footer.copyright')}</p>
                <p className="text-xs">
                    <a
                        className="underline-offset-4 hover:underline"
                        href="https://sketchfab.com/3d-models/iphone-17-pro-max-87fc1df741384124a8ce0226d2b2058d"
                        rel="noopener noreferrer"
                        target="_blank">
                        {t('footer.modelCredit')}
                    </a>
                </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
                <Image
                    alt={t('footer.etbis')}
                    className="h-7 w-auto"
                    height={28}
                    sizes="24px"
                    src="/images/bishy-etbis-kaydi.png"
                    width={24}
                />
                <Image
                    alt={t('footer.mastercard')}
                    className="h-7 w-auto"
                    height={28}
                    sizes="46px"
                    src="/images/mastercard.png"
                    width={46}
                />
            </div>
        </div>
    )
}

function FooterLinks({
    links,
    locale,
}: {
    links: readonly NavLink[]
    locale: Locale
}): ReactElement {
    const t = getTranslator(locale)
    return (
        <ul className="mt-4 flex flex-col gap-4">
            {links.map(item => (
                <li key={item.href}>
                    <Link
                        className={LINK_CLASS}
                        href={localePath(locale, item.href)}>
                        {t(item.label)}
                    </Link>
                </li>
            ))}
        </ul>
    )
}
