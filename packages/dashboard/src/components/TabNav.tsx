import { CanAccess } from '@refinedev/core'
import { NavLink } from 'react-router'

export interface TabItem {
    end?: boolean
    label: string
    resource?: string
    to: string
}

export function TabNav({ items, label }: { items: TabItem[]; label: string }) {
    return (
        <nav aria-label={label} className="overflow-x-auto">
            <ul className="flex gap-1 border-b">
                {items.map(({ end = false, label: text, resource, to }) => {
                    const link = (
                        <NavLink
                            className={({ isActive }) =>
                                `inline-block border-b-2 px-3 py-2 text-sm font-medium whitespace-nowrap ${
                                    isActive
                                        ? 'border-primary text-foreground'
                                        : 'border-transparent text-muted-foreground hover:text-foreground'
                                }`
                            }
                            end={end}
                            to={to}>
                            {text}
                        </NavLink>
                    )
                    return (
                        <li key={to}>
                            {resource ? (
                                <CanAccess action="list" resource={resource}>
                                    {link}
                                </CanAccess>
                            ) : (
                                link
                            )}
                        </li>
                    )
                })}
            </ul>
        </nav>
    )
}
