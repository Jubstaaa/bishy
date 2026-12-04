import type { EmployeeGetCommunicationCampaignsViewModel } from '@bishy/api'

import {
    dateRangeColumns,
    formatDateTime,
    ResourceListPage,
    StatusChip,
    statusFilter,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import { resources } from '@/resources'

import { CAMPAIGN_CHANNELS } from './campaign-channels'

type Campaign = EmployeeGetCommunicationCampaignsViewModel

const column = createColumnHelper<Campaign>()

const columns = [
    column.accessor('title', {
        header: t('backoffice.campaigns.columns.title'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.campaigns.filters.title'),
            },
        },
    }),
    column.accessor('channel', {
        cell: info =>
            CAMPAIGN_CHANNELS.find(option => option.value === info.getValue())
                ?.label,
        header: t('backoffice.campaigns.columns.channel'),
        meta: {
            filter: {
                kind: 'select',
                label: t('backoffice.campaigns.filters.channel'),
                options: CAMPAIGN_CHANNELS,
            },
        },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.campaigns.columns.createDate'),
    }),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        header: t('backoffice.campaigns.columns.status'),
        meta: {
            filter: statusFilter(t('backoffice.campaigns.filters.status')),
        },
    }),
    ...dateRangeColumns<Campaign>({
        from: t('dashboard.table.dateFrom'),
        to: t('dashboard.table.dateTo'),
    }),
]

export function CampaignList() {
    return (
        <ResourceListPage<Campaign>
            basePath="/communication-campaigns"
            columns={columns}
            creatable
            list={resources.communicationCampaigns.list}
            resource="communicationCampaigns"
            title={t('backoffice.campaigns.title')}
        />
    )
}
