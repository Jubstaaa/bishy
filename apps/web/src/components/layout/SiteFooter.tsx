import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Image from 'next/image'
import Link from 'next/link'

import type { NavLink } from '@/site/navigation'

import { StoreBadges } from '@/components/layout/StoreBadges'
import { link } from '@/components/variants'
import { ThemeToggle } from '@/features/theme/ThemeToggle'
import {
    FOOTER_COLUMNS,
    FOOTER_SERVICES,
    SOCIAL_LINKS,
} from '@/site/navigation'
import { HEADER_LOGO_PATH, LOGO_SIZE } from '@/site/site'

const LINK_CLASS = link.base({
    className: 'text-default-400 text-sm font-normal',
})
const HEADING = 'text-default-600 text-sm font-semibold'
const LOGO_HEIGHT = 51

export function SiteFooter(): ReactElement {
    const t = getTranslator()
    return (
        <footer className="flex w-full flex-col items-center justify-center">
            <div className="p-4 pt-0 lg:p-8 lg:pt-0">
                <div className="flex flex-col items-end gap-5">
                    <div className="grid w-full grid-cols-1 justify-items-start gap-4 lg:gap-8 xl:grid-cols-5">
                        <nav aria-label={t('footer.products')}>
                            <Image
                                alt={t('common.appName')}
                                className="h-[51px] w-auto object-cover"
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
                                className="mt-10 md:mt-0"
                                key={column.heading}>
                                <h3 className={HEADING}>{t(column.heading)}</h3>
                                <FooterLinks links={column.links} />
                            </nav>
                        ))}
                        <div className="mt-10 flex flex-col gap-6 md:mt-0 lg:justify-self-end">
                            <h3 className={HEADING}>{t('footer.getItFree')}</h3>
                            <StoreBadges
                                badgeClassName="h-auto w-32 object-contain"
                                className="flex flex-col gap-6"
                            />
                        </div>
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
        <div className="flex flex-wrap items-center justify-between gap-6 pt-8 lg:gap-2">
            <div className="flex items-center gap-5">
                <ul className="flex space-x-5">
                    {SOCIAL_LINKS.map(item => (
                        <li key={item.name}>
                            <a
                                className="text-default-400"
                                href={item.href}
                                rel="noreferrer"
                                target="_blank">
                                <span className="sr-only">{item.name}</span>
                                <span
                                    aria-hidden
                                    className={
                                        'frame' in item ? item.frame : ''
                                    }>
                                    <span className={`block ${item.footer}`} />
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>
                <ThemeToggle />
            </div>
            <p className="text-sm">{t('footer.copyright')}</p>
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
        <ul className="mt-6 space-y-4">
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
