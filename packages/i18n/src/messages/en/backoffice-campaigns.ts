import type { backofficeCampaigns as source } from '../tr/backoffice-campaigns'
import type { Translated } from '../types'

export const backofficeCampaigns = {
    campaigns: {
        channels: { notification: 'Notification', sms: 'SMS' },
        columns: {
            channel: 'Channel',
            createDate: 'Date',
            status: 'Status',
            title: 'Title',
        },
        create: {
            audience: 'Recipients',
            audienceHint:
                'The campaign is sent to customers who match the report filter below.',
            channel: 'Channel',
            confirmDescription:
                'The campaign will be sent to {count, plural, one {{count} customer} other {{count} customers}}. This can’t be undone.',
            confirmLabel: 'Send',
            confirmTitle: 'Send campaign?',
            description: 'Description',
            notificationContent: 'Content',
            notificationTitle: 'Title',
            platformType: 'Platform',
            recipients:
                '{count, plural, one {{count} customer matches} other {{count} customers match}} this filter.',
            required: 'This field is required.',
            smsContent: 'Content',
            tabs: 'Message type',
            template: 'Template',
            templateConfig: 'Notification setting',
            title: 'New communication campaign',
            titleField: 'Title',
            type: 'Notification type',
        },
        filters: {
            channel: 'Channel',
            status: 'Status',
            title: 'Title',
        },
        filterSummary: {
            balanceMax: 'Max balance',
            balanceMin: 'Min balance',
            createFrom: 'Signed up from',
            createTo: 'Signed up to',
            currency: 'Currency',
            firstDeposit: 'First deposit',
            transactionFrom: 'Transactions from',
            transactionTo: 'Transactions to',
            transactionType: 'Transaction type',
        },
        show: {
            filter: 'Filter',
            general: 'General',
            list: 'List',
            tabsLabel: 'Campaign sections',
            title: 'Campaign',
        },
        title: 'Communication campaigns',
    },
} as const satisfies Translated<typeof source>
