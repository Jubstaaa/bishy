import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import { buttonClassName } from '@bishy/ui/kit'
import Image from 'next/image'
import Link from 'next/link'

import { DesktopMenus, MobileMenu } from '@/components/layout/HeaderMenus'
import { HEADER_MENUS, POS_APPLY_HREF } from '@/site/navigation'
import { HEADER_LOGO_PATH, LOGO_SIZE } from '@/site/site'

const LOGO_HEIGHT = 44
const MENU_TOGGLE = buttonClassName({ color: 'tertiary', size: 'md' })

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
        <header className="bg-ui-primary sticky top-0 z-[950] mb-10 h-20 w-full transition-colors duration-500 lg:mb-20">
            <nav
                aria-label={t('nav.label')}
                className="flex h-full w-full items-center justify-between gap-4 px-4 py-4 lg:px-20">
                <div className="flex items-center gap-10">
                    <Link href="/">
                        <Image
                            alt={t('common.appName')}
                            className="h-11 w-auto object-cover"
                            height={LOGO_HEIGHT}
                            loading="eager"
                            sizes="110px"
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
                        className={buttonClassName({
                            className:
                                'text-brand-secondary ring-brand rounded-xl md:h-10',
                            color: 'secondary',
                            size: 'md',
                        })}
                        href={POS_APPLY_HREF}>
                        {t('nav.posApply')}
                    </Link>
                    <MobileMenu
                        menus={menus}
                        openLabel={t('nav.menu')}
                        title={t('nav.menu')}
                        toggleClassName={MENU_TOGGLE}
                    />
                </div>
            </nav>
        </header>
    )
}
