import type { CommonGetNotificationsViewModel } from '@bishy/api'

import { formatDateTime } from '@bishy/dashboard'
import { Button, ButtonUtility } from '@bishy/ui/kit'
import { Trash01 } from '@untitledui/icons'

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
        <li className="flex items-start gap-3 rounded-2xl bg-ui-primary p-4 ring-1 ring-ui-secondary">
            <div className="min-w-0 flex-1">
                <p className="font-medium">
                    {item.title}
                    {item.isRead ? null : (
                        <span className="ml-2 rounded-full bg-brand-solid px-2 py-0.5 text-xs text-white">
                            {t('customer.notifications.unread')}
                        </span>
                    )}
                </p>
                <p className="text-sm text-tertiary">{item.content}</p>
                <p className="mt-1 text-xs text-tertiary">
                    {formatDateTime(item.date)}
                </p>
            </div>
            {target ? (
                <Button
                    color="secondary"
                    href={target}
                    onClick={item.isRead ? undefined : onMarkRead}
                    size="sm">
                    {t('customer.notifications.open')}
                </Button>
            ) : null}
            {item.isRead ? null : (
                <Button color="secondary" onClick={onMarkRead} size="sm">
                    {t('customer.notifications.markRead')}
                </Button>
            )}
            <ButtonUtility
                color="tertiary"
                icon={Trash01}
                onClick={onRemove}
                tooltip={t('customer.notifications.delete')}
            />
        </li>
    )
}
