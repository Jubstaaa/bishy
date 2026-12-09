import type { ReactNode } from 'react'

import {
    SidebarGroup,
    SidebarMenu,
    SidebarMenuBadge,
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
    'flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl px-1 text-xs font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-[current=page]:text-primary [&>svg]:size-6'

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
    onNavigate,
    variant = 'sidebar',
}: {
    item: NavItem
    onNavigate?: (() => void) | undefined
    variant?: NavVariant
}) {
    const isActive = useMatch({ end: to === '/', path: to }) !== null
    if (variant === 'bottom')
        return (
            <li>
                <NavLink
                    className={BOTTOM_LINK}
                    end={to === '/'}
                    onClick={onNavigate}
                    to={to}>
                    {icon}
                    {label}
                    {badge}
                </NavLink>
            </li>
        )
    return (
        <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={isActive}>
                <NavLink end={to === '/'} onClick={onNavigate} to={to}>
                    {icon}
                    <span>{label}</span>
                </NavLink>
            </SidebarMenuButton>
            {badge ? <SidebarMenuBadge>{badge}</SidebarMenuBadge> : null}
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
    if (variant === 'bottom')
        return (
            <nav aria-label={t('dashboard.shell.bottomNavigation')}>
                <ul className="grid auto-cols-fr grid-flow-col gap-1">
                    {children}
                </ul>
            </nav>
        )
    return (
        <SidebarGroup>
            <SidebarMenu>{children}</SidebarMenu>
        </SidebarGroup>
    )
}
