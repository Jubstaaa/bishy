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
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@bishy/ui/components/dropdown-menu'
import { LogOut } from 'lucide-react'

import { t } from '../copy'

export interface UserIdentity {
    avatar?: string
    name: string
}

export function UserMenu({
    identity,
    onLogout,
}: {
    identity: undefined | UserIdentity
    onLogout: () => void
}) {
    const name = identity?.name ?? ''
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    aria-label={t('dashboard.shell.userMenu')}
                    className="gap-2 rounded-full px-1 sm:pr-3"
                    variant="ghost">
                    <Avatar size="sm">
                        {identity?.avatar ? (
                            <AvatarImage alt={name} src={identity.avatar} />
                        ) : null}
                        <AvatarFallback>{initials(name)}</AvatarFallback>
                    </Avatar>
                    <span className="hidden text-sm font-medium sm:inline">
                        {name}
                    </span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-48">
                <DropdownMenuLabel className="truncate">
                    {name}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={onLogout}>
                    <LogOut />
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
