'use client'

import type { ReactElement } from 'react'

import { useMediaQuery } from '@heroui/react'
import { usePathname } from 'next/navigation'
import { lazy, Suspense, useState } from 'react'

import type { HeaderMenu } from '@/components/layout/HeaderNav'

const DesktopMenusInteractive = lazy(() =>
    import('@/components/layout/HeaderNav').then(module => ({
        default: module.DesktopMenus,
    }))
)
const MobileMenuPanel = lazy(() =>
    import('@/components/layout/HeaderNav').then(module => ({
        default: module.MobileMenuPanel,
    }))
)

const DESKTOP_QUERY = '(min-width: 1024px)'
const TRIGGER = 'text-default-500 text-base'

export function DesktopMenus({
    menus,
}: {
    menus: readonly HeaderMenu[]
}): ReactElement {
    const desktop = useMediaQuery(DESKTOP_QUERY, {
        initializeWithValue: false,
    })
    const fallback = (
        <ul className="hidden items-center gap-10 lg:flex">
            {menus.map(menu => (
                <li key={menu.label}>
                    <span className={TRIGGER}>{menu.label}</span>
                </li>
            ))}
        </ul>
    )
    return desktop ? (
        <Suspense fallback={fallback}>
            <DesktopMenusInteractive menus={menus} />
        </Suspense>
    ) : (
        fallback
    )
}

export function MobileMenu({
    menus,
    openLabel,
    title,
    toggleClassName,
}: {
    menus: readonly HeaderMenu[]
    openLabel: string
    title: string
    toggleClassName: string
}): ReactElement {
    const pathname = usePathname()
    const [state, setState] = useState({ open: false, path: pathname })
    const open = state.open && state.path === pathname
    return (
        <div className="lg:hidden">
            <button
                aria-controls="mobile-menu"
                aria-expanded={open}
                aria-label={openLabel}
                className={toggleClassName}
                onClick={() => {
                    setState({ open: !open, path: pathname })
                }}
                type="button">
                <span
                    aria-hidden
                    className={`text-default-400 size-6 ${
                        open
                            ? 'icon-[solar--close-circle-linear]'
                            : 'icon-[solar--hamburger-menu-linear]'
                    }`}
                />
            </button>
            {open ? (
                <div
                    className="bg-background shadow-surface absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto px-6 pt-6 pb-6"
                    id="mobile-menu">
                    <p className="mb-2 border-b pb-1 text-2xl font-semibold">
                        {title}
                    </p>
                    <Suspense>
                        <MobileMenuPanel menus={menus} pathname={pathname} />
                    </Suspense>
                </div>
            ) : null}
        </div>
    )
}
