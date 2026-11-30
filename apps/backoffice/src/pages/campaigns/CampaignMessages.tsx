import { NotificationLogList } from '@/pages/reports/NotificationLogList'
import { SmsLogList } from '@/pages/reports/SmsLogList'

import { NOTIFICATION_CHANNEL } from './campaignChannels'
import { useCampaign } from './useCampaign'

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
