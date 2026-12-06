import {
    Avatar,
    AvatarBadge,
    AvatarFallback,
    AvatarImage,
} from '@bishy/ui/components/avatar'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@bishy/ui/components/dropdown-menu'
import { ImageUp, Pencil, Trash2 } from 'lucide-react'
import { useRef } from 'react'

import { t } from '../copy'
import { initials } from './initials'

const ACCEPTED_IMAGES = 'image/png,image/jpeg,image/webp'

export function AvatarMenu({
    imageUrl,
    name,
    onPick,
    onRemove,
}: {
    imageUrl: string | undefined
    name: string
    onPick: (file: File | undefined) => void
    onRemove: () => void
}) {
    const input = useRef<HTMLInputElement>(null)
    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger
                    aria-label={t('dashboard.profile.avatar.edit')}
                    className="relative rounded-full focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none">
                    <Avatar className="size-24">
                        {imageUrl ? (
                            <AvatarImage alt="" src={imageUrl} />
                        ) : null}
                        <AvatarFallback className="text-2xl">
                            {initials(name)}
                        </AvatarFallback>
                    </Avatar>
                    <AvatarBadge className="size-7 [&>svg]:size-3.5">
                        <Pencil aria-hidden />
                    </AvatarBadge>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                    <DropdownMenuItem onSelect={() => input.current?.click()}>
                        <ImageUp aria-hidden />
                        {imageUrl
                            ? t('dashboard.profile.avatar.change')
                            : t('dashboard.profile.avatar.upload')}
                    </DropdownMenuItem>
                    {imageUrl ? (
                        <DropdownMenuItem
                            onSelect={onRemove}
                            variant="destructive">
                            <Trash2 aria-hidden />
                            {t('dashboard.profile.avatar.remove')}
                        </DropdownMenuItem>
                    ) : null}
                </DropdownMenuContent>
            </DropdownMenu>
            <input
                accept={ACCEPTED_IMAGES}
                aria-label={t('dashboard.profile.avatar.title')}
                className="sr-only"
                onChange={event => {
                    onPick(event.target.files?.[0])
                    event.target.value = ''
                }}
                ref={input}
                tabIndex={-1}
                type="file"
            />
        </>
    )
}
