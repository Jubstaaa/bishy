'use client'

import type { ReactElement } from 'react'

import { buttonVariants } from '@heroui/styles'
import { lazy, Suspense } from 'react'

import type { HeaderMenu } from '@/components/layout/HeaderNav'

import { useHydrated } from '@/lib/useHydrated'

const DesktopMenusInteractive = lazy(() =>
    import('@/components/layout/HeaderNav').then(module => ({
        default: module.DesktopMenus,
    }))
)
const MobileMenuInteractive = lazy(() =>
    import('@/components/layout/HeaderNav').then(module => ({
        default: module.MobileMenu,
    }))
)

const TRIGGER = 'text-default-500 text-base'
const TOGGLE = buttonVariants({ isIconOnly: true, variant: 'ghost' })

export function DesktopMenus({
    menus,
}: {
    menus: readonly HeaderMenu[]
}): ReactElement {
    const fallback = (
        <ul className="hidden items-center gap-10 lg:flex">
            {menus.map(menu => (
                <li key={menu.label}>
                    <span className={TRIGGER}>{menu.label}</span>
                </li>
            ))}
        </ul>
    )
    return useHydrated() ? (
        <Suspense fallback={fallback}>
            <DesktopMenusInteractive menus={menus} />
        </Suspense>
    ) : (
        fallback
    )
}

export function MobileMenu(props: {
    menus: readonly HeaderMenu[]
    openLabel: string
    title: string
}): ReactElement {
    const fallback = (
        <div className="lg:hidden">
            <button
                aria-expanded={false}
                aria-label={props.openLabel}
                className={TOGGLE}
                type="button">
                <span
                    aria-hidden
                    className="icon-[solar--hamburger-menu-linear] text-default-400 size-6"
                />
            </button>
        </div>
    )
    return useHydrated() ? (
        <Suspense fallback={fallback}>
            <MobileMenuInteractive {...props} />
        </Suspense>
    ) : (
        fallback
    )
}
