import { DescriptionList, formatDateTime, StatusChip } from '@bishy/dashboard'

import { t } from '@/copy'

import { CAMPAIGN_CHANNELS } from './campaign-channels'
import { campaignFilterItems } from './campaign-filter-items'
import { useCampaign } from './use-campaign'

export function CampaignGeneral() {
    const campaign = useCampaign()
    return (
        <div className="flex flex-col gap-6">
            <DescriptionList
                items={[
                    {
                        label: t('backoffice.campaigns.columns.title'),
                        value: campaign.title,
                    },
                    {
                        label: t('backoffice.campaigns.create.description'),
                        value: campaign.description,
                    },
                    {
                        label: t('backoffice.campaigns.columns.channel'),
                        value: CAMPAIGN_CHANNELS.find(
                            option => option.value === campaign.channel
                        )?.label,
                    },
                    {
                        label: t('backoffice.campaigns.columns.createDate'),
                        value: formatDateTime(campaign.createDate),
                    },
                    {
                        label: t('backoffice.campaigns.columns.status'),
                        value: <StatusChip status={campaign.status} />,
                    },
                ]}
            />
            <h2 className="text-lg font-semibold">
                {t('backoffice.campaigns.show.filter')}
            </h2>
            <DescriptionList items={campaignFilterItems(campaign.filter)} />
        </div>
    )
}
