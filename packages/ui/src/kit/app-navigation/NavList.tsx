'use client'

import type { ReactElement } from 'react'

import type { NavItemDividerType, NavItemType } from './config'

import { cx } from '../utils/cx'
import { NavGroupSummary, NavItem } from './NavItem'

interface NavListProps {
    activeUrl?: string

    className?: string

    items: (NavItemDividerType | NavItemType)[]
}

export const NavList = ({
    activeUrl,
    className,
    items,
}: NavListProps): ReactElement => {
    const activeItem = items.find(
        item =>
            item.href === activeUrl ||
            item.items?.some(subItem => subItem.href === activeUrl)
    )

    return (
        <ul className={cx('flex flex-col px-4 pt-5', className)}>
            {items.map((item, index) => {
                if (item.divider) {
                    return (
                        <li className="w-full px-0.5 py-2" key={index}>
                            <hr className="h-px w-full border-none bg-border-secondary" />
                        </li>
                    )
                }

                if (item.items?.length) {
                    return (
                        <li key={item.label}>
                            <details
                                className="appearance-none py-0.25"
                                open={activeItem?.href === item.href}>
                                <NavGroupSummary
                                    badge={item.badge}
                                    icon={item.icon}>
                                    {item.label}
                                </NavGroupSummary>

                                <div>
                                    <ul className="pb-1">
                                        {item.items.map(childItem => (
                                            <li
                                                className="py-0.25"
                                                key={childItem.label}>
                                                <NavItem
                                                    badge={childItem.badge}
                                                    current={
                                                        activeUrl ===
                                                        childItem.href
                                                    }
                                                    href={childItem.href}
                                                    isChild>
                                                    {childItem.label}
                                                </NavItem>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </details>
                        </li>
                    )
                }

                return (
                    <li className="py-px" key={item.label}>
                        <NavItem
                            badge={item.badge}
                            current={activeUrl === item.href}
                            href={item.href}
                            icon={item.icon}>
                            {item.label}
                        </NavItem>
                    </li>
                )
            })}
        </ul>
    )
}
