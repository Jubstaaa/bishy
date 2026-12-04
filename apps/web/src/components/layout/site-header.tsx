import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import { Button } from '@bishy/ui/components/button'
import Image from 'next/image'
import Link from 'next/link'

import { DesktopMenus, MobileMenu } from '@/components/layout/header-menus'
import { HEADER_MENUS, POS_APPLY_HREF } from '@/site/navigation'
import { HEADER_LOGO_PATH, LOGO_SIZE } from '@/site/site'

const LOGO_HEIGHT = 36

export function SiteHeader(): ReactElement {
    const t = getTranslator()
    const menus = HEADER_MENUS.map(menu => ({
        label: t(menu.label),
        links: menu.links.map(link => ({
            href: link.href,
            label: t(link.label),
        })),
    }))
    return (
        <header className="sticky top-0 z-40 mb-14 w-full border-b border-border/60 bg-background/75 backdrop-blur-xl lg:mb-24">
            <nav
                aria-label={t('nav.label')}
                className="flex h-16 w-full items-center justify-between gap-4 px-4 md:px-8 lg:px-12">
                <div className="flex items-center gap-8">
                    <Link className="shrink-0" href="/">
                        <Image
                            alt={t('common.appName')}
                            className="h-9 w-auto"
                            height={LOGO_HEIGHT}
                            loading="eager"
                            sizes="92px"
                            src={HEADER_LOGO_PATH}
                            width={Math.round(
                                (LOGO_HEIGHT * LOGO_SIZE.width) /
                                    LOGO_SIZE.height
                            )}
                        />
                    </Link>
                    <DesktopMenus menus={menus} />
                </div>
                <div className="flex items-center gap-2">
                    <Button asChild className="rounded-xl">
                        <Link href={POS_APPLY_HREF}>{t('nav.posApply')}</Link>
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
