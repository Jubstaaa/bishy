import type { ResourceProps } from '@refinedev/core'

import { Bell, BellRing, Tags } from 'lucide-react'

import { t } from '@/copy'
import { ICON_SIZE } from '@/menuGroups/iconSize'

export const templatesMenu: ResourceProps[] = [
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
