'use client'

import type { ReactElement } from 'react'

import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from '@bishy/ui/components/navigation-menu'
import Link from 'next/link'

import type { HeaderMenu } from '@/components/layout/header-menu'

export default function DesktopNavigation({
    menus,
}: {
    menus: readonly HeaderMenu[]
}): ReactElement {
    return (
        <NavigationMenu className="hidden lg:flex" viewport={false}>
            <NavigationMenuList>
                {menus.map(menu => (
                    <NavigationMenuItem key={menu.label}>
                        <NavigationMenuTrigger className="bg-transparent text-sm text-muted-foreground hover:bg-transparent hover:text-foreground">
                            {menu.label}
                        </NavigationMenuTrigger>
                        <NavigationMenuContent>
                            <ul className="grid w-56 gap-1 p-1">
                                {menu.links.map(link => (
                                    <li key={link.href}>
                                        <NavigationMenuLink asChild>
                                            <Link href={link.href}>
                                                {link.label}
                                            </Link>
                                        </NavigationMenuLink>
                                    </li>
                                ))}
                            </ul>
                        </NavigationMenuContent>
                    </NavigationMenuItem>
                ))}
            </NavigationMenuList>
        </NavigationMenu>
    )
}
