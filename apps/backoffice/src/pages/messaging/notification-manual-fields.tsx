import type { Control } from 'react-hook-form'
import type { z } from 'zod'

import { SelectFormField, TextFormField } from '@bishy/dashboard'

import type { notificationSchema } from '@/pages/messaging/message-schemas'

import { t } from '@/copy'
import { NOTIFICATION_TYPES, PLATFORM_TYPES } from '@/enum-options'

export function NotificationManualFields({
    configs,
    control,
}: {
    configs: { label: string; value: string }[]
    control: Control<z.infer<typeof notificationSchema>>
}) {
    return (
        <>
            <TextFormField
                control={control}
                label={t('backoffice.messaging.notification.titleField')}
                name="title"
            />
            <TextFormField
                control={control}
                label={t('backoffice.messaging.notification.content')}
                multiline
                name="content"
            />
            <SelectFormField
                control={control}
                label={t('backoffice.messaging.notification.templateConfig')}
                name="templateConfigId"
                options={configs}
            />
            <SelectFormField
                control={control}
                label={t('backoffice.messaging.notification.platformType')}
                name="platformType"
                options={PLATFORM_TYPES}
            />
            <SelectFormField
                control={control}
                label={t('backoffice.messaging.notification.type')}
                name="type"
                options={NOTIFICATION_TYPES}
            />
        </>
    )
}
