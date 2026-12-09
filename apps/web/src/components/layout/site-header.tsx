import type { Locale } from '@bishy/i18n'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n/catalog'
import { Button } from '@bishy/ui/components/button'
import { ThemeToggle } from '@bishy/ui/components/theme-toggle'
import Image from 'next/image'
import Link from 'next/link'

import { DesktopMenus, MobileMenu } from '@/components/layout/header-menus'
import { LanguageSwitch } from '@/components/layout/language-switch'
import { localePath } from '@/i18n/locale-path'
import { HEADER_MENUS, POS_APPLY_HREF } from '@/site/navigation'
import { HEADER_LOGO_PATH, LOGO_SIZE } from '@/site/site'

const LOGO_HEIGHT = 36

export function SiteHeader({ locale }: { locale: Locale }): ReactElement {
    const t = getTranslator(locale)
    const menus = HEADER_MENUS.map(menu => ({
        label: t(menu.label),
        links: menu.links.map(link => ({
            href: localePath(locale, link.href),
            label: t(link.label),
        })),
    }))
    return (
        <header className="sticky top-0 z-40 mb-8 w-full bg-background/60 backdrop-blur-md lg:mb-12">
            <nav
                aria-label={t('nav.label')}
                className="relative mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6 lg:h-20">
                <Link className="shrink-0" href={localePath(locale, '/')}>
                    <Image
                        alt={t('common.appName')}
                        className="h-7 w-auto"
                        height={LOGO_HEIGHT}
                        loading="eager"
                        sizes="92px"
                        src={HEADER_LOGO_PATH}
                        width={Math.round(
                            (LOGO_HEIGHT * LOGO_SIZE.width) / LOGO_SIZE.height
                        )}
                    />
                </Link>
                <div className="absolute inset-0 m-auto size-fit">
                    <DesktopMenus menus={menus} />
                </div>
                <div className="flex items-center gap-2">
                    <LanguageSwitch locale={locale} />
                    <ThemeToggle label={t('nav.theme')} />
                    <Button asChild className="rounded-full" size="sm">
                        <Link href={localePath(locale, POS_APPLY_HREF)}>
                            {t('nav.posApply')}
                        </Link>
                    </Button>
                    <MobileMenu
                        closeLabel={t('nav.closeMenu')}
                        menus={menus}
                        openLabel={t('nav.menu')}
                        title={t('nav.menu')}
                    />
                </div>
            </nav>
        </header>
    )
}
