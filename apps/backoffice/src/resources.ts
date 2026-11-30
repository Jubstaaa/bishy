import {
    employeeAccountGetAccountById,
    employeeAccountGetAccounts,
    employeeCallRequestCallRequests,
    employeeCallRequestGetCallRequestById,
    employeeCallRequestGetCallRequests,
    employeeContactGetContactById,
    employeeContactGetContacts,
    employeeCurrencyGetCurrencies,
    employeeCustomerGetCustomerById,
    employeeCustomerGetCustomers,
    employeeCustomerUpdateCustomer,
    employeeFaqCreateFaq,
    employeeFaqDeleteFaq,
    employeeFaqGetFaqById,
    employeeFaqGetFaqs,
    employeeFaqUpdateFaq,
    employeeFeedbackDeleteFeedback,
    employeeFeedbackGetFeedbackById,
    employeeFeedbackGetFeedbacks,
    employeeFeedbackTemplateCreateFeedbackTemplate,
    employeeFeedbackTemplateDeleteFeedbackTemplate,
    employeeFeedbackTemplateGetFeedbackTemplateById,
    employeeFeedbackTemplateGetFeedbackTemplates,
    employeeFeedbackTemplateUpdateFeedbackTemplate,
    employeeFeedbackUpdateFeedback,
    employeeReferenceCodeCreateReferenceCode,
    employeeReferenceCodeDeleteReferenceCode,
    employeeReferenceCodeGetReferenceCodeById,
    employeeReferenceCodeGetReferenceCodes,
    employeeReferenceCodeUpdateReferenceCode,
    employeeSmsTemplateCreateSmsTemplate,
    employeeSmsTemplateDeleteSmsTemplate,
    employeeSmsTemplateGetSmsTemplateById,
    employeeSmsTemplateGetSmsTemplates,
    employeeSmsTemplateUpdateSmsTemplate,
    employeeVposApplyGetVposApplies,
    employeeVposApplyGetVposApplyById,
} from '@bishy/api'
import { defineResources } from '@bishy/dashboard'

const CREATED_FIRST = { createDate: 'CreateDate' }

export const resources = defineResources({
    accounts: {
        list: {
            call: employeeAccountGetAccounts,
            filters: { iban: 'IbanQuery', status: 'Status' },
            sorts: CREATED_FIRST,
        },
        one: employeeAccountGetAccountById,
        permissions: {
            list: 'DisplayAccount',
            show: 'DisplayAccountDetail',
        },
    },
    callRequests: {
        list: {
            call: employeeCallRequestGetCallRequests,
            filters: {
                callRequestStatus: 'CallRequestStatus',
                name: 'FullNameQuery',
                phone: 'PhoneQuery',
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
                name: 'FullNameQuery',
                subject: 'SubjectQuery',
            },
            sorts: CREATED_FIRST,
        },
        one: employeeContactGetContactById,
        permissions: {
            list: 'DisplayContact',
            show: 'DisplayContactDetail',
        },
    },
    currencies: {
        list: { call: employeeCurrencyGetCurrencies },
        permissions: { list: 'DisplayCurrency' },
    },
    customers: {
        list: {
            call: employeeCustomerGetCustomers,
            filters: {
                email: 'EmailQuery',
                name: 'FullNameQuery',
                phone: 'PhoneQuery',
                status: 'Status',
            },
            sorts: CREATED_FIRST,
        },
        one: employeeCustomerGetCustomerById,
        permissions: {
            edit: 'UpdateCustomer',
            list: 'DisplayCustomer',
            show: 'DisplayCustomerDetail',
        },
        update: employeeCustomerUpdateCustomer,
    },
    dashboard: { permissions: { list: 'DisplayDashboardReports' } },
    faqs: {
        create: employeeFaqCreateFaq,
        list: {
            call: employeeFaqGetFaqs,
            filters: {
                platformType: 'PlatformType',
                question: 'QuestionQuery',
                status: 'Status',
            },
            sorts: CREATED_FIRST,
        },
        one: employeeFaqGetFaqById,
        permissions: {
            create: 'CreateFaq',
            delete: 'DeleteFaq',
            edit: 'UpdateFaq',
            list: 'DisplayFaq',
            show: 'DisplayFaqDetail',
        },
        remove: employeeFaqDeleteFaq,
        update: employeeFaqUpdateFaq,
    },
    feedbacks: {
        list: {
            call: employeeFeedbackGetFeedbacks,
            filters: {
                accountCode: 'AccountCodeQuery',
                customer: 'FullNameQuery',
                feedbackStatus: 'FeedbackStatus',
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
    feedbackTemplates: {
        create: employeeFeedbackTemplateCreateFeedbackTemplate,
        list: {
            call: employeeFeedbackTemplateGetFeedbackTemplates,
            filters: {
                message: 'MessageQuery',
                status: 'Status',
                title: 'TitleQuery',
                type: 'Type',
            },
            sorts: CREATED_FIRST,
        },
        one: employeeFeedbackTemplateGetFeedbackTemplateById,
        permissions: {
            create: 'CreateFeedbackTemplate',
            delete: 'DeleteFeedbackTemplate',
            edit: 'UpdateFeedbackTemplate',
            list: 'DisplayFeedbackTemplate',
            show: 'DisplayFeedbackTemplateDetail',
        },
        remove: employeeFeedbackTemplateDeleteFeedbackTemplate,
        update: employeeFeedbackTemplateUpdateFeedbackTemplate,
    },
    referenceCodes: {
        create: employeeReferenceCodeCreateReferenceCode,
        list: {
            call: employeeReferenceCodeGetReferenceCodes,
            filters: { code: 'CodeQuery', status: 'Status' },
            sorts: CREATED_FIRST,
        },
        one: employeeReferenceCodeGetReferenceCodeById,
        permissions: {
            create: 'CreateReferenceCode',
            delete: 'DeleteReferenceCode',
            edit: 'UpdateReferenceCode',
            list: 'DisplayReferenceCode',
            show: 'DisplayReferenceCodeDetail',
        },
        remove: employeeReferenceCodeDeleteReferenceCode,
        update: employeeReferenceCodeUpdateReferenceCode,
    },
    smsTemplates: {
        create: employeeSmsTemplateCreateSmsTemplate,
        list: {
            call: employeeSmsTemplateGetSmsTemplates,
            filters: {
                content: 'SearchQuery',
                status: 'Status',
                userType: 'UserType',
            },
            sorts: CREATED_FIRST,
        },
        one: employeeSmsTemplateGetSmsTemplateById,
        permissions: {
            create: 'CreateSmsTemplate',
            delete: 'DeleteSmsTemplate',
            edit: 'UpdateSmsTemplate',
            list: 'DisplaySmsTemplate',
            show: 'DisplaySmsTemplateDetail',
        },
        remove: employeeSmsTemplateDeleteSmsTemplate,
        update: employeeSmsTemplateUpdateSmsTemplate,
    },
    vposApplies: {
        list: {
            call: employeeVposApplyGetVposApplies,
            filters: { company: 'CompanyNameQuery', name: 'FullNameQuery' },
            sorts: CREATED_FIRST,
        },
        one: employeeVposApplyGetVposApplyById,
        permissions: {
            list: 'DisplayVposApply',
            show: 'DisplayVposApplyDetail',
        },
    },
})
