import type { z } from 'zod'

import {
    employeeNotificationTemplateConfigGetNotificationTemplateConfigsOptions,
    employeeNotificationTemplateGetNotificationTemplatesWithParametersOptions,
    EntityPlatformType,
    NotificationType,
    UserType,
} from '@bishy/api'
import { FormPage, ModeTabs, TemplateFields } from '@bishy/dashboard'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'

import { t } from '@/copy'
import { useCustomer } from '@/pages/customers/use-customer'
import { useCustomerCreateForm } from '@/pages/customers/use-customer-create-form'
import { notificationSchema } from '@/pages/messaging/message-schemas'
import { NotificationManualFields } from '@/pages/messaging/notification-manual-fields'

type Mode = 'manual' | 'template'
type Values = z.infer<typeof notificationSchema>

const MODES: { label: string; value: Mode }[] = [
    { label: t('backoffice.messaging.tabs.template'), value: 'template' },
    { label: t('backoffice.messaging.tabs.manual'), value: 'manual' },
]

export function NotificationCreate() {
    const { id, userId } = useCustomer()
    const [mode, setMode] = useState<Mode>('template')
    const { control, isPending, onSubmit, setValue } =
        useCustomerCreateForm<Values>({
            defaultValues: {
                parameters: [],
                platformType: EntityPlatformType.ALL,
                type: NotificationType.NONE,
                userId,
                userType: UserType.CUSTOMER,
            },
            resource: 'customerNotifications',
            schema: notificationSchema,
            tab: `/customers/show/${id}/notifications`,
        })
    const templateQuery = useQuery(
        employeeNotificationTemplateGetNotificationTemplatesWithParametersOptions(
            { query: { PageSize: 100, UserType: 0 } }
        )
    )
    const configQuery = useQuery(
        employeeNotificationTemplateConfigGetNotificationTemplateConfigsOptions(
            { query: { PageSize: 100, Status: 0 } }
        )
    )
    const templates = (templateQuery.data?.items ?? []).map(template => ({
        id: template.id,
        label: template.title,
        parameters: template.parameters,
    }))
    const configs = (configQuery.data?.items ?? []).map(config => ({
        label: config.title,
        value: config.id,
    }))
    return (
        <FormPage
            confirmation={{
                confirmLabel: t(
                    'backoffice.messaging.notification.confirmLabel'
                ),
                description: t(
                    'backoffice.messaging.notification.confirmDescription'
                ),
                title: t('backoffice.messaging.notification.confirmTitle'),
            }}
            isLoading={false}
            isPending={isPending}
            onSubmit={onSubmit}
            title={t('backoffice.messaging.notification.title')}>
            <ModeTabs
                label={t('backoffice.messaging.notification.title')}
                onChange={next => {
                    setMode(next)
                    setValue('templateId', undefined)
                    setValue('parameters', [])
                    setValue('title', undefined)
                    setValue('content', undefined)
                    setValue('templateConfigId', undefined)
                }}
                options={MODES}
                value={mode}>
                {mode === 'template' ? (
                    <TemplateFields
                        control={control}
                        label={t('backoffice.messaging.template')}
                        templates={templates}
                    />
                ) : (
                    <NotificationManualFields
                        configs={configs}
                        control={control}
                    />
                )}
            </ModeTabs>
        </FormPage>
    )
}
