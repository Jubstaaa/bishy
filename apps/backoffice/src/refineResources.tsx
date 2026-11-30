import type { ResourceProps } from '@refinedev/core'

import {
    Bell,
    BellRing,
    CircleHelp,
    CreditCard,
    Gift,
    LayoutDashboard,
    Mail,
    MessageSquare,
    MessageSquareText,
    PhoneCall,
    ShieldCheck,
    Smartphone,
    Store,
    Tags,
    UserCog,
    Users,
} from 'lucide-react'

import { t } from '@/copy'

const ICON_SIZE = 18

export const refineResources: ResourceProps[] = [
    {
        list: '/',
        meta: {
            icon: <LayoutDashboard size={ICON_SIZE} />,
            label: t('backoffice.resources.dashboard'),
        },
        name: 'dashboard',
    },
    {
        edit: '/customers/edit/:id',
        list: '/customers',
        meta: {
            icon: <Users size={ICON_SIZE} />,
            label: t('backoffice.resources.customers'),
        },
        name: 'customers',
        show: '/customers/show/:id',
    },
    {
        list: '/accounts',
        meta: {
            icon: <CreditCard size={ICON_SIZE} />,
            label: t('backoffice.resources.accounts'),
        },
        name: 'accounts',
        show: '/accounts/show/:id',
    },
    {
        create: '/reference-codes/create',
        edit: '/reference-codes/edit/:id',
        list: '/reference-codes',
        meta: {
            icon: <Gift size={ICON_SIZE} />,
            label: t('backoffice.resources.referenceCodes'),
        },
        name: 'referenceCodes',
        show: '/reference-codes/show/:id',
    },
    {
        edit: '/feedbacks/edit/:id',
        list: '/feedbacks',
        meta: {
            icon: <MessageSquare size={ICON_SIZE} />,
            label: t('backoffice.resources.feedbacks'),
        },
        name: 'feedbacks',
        show: '/feedbacks/show/:id',
    },
    {
        edit: '/call-requests/edit/:id',
        list: '/call-requests',
        meta: {
            icon: <PhoneCall size={ICON_SIZE} />,
            label: t('backoffice.resources.callRequests'),
        },
        name: 'callRequests',
        show: '/call-requests/show/:id',
    },
    {
        list: '/contacts',
        meta: {
            icon: <Mail size={ICON_SIZE} />,
            label: t('backoffice.resources.contacts'),
        },
        name: 'contacts',
        show: '/contacts/show/:id',
    },
    {
        list: '/vpos-applies',
        meta: {
            icon: <Store size={ICON_SIZE} />,
            label: t('backoffice.resources.vposApplies'),
        },
        name: 'vposApplies',
        show: '/vpos-applies/show/:id',
    },
    {
        create: '/faqs/create',
        edit: '/faqs/edit/:id',
        list: '/faqs',
        meta: {
            icon: <CircleHelp size={ICON_SIZE} />,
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
            icon: <Smartphone size={ICON_SIZE} />,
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
            icon: <MessageSquareText size={ICON_SIZE} />,
            label: t('backoffice.resources.feedbackTemplates'),
        },
        name: 'feedbackTemplates',
        show: '/feedback-templates/show/:id',
    },
    {
        create: '/employees/create',
        edit: '/employees/edit/:id',
        list: '/employees',
        meta: {
            icon: <UserCog size={ICON_SIZE} />,
            label: t('backoffice.resources.employees'),
        },
        name: 'employees',
        show: '/employees/show/:id',
    },
    {
        create: '/roles/create',
        edit: '/roles/edit/:id',
        list: '/roles',
        meta: {
            icon: <ShieldCheck size={ICON_SIZE} />,
            label: t('backoffice.resources.roles'),
        },
        name: 'roles',
        show: '/roles/show/:id',
    },
    {
        create: '/template-parameters/create',
        edit: '/template-parameters/edit/:id',
        list: '/template-parameters',
        meta: {
            icon: <Tags size={ICON_SIZE} />,
            label: t('backoffice.resources.templateParameters'),
        },
        name: 'templateParameters',
        show: '/template-parameters/show/:id',
    },
    {
        create: '/notification-template-configs/create',
        edit: '/notification-template-configs/edit/:id',
        list: '/notification-template-configs',
        meta: {
            icon: <BellRing size={ICON_SIZE} />,
            label: t('backoffice.resources.notificationTemplateConfigs'),
        },
        name: 'notificationTemplateConfigs',
        show: '/notification-template-configs/show/:id',
    },
    {
        create: '/notification-templates/create',
        edit: '/notification-templates/edit/:id',
        list: '/notification-templates',
        meta: {
            icon: <Bell size={ICON_SIZE} />,
            label: t('backoffice.resources.notificationTemplates'),
        },
        name: 'notificationTemplates',
        show: '/notification-templates/show/:id',
    },
]
