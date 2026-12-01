import { Avatar, Dropdown } from '@bishy/ui/kit'
import { LogOut01, User01 } from '@untitledui/icons'
import { Button as AriaButton } from 'react-aria-components'

import { t } from '../copy'

export interface UserIdentity {
    avatar?: string
    name: string
}

export function UserMenu({
    identity,
    onLogout,
    profilePath,
}: {
    identity: undefined | UserIdentity
    onLogout: () => void
    profilePath?: string | undefined
}) {
    const name = identity?.name ?? ''
    return (
        <Dropdown.Root>
            <AriaButton
                aria-label={t('dashboard.shell.userMenu')}
                className="flex cursor-pointer items-center gap-2 rounded-full p-1 outline-focus-ring hover:bg-primary_hover focus-visible:outline-2 sm:pr-3">
                <Avatar
                    initials={initials(name)}
                    size="sm"
                    src={identity?.avatar}
                />
                <span className="hidden text-sm font-medium text-ui-secondary sm:inline">
                    {name}
                </span>
            </AriaButton>
            <Dropdown.Popover placement="bottom end">
                <Dropdown.Menu
                    onAction={key => {
                        if (key === 'logout') onLogout()
                    }}>
                    {profilePath ? (
                        <Dropdown.Item
                            href={profilePath}
                            icon={User01}
                            id="profile"
                            label={t('dashboard.shell.profile')}
                        />
                    ) : null}
                    <Dropdown.Item
                        icon={LogOut01}
                        id="logout"
                        label={t('dashboard.shell.logout')}
                    />
                </Dropdown.Menu>
            </Dropdown.Popover>
        </Dropdown.Root>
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
