import {
    type CommonGetNotificationsViewModel,
    commonNotificationGetNotificationsOptions,
    commonNotificationGetNotificationsQueryKey,
    commonNotificationGetUnreadNotificationCountOptions,
    commonNotificationGetUnreadNotificationCountQueryKey,
    commonNotificationUpdateNotificationsAsReadMutation,
} from '@bishy/api/shell'
import { Button } from '@bishy/ui/components/button'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@bishy/ui/components/dropdown-menu'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Bell } from 'lucide-react'
import { Link } from 'react-router'

import { t } from '../copy'
import { formatDateTime } from '../format'

const LATEST_COUNT = 8
const POLL_MS = 60_000
const MAX_SHOWN_COUNT = 99

export function NotificationBell({
    allPath,
}: {
    allPath?: string | undefined
}) {
    const queryClient = useQueryClient()
    const { data: unread = 0 } = useQuery({
        ...commonNotificationGetUnreadNotificationCountOptions(),
        refetchInterval: POLL_MS,
    })
    const latest = useQuery(
        commonNotificationGetNotificationsOptions({
            query: { IsDescending: true, PageIndex: 1, PageSize: LATEST_COUNT },
        })
    )
    const markRead = useMutation({
        ...commonNotificationUpdateNotificationsAsReadMutation(),
        onSuccess: async () => {
            await Promise.all([
                queryClient.invalidateQueries({
                    queryKey: commonNotificationGetNotificationsQueryKey(),
                }),
                queryClient.invalidateQueries({
                    queryKey:
                        commonNotificationGetUnreadNotificationCountQueryKey(),
                }),
            ])
        },
    })
    const items = latest.data?.items ?? []
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    aria-label={t('dashboard.notifications.bell', {
                        count: String(unread),
                    })}
                    className="relative"
                    size="icon"
                    type="button"
                    variant="ghost">
                    <Bell aria-hidden className="size-5" />
                    {unread > 0 ? (
                        <span
                            aria-hidden="true"
                            className="absolute top-0.5 right-0.5 grid min-w-4 place-items-center rounded-full bg-primary px-1 text-[10px] leading-4 font-semibold text-primary-foreground">
                            {Math.min(unread, MAX_SHOWN_COUNT)}
                        </span>
                    ) : null}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
                <DropdownMenuLabel>
                    {t('dashboard.notifications.title')}
                </DropdownMenuLabel>
                {latest.isError ? (
                    <p
                        className="px-2 py-1.5 text-sm text-destructive"
                        role="alert">
                        {t('dashboard.notifications.error')}
                    </p>
                ) : null}
                {!latest.isError && items.length === 0 ? (
                    <p className="px-2 py-1.5 text-sm text-muted-foreground">
                        {t('dashboard.notifications.empty')}
                    </p>
                ) : null}
                {items.map(item => (
                    <NotificationItem
                        item={item}
                        key={item.id}
                        onSelect={() => {
                            if (!item.isRead)
                                markRead.mutate({ body: [item.id] })
                        }}
                    />
                ))}
                {allPath ? (
                    <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild>
                            <Link to={allPath}>
                                {t('dashboard.notifications.all')}
                            </Link>
                        </DropdownMenuItem>
                    </>
                ) : null}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

function NotificationItem({
    item,
    onSelect,
}: {
    item: CommonGetNotificationsViewModel
    onSelect: () => void
}) {
    return (
        <DropdownMenuItem onSelect={onSelect} textValue={item.title}>
            <span className="flex flex-col items-start gap-0.5 whitespace-normal">
                <span className="flex w-full items-center gap-2 font-medium ">
                    {item.isRead ? null : (
                        <span
                            aria-label={t('dashboard.notifications.unread')}
                            className="size-2 shrink-0 rounded-full bg-primary"
                            role="img"
                        />
                    )}
                    <span className="truncate">{item.title}</span>
                </span>
                <span className="line-clamp-2 text-xs font-normal text-muted-foreground">
                    {item.content}
                </span>
                <span className="text-xs font-normal text-muted-foreground">
                    {formatDateTime(item.date)}
                </span>
            </span>
        </DropdownMenuItem>
    )
}
