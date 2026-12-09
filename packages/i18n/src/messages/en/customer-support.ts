import type { customerSupport as source } from '../tr/customer-support'
import type { Translated } from '../types'

export const customerSupport = {
    callRequest: {
        activeRequest: 'You already have an active callback request.',
        button: 'Request a callback',
        confirmDescription:
            'One of our customer representatives will call you as soon as possible.',
        confirmTitle: 'Request a callback?',
        success: 'Your callback request has been received',
    },
    faq: {
        description: 'Frequently asked questions and answers.',
        menuDescription: 'Browse common questions to quickly find answers.',
        title: 'Frequently asked questions',
    },
    feedback: {
        create: {
            description:
                'Your feedback matters to us. Choose a topic to share your feedback.',
            noTemplates: 'There are no topics to choose from right now.',
            sent: 'Your feedback has been sent.',
            submit: 'Send',
            templateHint: 'Feedback topic',
            templateRequired: 'Please choose a feedback topic!',
            title: 'Give feedback',
        },
        detail: {
            back: 'Back to my feedback',
            description:
                'Your feedback matters to us. You can follow its details on this page.',
            message: 'Message',
            noResponse: 'No response yet.',
            response: 'Response',
            title: 'Feedback details',
        },
        list: {
            empty: {
                hint: 'Feedback you submit will appear here.',
                title: 'No feedback yet',
            },
            title: 'My past feedback',
        },
        status: {
            answered: 'Answered',
            open: 'Pending',
        },
    },
    notifications: {
        bellUnread: 'Notifications, {count} unread',
        delete: 'Delete notification',
        deleteAll: 'Delete all',
        deleteAllDescription: 'All your notifications will be deleted.',
        deleteAllTitle: 'Delete notifications?',
        empty: {
            hint: 'New notifications will appear here.',
            title: 'No notifications',
        },
        markAllRead: 'Mark this page as read',
        markRead: 'Mark as read',
        next: 'Next',
        open: 'Open',
        pagination: 'Notification pages',
        previous: 'Previous',
        title: 'Notifications',
        unread: 'New',
    },
    support: {
        activeCount:
            '{count, plural, one {You have {count} active feedback request} other {You have {count} active feedback requests}}',
        contact: {
            callCenter: 'Call center',
            email: 'Email address',
            website: 'Website',
        },
        description:
            'If you need help, reach us through the channels below or fill out our feedback form.',
        email: 'destek@bishy.com.tr',
        feedback: 'Give feedback',
        history: 'My past feedback',
        menuDescription: 'Reach us by call center, email or feedback.',
        phone: '444 27 49',
        title: 'Support center',
        website: 'bishy.com.tr',
    },
} as const satisfies Translated<typeof source>
