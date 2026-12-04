import { NotificationLogList } from '@/pages/reports/notification-log-list'
import { SmsLogList } from '@/pages/reports/sms-log-list'

import { NOTIFICATION_CHANNEL } from './campaign-channels'
import { useCampaign } from './use-campaign'

export function CampaignMessages() {
    const { channel, id } = useCampaign()
    const scope = { field: 'campaignId', value: id }
    return channel === NOTIFICATION_CHANNEL ? (
        <NotificationLogList
            embedded
            resource="campaignNotifications"
            scope={scope}
        />
    ) : (
        <SmsLogList embedded resource="campaignSms" scope={scope} />
    )
}
