import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from '@bishy/ui/components/avatar'
import { Button } from '@bishy/ui/components/button'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@bishy/ui/components/dropdown-menu'
import { LogOut, User } from 'lucide-react'
import { Link } from 'react-router'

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
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    aria-label={t('dashboard.shell.userMenu')}
                    className="h-auto rounded-full p-1 sm:pr-3"
                    type="button"
                    variant="ghost">
                    <Avatar className="size-8">
                        {identity?.avatar ? (
                            <AvatarImage alt="" src={identity.avatar} />
                        ) : null}
                        <AvatarFallback className="text-xs">
                            {initials(name)}
                        </AvatarFallback>
                    </Avatar>
                    <span className="hidden text-sm font-medium sm:inline">
                        {name}
                    </span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-48">
                {profilePath ? (
                    <DropdownMenuItem asChild>
                        <Link to={profilePath}>
                            <User aria-hidden />
                            {t('dashboard.shell.profile')}
                        </Link>
                    </DropdownMenuItem>
                ) : null}
                <DropdownMenuItem onSelect={onLogout}>
                    <LogOut aria-hidden />
                    {t('dashboard.shell.logout')}
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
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
