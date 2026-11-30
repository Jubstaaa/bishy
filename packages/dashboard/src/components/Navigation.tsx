import { CanAccess, useLink, useMenu } from '@refinedev/core'

import { t } from '../copy'

export function Navigation({ onNavigate }: { onNavigate?: () => void }) {
    const { menuItems, selectedKey } = useMenu()
    const Link = useLink()
    return (
        <nav aria-label={t('dashboard.shell.mainNavigation')}>
            <ul className="flex flex-col gap-1">
                {menuItems.map(({ icon, key, label, name, route }) => (
                    <CanAccess action="list" key={key} resource={name}>
                        <li>
                            <Link
                                aria-current={
                                    selectedKey === key ? 'page' : undefined
                                }
                                className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-default hover:text-foreground aria-[current=page]:bg-accent-soft aria-[current=page]:text-accent-soft-foreground"
                                to={route ?? '/'}
                                {...(onNavigate
                                    ? { onClick: onNavigate }
                                    : {})}>
                                {icon}
                                {label}
                            </Link>
                        </li>
                    </CanAccess>
                ))}
            </ul>
        </nav>
    )
}
