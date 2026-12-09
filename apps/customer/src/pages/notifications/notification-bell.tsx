import { commonNotificationGetUnreadNotificationCountOptions } from '@bishy/api/shell'
import { useQuery } from '@tanstack/react-query'
import { Bell } from 'lucide-react'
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
            className="relative ml-auto flex size-10 items-center justify-center rounded-lg text-muted-foreground outline-ring hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2"
            to="/notifications">
            <Bell aria-hidden="true" className="size-5" />
            {unread > 0 ? (
                <span
                    aria-hidden="true"
                    className="absolute -top-0.5 -right-0.5 grid min-w-4 place-items-center rounded-full bg-primary px-1 text-[10px] leading-4 font-semibold text-primary-foreground ring-2 ring-white">
                    {unread}
                </span>
            ) : null}
        </Link>
    )
}
