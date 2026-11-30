import type { RefinementCtx } from 'zod'

import {
    zEmployeeCreateNotificationModel,
    zEmployeeCreateSmsModel,
} from '@bishy/api/schemas'

import { t } from '@/copy'

interface Message {
    parameters: { value: string }[]
    templateId?: null | string
}

function check(
    message: Message,
    context: RefinementCtx,
    manual: Record<string, boolean>
) {
    if (message.templateId) {
        if (message.parameters.some(parameter => parameter.value === ''))
            missing(context, 'parameters')
        return
    }
    const empty = Object.keys(manual).filter(field => !manual[field])
    if (empty.length > 0) missing(context, 'templateId', ...empty)
}

function missing(context: RefinementCtx, ...path: string[]) {
    for (const field of path)
        context.addIssue({
            code: 'custom',
            message: t('backoffice.messaging.required'),
            path: [field],
        })
}

export const smsSchema = zEmployeeCreateSmsModel.superRefine((sms, context) => {
    check(sms, context, { content: Boolean(sms.content?.trim()) })
})

export const notificationSchema = zEmployeeCreateNotificationModel.superRefine(
    (notification, context) => {
        check(notification, context, {
            content: Boolean(notification.content?.trim()),
            templateConfigId: Boolean(notification.templateConfigId),
            title: Boolean(notification.title?.trim()),
        })
    }
)
