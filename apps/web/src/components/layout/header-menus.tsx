'use client'

import type { ReactElement } from 'react'

import { Button } from '@bishy/ui/components/button'
import dynamic from 'next/dynamic'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import type { HeaderMenu } from '@/components/layout/header-menu'

const DesktopNavigation = dynamic(
    () => import('@/components/layout/desktop-navigation')
)
const MobileMenuSheet = dynamic(
    () => import('@/components/layout/mobile-menu-sheet')
)

const DESKTOP_QUERY = '(min-width: 1024px)'

export function DesktopMenus({
    menus,
}: {
    menus: readonly HeaderMenu[]
}): ReactElement {
    const [desktop, setDesktop] = useState(false)
    useEffect(() => {
        const query = window.matchMedia(DESKTOP_QUERY)
        const update = () => {
            setDesktop(query.matches)
        }
        update()
        query.addEventListener('change', update)
        return () => {
            query.removeEventListener('change', update)
        }
    }, [])
    if (desktop) return <DesktopNavigation menus={menus} />
    return (
        <ul className="hidden items-center gap-1 lg:flex">
            {menus.map(menu => (
                <li
                    className="px-4 py-2 text-base text-muted-foreground"
                    key={menu.label}>
                    {menu.label}
                </li>
            ))}
        </ul>
    )
}

export function MobileMenu({
    closeLabel,
    menus,
    openLabel,
    title,
}: {
    closeLabel: string
    menus: readonly HeaderMenu[]
    openLabel: string
    title: string
}): ReactElement {
    const pathname = usePathname()
    const [openOn, setOpenOn] = useState<string>()
    const toggle = useRef<HTMLButtonElement>(null)
    return (
        <>
            <Button
                aria-expanded={openOn === pathname}
                aria-label={openLabel}
                className="lg:hidden"
                onClick={() => {
                    setOpenOn(pathname)
                }}
                ref={toggle}
                size="icon"
                type="button"
                variant="ghost">
                <span aria-hidden className="icon-[lucide--menu] size-6" />
            </Button>
            {openOn === pathname ? (
                <MobileMenuSheet
                    closeLabel={closeLabel}
                    menus={menus}
                    onClose={() => {
                        setOpenOn(undefined)
                        toggle.current?.focus()
                    }}
                    pathname={pathname}
                    title={title}
                />
            ) : null}
        </>
    )
}
