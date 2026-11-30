import type { CommonGetNotificationsViewModel } from '@bishy/api'

import {
    ConfirmDialog,
    DataTable,
    formatDateTime,
    PageHeader,
    useDataTable,
} from '@bishy/dashboard'
import { Button, Chip } from '@heroui/react'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import { useNotificationActions } from '@/pages/notifications/useNotificationActions'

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
            <Chip
                color={info.getValue() ? 'default' : 'accent'}
                size="sm"
                variant="soft">
                {t(
                    info.getValue()
                        ? 'merchant.notifications.state.read'
                        : 'merchant.notifications.state.unread'
                )}
            </Chip>
        ),
        header: t('merchant.notifications.columns.state'),
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('merchant.notifications.columns.createDate'),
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
                        <Button
                            isDisabled={unreadOnPage.length === 0}
                            isPending={actions.isPending}
                            onPress={() => {
                                actions.markRead(unreadOnPage)
                            }}
                            variant="secondary">
                            {t('merchant.notifications.actions.markPageRead')}
                        </Button>
                        <ConfirmDialog
                            confirmLabel={t(
                                'merchant.notifications.actions.deleteAll'
                            )}
                            description={t(
                                'merchant.notifications.deleteAll.description'
                            )}
                            isPending={actions.isPending}
                            onConfirm={actions.removeAll}
                            title={t('merchant.notifications.deleteAll.title')}>
                            <Button
                                isDisabled={tableProps.total === 0}
                                variant="danger-soft">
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
                    onPress={() => {
                        actions.markRead([notification.id])
                    }}
                    size="sm"
                    variant="tertiary">
                    {t('merchant.notifications.actions.markRead')}
                </Button>
            )}
            <ConfirmDialog
                onConfirm={() => {
                    actions.remove(notification.id)
                }}>
                <Button size="sm" variant="danger-soft">
                    {t('merchant.notifications.actions.delete')}
                </Button>
            </ConfirmDialog>
        </div>
    )
}
