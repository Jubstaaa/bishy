import type { EmployeeGetCommunicationCampaignByIdViewModel } from '@bishy/api'

export const campaigns: EmployeeGetCommunicationCampaignByIdViewModel[] = [
    {
        channel: 0,
        createDate: '2026-06-10T09:00:00Z',
        description: 'Yaz fırsatı',
        filter: { isFirstDepositCompleted: true, minAccountBalance: 100 },
        id: 'ca000000-0000-4000-8000-000000000001',
        status: 0,
        title: 'Yaz kampanyası',
    },
    {
        channel: 1,
        createDate: '2026-06-12T09:00:00Z',
        description: null,
        filter: { startCreateDate: '2026-01-01T00:00:00.000Z' },
        id: 'ca000000-0000-4000-8000-000000000002',
        status: 0,
        title: 'Yeni üye bildirimi',
    },
]
