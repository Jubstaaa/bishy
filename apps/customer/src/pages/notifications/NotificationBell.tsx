import { commonNotificationGetUnreadNotificationCountOptions } from '@bishy/api'
import { Button } from '@bishy/ui/components/button'
import { useQuery } from '@tanstack/react-query'
import { Bell } from 'lucide-react'
import { Link } from 'react-router'

import { t } from '@/copy'

export function NotificationBell() {
    const { data: unread = 0 } = useQuery(
        commonNotificationGetUnreadNotificationCountOptions()
    )
    return (
        <Button
            asChild
            className="relative ml-auto"
            size="icon"
            variant="ghost">
            <Link
                aria-label={
                    unread > 0
                        ? t('customer.notifications.bellUnread', {
                              count: String(unread),
                          })
                        : t('customer.notifications.title')
                }
                to="/notifications">
                <Bell aria-hidden="true" />
                {unread > 0 ? (
                    <span
                        aria-hidden="true"
                        className="absolute top-1 right-1 grid min-w-4 place-items-center rounded-full bg-primary px-1 text-[10px] leading-4 font-semibold text-primary-foreground">
                        {unread}
                    </span>
                ) : null}
            </Link>
        </Button>
    )
}
