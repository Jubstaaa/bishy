import {
    employeeCommunicationCampaignCreateCommunicationCampaign,
    employeeCommunicationCampaignGetCommunicationCampaignById,
    employeeCommunicationCampaignGetCommunicationCampaigns,
    employeeCommunicationCampaignGetCommunicationCampaignsDownload,
    employeeNotificationGetNotifications,
    employeeSmsGetSms,
} from '@bishy/api'
import { defineResources } from '@bishy/dashboard'

import { CREATED_FIRST } from '@/resource-groups/created-first'
import {
    NOTIFICATION_FILTERS,
    SMS_FILTERS,
} from '@/resource-groups/message-filters'

export const campaignsResources = defineResources({
    campaignNotifications: {
        list: {
            call: employeeNotificationGetNotifications,
            filters: {
                ...NOTIFICATION_FILTERS,
                campaignId: 'CommunicationCampaignId',
            },
            sorts: { date: 'Date' },
        },
        permissions: { list: 'DisplayNotification' },
    },
    campaignSms: {
        list: {
            call: employeeSmsGetSms,
            filters: { ...SMS_FILTERS, campaignId: 'CommunicationCampaignId' },
            sorts: CREATED_FIRST,
        },
        permissions: { list: 'DisplaySms' },
    },
    communicationCampaigns: {
        create: employeeCommunicationCampaignCreateCommunicationCampaign,
        list: {
            call: employeeCommunicationCampaignGetCommunicationCampaigns,
            download: {
                call: employeeCommunicationCampaignGetCommunicationCampaignsDownload,
                fileName: 'CommunicationCampaigns.xlsx',
            },
            filters: {
                channel: 'Channel',
                from: 'StartDate',
                status: 'Status',
                title: 'TitleQuery',
                to: 'EndDate',
            },
            sorts: {
                channel: 'Channel',
                createDate: 'CreateDate',
                status: 'Status',
                title: 'Title',
            },
        },
        one: employeeCommunicationCampaignGetCommunicationCampaignById,
        permissions: {
            create: 'CreateCommunicationCampaign',
            list: 'DisplayCommunicationCampaign',
            show: 'DisplayCommunicationCampaignDetail',
        },
    },
})
