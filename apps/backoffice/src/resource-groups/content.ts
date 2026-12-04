import {
    employeeFaqCreateFaq,
    employeeFaqDeleteFaq,
    employeeFaqGetFaqById,
    employeeFaqGetFaqs,
    employeeFaqUpdateFaq,
    employeeFeedbackTemplateCreateFeedbackTemplate,
    employeeFeedbackTemplateDeleteFeedbackTemplate,
    employeeFeedbackTemplateGetFeedbackTemplateById,
    employeeFeedbackTemplateGetFeedbackTemplates,
    employeeFeedbackTemplateUpdateFeedbackTemplate,
    employeeSmsTemplateCreateSmsTemplate,
    employeeSmsTemplateDeleteSmsTemplate,
    employeeSmsTemplateGetSmsTemplateById,
    employeeSmsTemplateGetSmsTemplates,
    employeeSmsTemplateUpdateSmsTemplate,
} from '@bishy/api'
import { defineResources } from '@bishy/dashboard'

import { CREATED_FIRST } from '@/resource-groups/created-first'

export const contentResources = defineResources({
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
})
