import type { merchant as source } from '../tr/merchant'
import type { Translated } from '../types'

export const merchant = {
    appName: 'Bishy Brand',
    dashboard: {
        charts: {
            notifications: {
                description: 'Breakdown of read and unread notifications.',
                read: 'Read',
                title: 'Notification status',
                unread: 'Unread',
            },
        },
        description: 'A summary of your account and notifications.',
        kpis: {
            total: 'Total notifications',
            unread: 'Unread notifications',
        },
        title: 'Overview',
    },
    login: {
        description: 'Continue with your brand account.',
        title: 'Sign in to the Brand panel',
    },
    notifications: {
        actions: {
            delete: 'Delete',
            deleteAll: 'Delete all',
            markPageRead: 'Mark page as read',
            markRead: 'Mark as read',
        },
        columns: {
            actions: 'Actions',
            content: 'Content',
            createDate: 'Date',
            state: 'Status',
            title: 'Title',
        },
        deleteAll: {
            description:
                'All your notifications will be deleted. This can’t be undone.',
            title: 'Delete all notifications?',
        },
        filters: { content: 'Content', status: 'Status', title: 'Title' },
        state: { read: 'Read', unread: 'New' },
        title: 'Notifications',
    },
    profile: {
        communication: {
            description:
                'These preferences are view-only for now; brand accounts can’t change them yet.',
            email: 'Email',
            none: 'No communication preferences are saved for this account.',
            off: 'Off',
            on: 'On',
            sms: 'SMS',
            title: 'Communication preferences',
        },
        details: {
            email: 'Email',
            name: 'Full name',
            phone: 'Phone',
            title: 'Job title',
        },
        manager: {
            email: 'Email',
            name: 'Account manager',
            phone: 'Phone',
        },
        title: 'Profile',
    },
    resources: {
        dashboard: 'Overview',
        notifications: 'Notifications',
        profile: 'Profile',
        support: 'Support',
        taxExemption: 'Tax exemption',
    },
    support: {
        corporate: {
            email: 'kurumsaldestek@bishy.com.tr',
            name: 'Bishy Payment',
            phone: '444 27 49',
            role: 'Bishy Payment Corporate Support',
        },
        description: 'Reach your account manager and corporate support here.',
        manager: 'Your account manager',
        title: 'Support',
    },
    taxExemption: {
        description:
            'Calculate your annual savings from the meal allowance tax exemption. The calculation runs on this page and nothing is saved.',
        fields: {
            dailyMealCost: 'Daily meal allowance (TL)',
            employeeCount: 'Number of employees',
            exemptionPercent: 'Tax exemption (%)',
            monthCount: 'Number of months',
            workingDays: 'Working days per month',
        },
        result: 'Annual savings',
        title: 'Tax exemption calculator',
    },
} as const satisfies Translated<typeof source>
