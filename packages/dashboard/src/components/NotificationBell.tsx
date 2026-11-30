import {
    type CommonGetNotificationsViewModel,
    commonNotificationGetNotificationsOptions,
    commonNotificationGetNotificationsQueryKey,
    commonNotificationGetUnreadNotificationCountOptions,
    commonNotificationGetUnreadNotificationCountQueryKey,
    commonNotificationUpdateNotificationsAsReadMutation,
} from '@bishy/api'
import { Dropdown } from '@bishy/ui/kit'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Bell01 } from '@untitledui/icons'
import { Button as AriaButton } from 'react-aria-components'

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
        <Dropdown.Root>
            <AriaButton
                aria-label={t('dashboard.notifications.bell', {
                    count: String(unread),
                })}
                className="relative flex size-10 cursor-pointer items-center justify-center rounded-lg text-fg-quaternary outline-focus-ring hover:bg-primary_hover hover:text-fg-quaternary_hover focus-visible:outline-2 focus-visible:outline-offset-2">
                <Bell01 aria-hidden="true" className="size-5" />
                {unread > 0 ? (
                    <span
                        aria-hidden="true"
                        className="absolute top-0.5 right-0.5 grid min-w-4 place-items-center rounded-full bg-brand-solid px-1 text-[10px] leading-4 font-semibold text-white">
                        {Math.min(unread, MAX_SHOWN_COUNT)}
                    </span>
                ) : null}
            </AriaButton>
            <Dropdown.Popover className="w-80" placement="bottom end">
                <p className="px-4 pt-3 pb-1 text-sm font-semibold text-ui-primary">
                    {t('dashboard.notifications.title')}
                </p>
                {latest.isError ? (
                    <p
                        className="px-4 py-3 text-sm text-error-primary"
                        role="alert">
                        {t('dashboard.notifications.error')}
                    </p>
                ) : null}
                {!latest.isError && items.length === 0 ? (
                    <p className="px-4 py-3 text-sm text-tertiary">
                        {t('dashboard.notifications.empty')}
                    </p>
                ) : null}
                <Dropdown.Menu
                    onAction={key => {
                        const item = items.find(entry => entry.id === key)
                        if (item && !item.isRead) {
                            markRead.mutate({ body: [item.id] })
                        }
                    }}>
                    {items.map(item => (
                        <NotificationItem item={item} key={item.id} />
                    ))}
                    {allPath ? (
                        <Dropdown.Item
                            href={allPath}
                            id="all"
                            label={t('dashboard.notifications.all')}
                        />
                    ) : null}
                </Dropdown.Menu>
            </Dropdown.Popover>
        </Dropdown.Root>
    )
}

function NotificationItem({ item }: { item: CommonGetNotificationsViewModel }) {
    return (
        <Dropdown.Item id={item.id} textValue={item.title}>
            <span className="flex flex-col items-start gap-0.5 whitespace-normal">
                <span className="flex w-full items-center gap-2 font-medium text-ui-primary">
                    {item.isRead ? null : (
                        <span
                            aria-label={t('dashboard.notifications.unread')}
                            className="size-2 shrink-0 rounded-full bg-brand-solid"
                            role="img"
                        />
                    )}
                    <span className="truncate">{item.title}</span>
                </span>
                <span className="line-clamp-2 text-xs font-normal text-tertiary">
                    {item.content}
                </span>
                <span className="text-xs font-normal text-tertiary">
                    {formatDateTime(item.date)}
                </span>
            </span>
        </Dropdown.Item>
    )
}
