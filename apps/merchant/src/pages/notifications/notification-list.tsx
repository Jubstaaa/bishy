import type { CommonGetNotificationsViewModel } from '@bishy/api'

import {
    ConfirmDialog,
    DataTable,
    dateRangeColumns,
    formatDateTime,
    PageHeader,
    PendingButton,
    StatusBadge,
    useDataTable,
} from '@bishy/dashboard'
import { Button } from '@bishy/ui/components/button'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import { useNotificationActions } from '@/pages/notifications/use-notification-actions'

type Notification = CommonGetNotificationsViewModel

const column = createColumnHelper<Notification>()

const columns = [
    column.accessor('title', {
        enableSorting: false,
        header: t('merchant.notifications.columns.title'),
        meta: {
            filter: {
                kind: 'text',
                label: t('merchant.notifications.filters.title'),
            },
        },
    }),
    column.accessor('content', {
        cell: info => (
            <span className="whitespace-normal">{info.getValue()}</span>
        ),
        enableSorting: false,
        header: t('merchant.notifications.columns.content'),
        meta: {
            filter: {
                kind: 'text',
                label: t('merchant.notifications.filters.content'),
            },
        },
    }),
    column.accessor('isRead', {
        cell: info => (
            <StatusBadge tone={info.getValue() ? 'neutral' : 'info'}>
                {t(
                    info.getValue()
                        ? 'merchant.notifications.state.read'
                        : 'merchant.notifications.state.unread'
                )}
            </StatusBadge>
        ),
        header: t('merchant.notifications.columns.state'),
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('merchant.notifications.columns.createDate'),
    }),
    ...dateRangeColumns<Notification>({
        from: t('dashboard.table.dateFrom'),
        to: t('dashboard.table.dateTo'),
    }),
    column.display({
        cell: ({ row }) => <RowActions notification={row.original} />,
        enableSorting: false,
        header: t('merchant.notifications.columns.actions'),
        id: 'actions',
    }),
]

export function NotificationList() {
    const actions = useNotificationActions()
    const tableProps = useDataTable<Notification>({
        columns,
        resource: 'notifications',
    })
    const unreadOnPage = tableProps.table
        .getRowModel()
        .rows.filter(({ original }) => !original.isRead)
        .map(({ original }) => original.id)
    return (
        <div className="flex flex-col gap-6">
            <PageHeader
                actions={
                    <>
                        <PendingButton
                            color="secondary"
                            disabled={unreadOnPage.length === 0}
                            isPending={actions.isPending}
                            onClick={() => {
                                actions.markRead(unreadOnPage)
                            }}>
                            {t('merchant.notifications.actions.markPageRead')}
                        </PendingButton>
                        <ConfirmDialog
                            confirmLabel={t(
                                'merchant.notifications.actions.deleteAll'
                            )}
                            description={t(
                                'merchant.notifications.deleteAll.description'
                            )}
                            onConfirm={actions.removeAll}
                            title={t('merchant.notifications.deleteAll.title')}>
                            <Button
                                disabled={tableProps.total === 0}
                                type="button"
                                variant="destructive">
                                {t('merchant.notifications.actions.deleteAll')}
                            </Button>
                        </ConfirmDialog>
                    </>
                }
                title={t('merchant.notifications.title')}
            />
            <DataTable
                {...tableProps}
                label={t('merchant.notifications.title')}
            />
        </div>
    )
}

function RowActions({ notification }: { notification: Notification }) {
    const actions = useNotificationActions()
    return (
        <div className="flex gap-2">
            {notification.isRead ? null : (
                <Button
                    onClick={() => {
                        actions.markRead([notification.id])
                    }}
                    type="button"
                    variant="ghost">
                    {t('merchant.notifications.actions.markRead')}
                </Button>
            )}
            <ConfirmDialog
                onConfirm={() => {
                    actions.remove(notification.id)
                }}>
                <Button type="button" variant="destructive">
                    {t('merchant.notifications.actions.delete')}
                </Button>
            </ConfirmDialog>
        </div>
    )
}
