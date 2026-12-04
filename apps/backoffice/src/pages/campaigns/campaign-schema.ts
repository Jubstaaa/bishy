import type { RefinementCtx } from 'zod'

import { zEmployeeCreateCommunicationCampaignModel } from '@bishy/api/schemas'

import { t } from '@/copy'

import { NOTIFICATION_CHANNEL } from './campaign-channels'

type ManualField = 'content' | 'templateConfigId' | 'title'

interface Message {
    content?: null | string
    parameters: { value: string }[]
    templateConfigId?: null | string
    templateId?: null | string
    title?: null | string
}

const MANUAL_SMS = ['content'] as const
const MANUAL_NOTIFICATION = ['content', 'templateConfigId', 'title'] as const

export const campaignSchema = zEmployeeCreateCommunicationCampaignModel
    .omit({ filter: true })
    .superRefine((campaign, context) => {
        if (campaign.channel === NOTIFICATION_CHANNEL)
            check(
                campaign.notification,
                'notification',
                MANUAL_NOTIFICATION,
                context
            )
        else check(campaign.sms, 'sms', MANUAL_SMS, context)
    })

function check(
    message: Message | null | undefined,
    group: string,
    manual: readonly ManualField[],
    context: RefinementCtx
) {
    const missing = (field: string) => {
        context.addIssue({
            code: 'custom',
            message: t('backoffice.campaigns.create.required'),
            path: [group, field],
        })
    }
    if (message?.templateId) {
        if (message.parameters.some(parameter => parameter.value === ''))
            missing('parameters')
        return
    }
    const empty = manual.filter(field => !message?.[field]?.trim())
    if (empty.length > 0) missing('templateId')
    for (const field of empty) missing(field)
}
