import type { ResourceProps } from '@refinedev/core'

import { HelpCircle, MessageTextSquare01, Phone01 } from '@untitledui/icons'

import { t } from '@/copy'
import { ICON_SIZE } from '@/menu-groups/iconSize'

export const contentMenu: ResourceProps[] = [
    {
        create: '/faqs/create',
        edit: '/faqs/edit/:id',
        list: '/faqs',
        meta: {
            icon: <HelpCircle size={ICON_SIZE} />,
            label: t('backoffice.resources.faqs'),
        },
        name: 'faqs',
        show: '/faqs/show/:id',
    },
    {
        create: '/sms-templates/create',
        edit: '/sms-templates/edit/:id',
        list: '/sms-templates',
        meta: {
            icon: <Phone01 size={ICON_SIZE} />,
            label: t('backoffice.resources.smsTemplates'),
        },
        name: 'smsTemplates',
        show: '/sms-templates/show/:id',
    },
    {
        create: '/feedback-templates/create',
        edit: '/feedback-templates/edit/:id',
        list: '/feedback-templates',
        meta: {
            icon: <MessageTextSquare01 size={ICON_SIZE} />,
            label: t('backoffice.resources.feedbackTemplates'),
        },
        name: 'feedbackTemplates',
        show: '/feedback-templates/show/:id',
    },
]
