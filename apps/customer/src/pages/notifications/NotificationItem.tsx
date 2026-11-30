import type { CommonGetNotificationsViewModel } from '@bishy/api'

import { formatDateTime } from '@bishy/dashboard'
import { Button } from '@bishy/ui/components/button'
import { Trash2 } from 'lucide-react'
import { Link } from 'react-router'

import { t } from '@/copy'
import { notificationTarget } from '@/pages/notifications/notificationTarget'

export function NotificationItem({
    item,
    onMarkRead,
    onRemove,
}: {
    item: CommonGetNotificationsViewModel
    onMarkRead: () => void
    onRemove: () => void
}) {
    const target = notificationTarget(item)
    return (
        <li className="flex items-start gap-3 rounded-2xl bg-surface p-4 ring-1 ring-foreground/10">
            <div className="min-w-0 flex-1">
                <p className="font-medium">
                    {item.title}
                    {item.isRead ? null : (
                        <span className="ml-2 rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">
                            {t('customer.notifications.unread')}
                        </span>
                    )}
                </p>
                <p className="text-sm text-muted-foreground">{item.content}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                    {formatDateTime(item.date)}
                </p>
            </div>
            {target ? (
                <Button asChild size="sm" variant="outline">
                    <Link
                        onClick={item.isRead ? undefined : onMarkRead}
                        to={target}>
                        {t('customer.notifications.open')}
                    </Link>
                </Button>
            ) : null}
            {item.isRead ? null : (
                <Button onClick={onMarkRead} size="sm" variant="outline">
                    {t('customer.notifications.markRead')}
                </Button>
            )}
            <Button
                aria-label={t('customer.notifications.delete')}
                onClick={onRemove}
                size="icon-sm"
                variant="ghost">
                <Trash2 aria-hidden="true" />
            </Button>
        </li>
    )
}
