import type { backofficeContent as source } from '../tr/backoffice-content'
import type { Translated } from '../types'

export const backofficeContent = {
    faqs: {
        columns: {
            answer: 'Answer',
            createDate: 'Created',
            platformType: 'Platform',
            question: 'Question',
            sequence: 'Order',
            status: 'Status',
            userType: 'User type',
        },
        create: { title: 'Add FAQ' },
        edit: { title: 'Edit FAQ' },
        filters: {
            platformType: 'Platform',
            question: 'Question',
            status: 'Status',
        },
        show: { title: 'FAQ details' },
        title: 'FAQs',
    },
    feedbackTemplates: {
        columns: {
            createDate: 'Created',
            message: 'Message',
            platformType: 'Platform',
            response: 'Canned response',
            sequence: 'Order',
            status: 'Status',
            title: 'Title',
            type: 'Type',
            userType: 'User type',
        },
        create: { title: 'Add feedback template' },
        edit: { title: 'Edit feedback template' },
        filters: {
            message: 'Message',
            status: 'Status',
            title: 'Title',
            type: 'Type',
        },
        show: { title: 'Feedback template details' },
        title: 'Feedback templates',
        types: { inApp: 'In-app', login: 'Login screen' },
    },
    platformTypes: { all: 'All', app: 'App', web: 'Web' },
    smsTemplates: {
        columns: {
            content: 'Content',
            createDate: 'Created',
            status: 'Status',
            userType: 'User type',
        },
        create: { title: 'Add SMS template' },
        edit: { title: 'Edit SMS template' },
        filters: {
            content: 'Content',
            status: 'Status',
            userType: 'User type',
        },
        show: { title: 'SMS template details' },
        title: 'SMS templates',
    },
} as const satisfies Translated<typeof source>
