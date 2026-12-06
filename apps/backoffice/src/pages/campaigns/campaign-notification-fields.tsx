import type { Control } from 'react-hook-form'
import type { UseFormSetValue } from 'react-hook-form'
import type { z } from 'zod'

import {
    employeeNotificationTemplateConfigGetNotificationTemplateConfigsOptions,
    employeeNotificationTemplateGetNotificationTemplatesWithParametersOptions,
    EntityPlatformType,
    NotificationType,
    UserType,
} from '@bishy/api'
import {
    ModeTabs,
    SelectFormField,
    TemplateFields,
    TextFormField,
} from '@bishy/dashboard'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'

import { t } from '@/copy'
import { NOTIFICATION_TYPES, PLATFORM_TYPES } from '@/enum-options'

import type { campaignSchema } from './campaign-schema'

import { MESSAGE_MODES, type MessageMode } from './message-modes'

type Values = z.infer<typeof campaignSchema>

export function CampaignNotificationFields({
    control,
    setValue,
}: {
    control: Control<Values>
    setValue: UseFormSetValue<Values>
}) {
    const [mode, setMode] = useState<MessageMode>('template')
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
        <ModeTabs
            label={t('backoffice.campaigns.create.tabs')}
            onChange={next => {
                setMode(next)
                setValue('notification', {
                    parameters: [],
                    platformType: EntityPlatformType.ALL,
                    type: NotificationType.NONE,
                    userType: UserType.CUSTOMER,
                })
            }}
            options={MESSAGE_MODES}
            value={mode}>
            {mode === 'template' ? (
                <TemplateFields
                    control={control}
                    label={t('backoffice.campaigns.create.template')}
                    prefix="notification."
                    templates={templates}
                />
            ) : (
                <>
                    <TextFormField
                        control={control}
                        label={t(
                            'backoffice.campaigns.create.notificationTitle'
                        )}
                        name="notification.title"
                    />
                    <TextFormField
                        control={control}
                        label={t(
                            'backoffice.campaigns.create.notificationContent'
                        )}
                        multiline
                        name="notification.content"
                    />
                    <SelectFormField
                        control={control}
                        label={t('backoffice.campaigns.create.templateConfig')}
                        name="notification.templateConfigId"
                        options={configs}
                    />
                    <SelectFormField
                        control={control}
                        label={t('backoffice.campaigns.create.platformType')}
                        name="notification.platformType"
                        options={PLATFORM_TYPES}
                    />
                    <SelectFormField
                        control={control}
                        label={t('backoffice.campaigns.create.type')}
                        name="notification.type"
                        options={NOTIFICATION_TYPES}
                    />
                </>
            )}
        </ModeTabs>
    )
}
