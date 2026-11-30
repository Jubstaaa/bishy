import type { ReactNode } from 'react'

import {
    SidebarGroup,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@bishy/ui/components/sidebar'
import { NavLink, useMatch } from 'react-router'

import { t } from '../copy'

export interface NavItem {
    badge?: ReactNode
    icon: ReactNode
    label: string
    to: string
}

export type NavVariant = 'bottom' | 'sidebar'

const BOTTOM_LINK =
    'flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl px-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-primary'

const LABELS: Record<NavVariant, 'bottomNavigation' | 'mainNavigation'> = {
    bottom: 'bottomNavigation',
    sidebar: 'mainNavigation',
}

export function Navigation({
    items,
    variant = 'sidebar',
}: {
    items: NavItem[]
    variant?: NavVariant
}) {
    return (
        <NavigationList variant={variant}>
            {items.map(item => (
                <NavigationLink item={item} key={item.to} variant={variant} />
            ))}
        </NavigationList>
    )
}

export function NavigationLink({
    item: { badge, icon, label, to },
    variant = 'sidebar',
}: {
    item: NavItem
    variant?: NavVariant
}) {
    const isActive = useMatch({ end: to === '/', path: to }) !== null
    if (variant === 'bottom')
        return (
            <li>
                <NavLink className={BOTTOM_LINK} end={to === '/'} to={to}>
                    {icon}
                    {label}
                    {badge}
                </NavLink>
            </li>
        )
    return (
        <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={isActive}>
                <NavLink end={to === '/'} to={to}>
                    {icon}
                    <span>{label}</span>
                    {badge}
                </NavLink>
            </SidebarMenuButton>
        </SidebarMenuItem>
    )
}

export function NavigationList({
    children,
    variant = 'sidebar',
}: {
    children: ReactNode
    variant?: NavVariant
}) {
    const label = t(`dashboard.shell.${LABELS[variant]}`)
    if (variant === 'bottom')
        return (
            <nav aria-label={label}>
                <ul className="grid auto-cols-fr grid-flow-col gap-1">
                    {children}
                </ul>
            </nav>
        )
    return (
        <nav aria-label={label}>
            <SidebarGroup>
                <SidebarMenu>{children}</SidebarMenu>
            </SidebarGroup>
        </nav>
    )
}
