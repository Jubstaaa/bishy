import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Image from 'next/image'
import Link from 'next/link'

import type { NavLink } from '@/site/navigation'

import { StoreBadges } from '@/components/layout/store-badges'
import {
    FOOTER_COLUMNS,
    FOOTER_SERVICES,
    SOCIAL_LINKS,
} from '@/site/navigation'
import { HEADER_LOGO_PATH, LOGO_SIZE } from '@/site/site'

const LINK_CLASS =
    'text-sm text-muted-foreground transition-colors hover:text-foreground'
const HEADING = 'text-sm font-semibold text-foreground'
const LOGO_HEIGHT = 51

export function SiteFooter(): ReactElement {
    const t = getTranslator()
    return (
        <footer className="mx-3 mb-3 rounded-[2rem] border bg-muted/40 md:mx-6 md:mb-6">
            <div className="container mx-auto px-6 py-12 md:px-12 lg:py-16">
                <div className="grid grid-cols-2 gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr_auto]">
                    <nav
                        aria-label={t('footer.products')}
                        className="col-span-2 lg:col-span-1">
                        <Image
                            alt={t('common.appName')}
                            className="h-10 w-auto object-contain"
                            height={LOGO_HEIGHT}
                            sizes="128px"
                            src={HEADER_LOGO_PATH}
                            width={Math.round(
                                (LOGO_HEIGHT * LOGO_SIZE.width) /
                                    LOGO_SIZE.height
                            )}
                        />
                        <FooterLinks links={FOOTER_SERVICES} />
                    </nav>
                    {FOOTER_COLUMNS.map(column => (
                        <nav
                            aria-label={t(column.heading)}
                            key={column.heading}>
                            <h2 className={HEADING}>{t(column.heading)}</h2>
                            <FooterLinks links={column.links} />
                        </nav>
                    ))}
                    <div className="col-span-2 flex flex-col gap-6 lg:col-span-1">
                        <h2 className={HEADING}>{t('footer.getItFree')}</h2>
                        <StoreBadges
                            badgeClassName="h-10 w-auto object-contain"
                            className="grid grid-flow-col justify-start gap-3 lg:grid-flow-row"
                        />
                    </div>
                </div>
                <FooterBottom />
            </div>
        </footer>
    )
}

function FooterBottom(): ReactElement {
    const t = getTranslator()
    return (
        <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t pt-8">
            <ul className="flex gap-4">
                {SOCIAL_LINKS.map(item => (
                    <li key={item.name}>
                        <a
                            className="block opacity-80 transition-opacity hover:opacity-100"
                            href={item.href}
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
            <p className="text-sm text-muted-foreground">
                {t('footer.copyright')}
            </p>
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

function FooterLinks({ links }: { links: readonly NavLink[] }): ReactElement {
    const t = getTranslator()
    return (
        <ul className="mt-5 flex flex-col gap-3">
            {links.map(item => (
                <li key={item.href}>
                    <Link className={LINK_CLASS} href={item.href}>
                        {t(item.label)}
                    </Link>
                </li>
            ))}
        </ul>
    )
}
