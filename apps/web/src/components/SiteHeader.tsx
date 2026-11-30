import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import { buttonVariants } from '@heroui/styles'
import Image from 'next/image'
import dynamic from 'next/dynamic'
import Link from 'next/link'

import { HEADER_MENUS, POS_APPLY_HREF } from '@/config/navigation'
import { HEADER_LOGO_PATH, LOGO_SIZE } from '@/config/site'

const LOGO_HEIGHT = 44

const DesktopMenus = dynamic(() =>
    import('@/components/HeaderNav').then(module => module.DesktopMenus)
)
const MobileMenu = dynamic(() =>
    import('@/components/HeaderNav').then(module => module.MobileMenu)
)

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
        <header className="bg-background sticky top-0 z-[950] mb-10 h-20 w-full transition-colors duration-500 lg:mb-20">
            <nav
                aria-label={t('nav.label')}
                className="flex h-full w-full items-center justify-between gap-4 px-4 py-4 lg:px-20">
                <div className="flex items-center gap-10">
                    <Link href="/">
                        <Image
                            alt={t('common.appName')}
                            className="h-11 w-auto object-cover"
                            height={LOGO_HEIGHT}
                            priority
                            src={HEADER_LOGO_PATH}
                            width={Math.round(
                                (LOGO_HEIGHT * LOGO_SIZE.width) /
                                    LOGO_SIZE.height
                            )}
                        />
                    </Link>
                    <DesktopMenus menus={menus} />
                </div>
                <div className="flex items-center gap-4">
                    <Link
                        className={buttonVariants({
                            className:
                                'border-accent text-accent rounded-xl border md:h-10',
                            variant: 'outline',
                        })}
                        href={POS_APPLY_HREF}>
                        {t('nav.posApply')}
                    </Link>
                    <MobileMenu
                        menus={menus}
                        openLabel={t('nav.menu')}
                        title={t('nav.menu')}
                    />
                </div>
            </nav>
        </header>
    )
}
