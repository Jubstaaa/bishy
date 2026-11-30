'use client'

import { buttonVariants } from '@heroui/styles'
import dynamic from 'next/dynamic'
import { type ReactElement, useSyncExternalStore } from 'react'

import type { HeaderMenu } from '@/components/HeaderNav'

const DesktopMenusInteractive = dynamic(
    () => import('@/components/HeaderNav').then(module => module.DesktopMenus),
    { ssr: false }
)
const MobileMenuInteractive = dynamic(
    () => import('@/components/HeaderNav').then(module => module.MobileMenu),
    { ssr: false }
)

const TRIGGER = 'text-default-500 text-base'
const TOGGLE = buttonVariants({ isIconOnly: true, variant: 'ghost' })

export function DesktopMenus({
    menus,
}: {
    menus: readonly HeaderMenu[]
}): ReactElement {
    return useHydrated() ? (
        <DesktopMenusInteractive menus={menus} />
    ) : (
        <ul className="hidden items-center gap-10 lg:flex">
            {menus.map(menu => (
                <li key={menu.label}>
                    <span className={TRIGGER}>{menu.label}</span>
                </li>
            ))}
        </ul>
    )
}

export function MobileMenu(props: {
    menus: readonly HeaderMenu[]
    openLabel: string
    title: string
}): ReactElement {
    return useHydrated() ? (
        <MobileMenuInteractive {...props} />
    ) : (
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
}

function subscribe(): () => void {
    return () => undefined
}

function useHydrated(): boolean {
    return useSyncExternalStore(
        subscribe,
        () => true,
        () => false
    )
}
