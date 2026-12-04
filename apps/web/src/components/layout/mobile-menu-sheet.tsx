'use client'

import type { ReactElement } from 'react'

import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
} from '@bishy/ui/components/sheet'
import Link from 'next/link'

import type { HeaderMenu } from '@/components/layout/header-menu'

export default function MobileMenuSheet({
    closeLabel,
    menus,
    onClose,
    pathname,
    title,
}: {
    closeLabel: string
    menus: readonly HeaderMenu[]
    onClose: () => void
    pathname: string
    title: string
}): ReactElement {
    return (
        <Sheet
            onOpenChange={open => {
                if (!open) onClose()
            }}
            open>
            <SheetContent aria-describedby={undefined} closeLabel={closeLabel}>
                <SheetHeader>
                    <SheetTitle className="text-2xl">{title}</SheetTitle>
                </SheetHeader>
                <nav aria-label={title} className="flex flex-col gap-6 px-4">
                    {menus.map(menu => (
                        <div className="flex flex-col gap-2" key={menu.label}>
                            <p className="text-sm font-medium text-muted-foreground">
                                {menu.label}
                            </p>
                            <ul className="flex flex-col">
                                {menu.links.map(link => (
                                    <li key={link.href}>
                                        <Link
                                            aria-current={
                                                link.href === pathname
                                                    ? 'page'
                                                    : undefined
                                            }
                                            className="block rounded-lg px-2 py-2 text-lg font-medium hover:bg-accent aria-[current=page]:text-primary"
                                            href={link.href}>
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </nav>
            </SheetContent>
        </Sheet>
    )
}
