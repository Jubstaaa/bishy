import { t } from '@/copy'

export const SMS_CHANNEL = 0
export const NOTIFICATION_CHANNEL = 1

export const CAMPAIGN_CHANNELS = [
    { label: t('backoffice.campaigns.channels.sms'), value: SMS_CHANNEL },
    {
        label: t('backoffice.campaigns.channels.notification'),
        value: NOTIFICATION_CHANNEL,
    },
]
