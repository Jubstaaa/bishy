import type { ReactNode } from 'react'

import { NavLink } from 'react-router'

import { t } from '../copy'

export interface NavItem {
    icon: ReactNode
    label: string
    to: string
}

export type NavVariant = 'bottom' | 'sidebar'

const LINK_CLASSES: Record<NavVariant, string> = {
    bottom: 'flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl px-1 text-xs font-medium text-muted transition-colors hover:text-foreground aria-[current=page]:text-accent',
    sidebar:
        'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-default hover:text-foreground aria-[current=page]:bg-accent-soft aria-[current=page]:text-accent-soft-foreground',
}

const LIST_CLASSES: Record<NavVariant, string> = {
    bottom: 'grid auto-cols-fr grid-flow-col gap-1',
    sidebar: 'flex flex-col gap-1',
}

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
    item: { icon, label, to },
    variant = 'sidebar',
}: {
    item: NavItem
    variant?: NavVariant
}) {
    return (
        <li>
            <NavLink className={LINK_CLASSES[variant]} end={to === '/'} to={to}>
                {icon}
                {label}
            </NavLink>
        </li>
    )
}

export function NavigationList({
    children,
    variant = 'sidebar',
}: {
    children: ReactNode
    variant?: NavVariant
}) {
    return (
        <nav aria-label={t(`dashboard.shell.${LABELS[variant]}`)}>
            <ul className={LIST_CLASSES[variant]}>{children}</ul>
        </nav>
    )
}
