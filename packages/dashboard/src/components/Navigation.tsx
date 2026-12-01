import type { ReactNode } from 'react'

import { NavItem as KitNavItem } from '@bishy/ui/kit'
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
    'flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl px-1 text-xs font-medium text-tertiary outline-focus-ring transition-colors hover:text-ui-primary focus-visible:outline-2 aria-[current=page]:text-brand-secondary [&>svg]:size-6'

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
        <li className="py-px">
            <KitNavItem badge={badge} current={isActive} href={to} icon={icon}>
                {label}
            </KitNavItem>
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
    if (variant === 'bottom')
        return (
            <nav aria-label={t('dashboard.shell.bottomNavigation')}>
                <ul className="grid auto-cols-fr grid-flow-col gap-1">
                    {children}
                </ul>
            </nav>
        )
    return <ul className="flex flex-col">{children}</ul>
}
