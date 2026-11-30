import { commonNotificationGetUnreadNotificationCountOptions } from '@bishy/api'
import { useQuery } from '@tanstack/react-query'
import { Bell01 } from '@untitledui/icons'
import { Link } from 'react-router'

import { t } from '@/copy'

export function NotificationBell() {
    const { data: unread = 0 } = useQuery(
        commonNotificationGetUnreadNotificationCountOptions()
    )
    return (
        <Link
            aria-label={
                unread > 0
                    ? t('customer.notifications.bellUnread', {
                          count: String(unread),
                      })
                    : t('customer.notifications.title')
            }
            className="relative ml-auto flex size-10 items-center justify-center rounded-lg text-fg-quaternary outline-focus-ring hover:bg-primary_hover hover:text-fg-quaternary_hover focus-visible:outline-2 focus-visible:outline-offset-2"
            to="/notifications">
            <Bell01 aria-hidden="true" className="size-5" />
            {unread > 0 ? (
                <span
                    aria-hidden="true"
                    className="absolute -top-0.5 -right-0.5 grid min-w-4 place-items-center rounded-full bg-brand-solid px-1 text-[10px] leading-4 font-semibold text-white ring-2 ring-white dark:ring-gray-950">
                    {unread}
                </span>
            ) : null}
        </Link>
    )
}
