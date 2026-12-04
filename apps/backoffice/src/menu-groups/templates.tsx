import type { ResourceProps } from '@refinedev/core'

import { Bell01, BellRinging01, Tag01 } from '@untitledui/icons'

import { t } from '@/copy'
import { ICON_SIZE } from '@/menu-groups/iconSize'

export const templatesMenu: ResourceProps[] = [
    {
        create: '/template-parameters/create',
        edit: '/template-parameters/edit/:id',
        list: '/template-parameters',
        meta: {
            icon: <Tag01 size={ICON_SIZE} />,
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
            icon: <BellRinging01 size={ICON_SIZE} />,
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
            icon: <Bell01 size={ICON_SIZE} />,
            label: t('backoffice.resources.notificationTemplates'),
        },
        name: 'notificationTemplates',
        show: '/notification-templates/show/:id',
    },
]
