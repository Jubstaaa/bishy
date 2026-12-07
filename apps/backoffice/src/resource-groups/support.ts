import {
    employeeCallRequestCallRequests,
    employeeCallRequestGetCallRequestById,
    employeeCallRequestGetCallRequests,
    employeeContactGetContactById,
    employeeContactGetContacts,
    employeeFeedbackDeleteFeedback,
    employeeFeedbackGetFeedbackById,
    employeeFeedbackGetFeedbacks,
    employeeFeedbackUpdateFeedback,
    employeeNotificationGetNotificationRequests,
    employeeVposApplyGetVposApplies,
    employeeVposApplyGetVposApplyById,
} from '@bishy/api'
import { defineResources } from '@bishy/dashboard'

import { CREATED_FIRST } from '@/resource-groups/created-first'

export const supportResources = defineResources({
    callRequests: {
        list: {
            call: employeeCallRequestGetCallRequests,
            filters: {
                callRequestStatus: 'CallRequestStatus',
                from: 'StartCreateDate',
                name: 'FullNameQuery',
                phone: 'PhoneQuery',
                to: 'EndCreateDate',
                updatedFrom: 'StartUpdateDate',
                updatedTo: 'EndUpdateDate',
            },
            sorts: CREATED_FIRST,
        },
        one: employeeCallRequestGetCallRequestById,
        permissions: {
            edit: 'UpdateCallRequest',
            list: 'DisplayCallRequest',
            show: 'DisplayCallRequestDetail',
        },
        update: employeeCallRequestCallRequests,
    },
    contacts: {
        list: {
            call: employeeContactGetContacts,
            filters: {
                email: 'EmailQuery',
                from: 'StartDate',
                message: 'MessageQuery',
                name: 'FullNameQuery',
                phone: 'PhoneQuery',
                subject: 'SubjectQuery',
                to: 'EndDate',
            },
            sorts: CREATED_FIRST,
        },
        one: employeeContactGetContactById,
        permissions: {
            list: 'DisplayContact',
            show: 'DisplayContactDetail',
        },
    },
    feedbacks: {
        list: {
            call: employeeFeedbackGetFeedbacks,
            filters: {
                accountCode: 'AccountCodeQuery',
                customer: 'FullNameQuery',
                customerId: 'CustomerId',
                feedbackStatus: 'FeedbackStatus',
                from: 'StartCreateDate',
                to: 'EndCreateDate',
                updatedFrom: 'StartUpdateDate',
                updatedTo: 'EndUpdateDate',
            },
            sorts: { date: 'CreateDate' },
        },
        one: employeeFeedbackGetFeedbackById,
        permissions: {
            delete: 'DeleteFeedback',
            edit: 'UpdateFeedback',
            list: 'DisplayFeedback',
            show: 'DisplayFeedbackDetail',
        },
        remove: employeeFeedbackDeleteFeedback,
        update: employeeFeedbackUpdateFeedback,
    },
    notificationRequests: {
        list: {
            call: employeeNotificationGetNotificationRequests,
            filters: {
                customer: 'FullNameQuery',
                from: 'StartDate',
                status: 'Status',
                to: 'EndDate',
            },
            sorts: CREATED_FIRST,
        },
        permissions: { list: 'DisplayNotificationRequest' },
    },
    vposApplies: {
        list: {
            call: employeeVposApplyGetVposApplies,
            filters: {
                company: 'CompanyNameQuery',
                from: 'StartDate',
                name: 'FullNameQuery',
                to: 'EndDate',
            },
            sorts: CREATED_FIRST,
        },
        one: employeeVposApplyGetVposApplyById,
        permissions: {
            list: 'DisplayVposApply',
            show: 'DisplayVposApplyDetail',
        },
    },
})
