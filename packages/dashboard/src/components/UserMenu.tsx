import { Avatar, Dropdown, Label } from '@heroui/react'
import { useGetIdentity, useLogout } from '@refinedev/core'
import { LogOut } from 'lucide-react'

import { t } from '../copy'

interface Identity {
    avatar?: string
    name: string
}

export function UserMenu() {
    const { data: identity } = useGetIdentity<Identity>()
    const { mutate: logout } = useLogout()
    const name = identity?.name ?? ''
    return (
        <Dropdown>
            <Dropdown.Trigger
                aria-label={t('dashboard.shell.userMenu')}
                className="flex items-center gap-2 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-focus">
                <Avatar size="sm">
                    {identity?.avatar ? (
                        <Avatar.Image alt={name} src={identity.avatar} />
                    ) : null}
                    <Avatar.Fallback>{initials(name)}</Avatar.Fallback>
                </Avatar>
                <span className="hidden text-sm font-medium sm:inline">
                    {name}
                </span>
            </Dropdown.Trigger>
            <Dropdown.Popover placement="bottom end">
                <Dropdown.Menu
                    onAction={() => {
                        logout()
                    }}>
                    <Dropdown.Item
                        id="logout"
                        textValue={t('dashboard.shell.logout')}>
                        <LogOut size={16} />
                        <Label>{t('dashboard.shell.logout')}</Label>
                    </Dropdown.Item>
                </Dropdown.Menu>
            </Dropdown.Popover>
        </Dropdown>
    )
}

function initials(name: string): string {
    return name
        .split(' ')
        .map(part => part.charAt(0))
        .slice(0, 2)
        .join('')
        .toLocaleUpperCase('tr')
}
