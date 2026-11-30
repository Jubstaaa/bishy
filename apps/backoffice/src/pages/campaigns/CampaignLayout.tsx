import type { EmployeeGetCommunicationCampaignByIdViewModel } from '@bishy/api'

import { LinkButton, PageHeader, TabNav } from '@bishy/dashboard'
import { useOne } from '@refinedev/core'
import { Outlet, useOutletContext, useParams } from 'react-router'

import { t } from '@/copy'

type Campaign = EmployeeGetCommunicationCampaignByIdViewModel

export function CampaignLayout() {
    const { id = '' } = useParams()
    const { query } = useOne<Campaign>({
        id,
        resource: 'communicationCampaigns',
    })
    const campaign = query.data?.data
    if (query.isError)
        return (
            <PageHeader
                description={query.error.message}
                title={t('dashboard.table.error')}
            />
        )
    if (!campaign)
        return (
            <div aria-busy="true">
                <PageHeader title={t('backoffice.campaigns.show.title')} />
            </div>
        )
    return (
        <div className="flex flex-col gap-6">
            <PageHeader
                actions={
                    <LinkButton to="/communication-campaigns">
                        {t('dashboard.record.back')}
                    </LinkButton>
                }
                title={campaign.title}
            />
            <TabNav
                items={[
                    {
                        end: true,
                        label: t('backoffice.campaigns.show.general'),
                        to: `/communication-campaigns/show/${id}`,
                    },
                    {
                        label: t('backoffice.campaigns.show.list'),
                        to: `/communication-campaigns/show/${id}/list`,
                    },
                ]}
                label={t('backoffice.campaigns.show.tabsLabel')}
            />
            <Outlet context={campaign} />
        </div>
    )
}

export function useCampaign(): Campaign {
    return useOutletContext<Campaign>()
}
